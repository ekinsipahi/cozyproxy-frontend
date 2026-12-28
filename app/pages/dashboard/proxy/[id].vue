<script setup lang="ts">
import { API } from '~/config/api'
import { ALL_COUNTRIES, NOT_SOLD } from '~/data/countries'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const api = useApi()
const id = String(route.params.id)

interface Account {
  id: string
  name: string
  builder_settings?: Record<string, any>
  proxy_type: string
  username: string
  password: string
  host: string
  port: number | null
  socks_port: number | null
  // How a country goes into the login: 'suffix' (-country-xx) or 'modifier' (__cr.xx).
  geo_style?: 'suffix' | 'modifier'
  allocated_gb: string
  used_gb: string
  remaining_gb: string
  status: string
  // Why the line is not usable right now: 'retrying' (being set up, the backend
  // keeps trying), 'manual' (being set up by hand), 'refilling' (a refill is
  // being retried) or ''.
  pending_state?: '' | 'retrying' | 'manual' | 'refilling'
}
interface Country { name: string; code: string }

const { data: account, status: accStatus } = useCachedData<Account>(`acc-${id}`, () =>
  api.get<Account>(API.proxies.detail(id)),
)

// A line that is not ready yet (still being set up, or waiting for a refill)
// must come alive in front of the customer without a reload: while it waits,
// ask the backend every few seconds. For a line being set up that call also
// makes the backend try the network again right away, instead of at its next
// scheduled run. A failed round changes nothing on screen; the next one tries again.
// Every 8 s for the first two minutes, then every 30 s: a line set up by hand
// can wait much longer than one the network is slow to open.
const WAIT_POLL_MS = 8000
const WAIT_POLL_SLOW_MS = 30000
let waitRounds = 0
let waitTimer: ReturnType<typeof setTimeout> | null = null
const waitApp = useNuxtApp()   // taken here: not available after an await
const lineWaiting = (a?: Account | null) => !!a && (a.status === 'provisioning' || a.pending_state === 'refilling')
async function pollWaitingLine() {
  waitTimer = null
  const a = account.value
  if (!lineWaiting(a)) return
  try {
    const fresh = a!.pending_state === 'retrying'
      ? await api.post<Account>(API.proxies.retry(id), {})
      : await api.get<Account>(API.proxies.detail(id))
    if (fresh?.id) {
      account.value = fresh
      waitApp.payload.data[`acc-${id}`] = fresh
    }
  } catch { /* offline or rate limited: keep what is on screen */ }
  scheduleWaitPoll()
}
function scheduleWaitPoll() {
  if (!import.meta.client || waitTimer || !lineWaiting(account.value)) return
  waitTimer = setTimeout(pollWaitingLine, waitRounds++ < 15 ? WAIT_POLL_MS : WAIT_POLL_SLOW_MS)
}
watch(account, scheduleWaitPoll, { immediate: true })
onBeforeUnmount(() => { if (waitTimer) clearTimeout(waitTimer) })

useSeoMeta({ title: () => `${t('builder.title')} — ${t('brand')}` })

// Lazy + watch(account): the country list depends on the account's proxy type,
// so it refetches once the (also-lazy) account resolves — without blocking the
// page render.
const { data: countryData } = useCachedData<{ countries: Country[] }>(`countries-${id}`, () =>
  api.get<{ countries: Country[] }>(`${API.proxies.countries}?proxy_type=${account.value?.proxy_type || 'residential'}&account_id=${id}`)
    .catch(() => ({ countries: [] })),
  { watch: [account] },
)
// Residential uses the published country/city catalog. Other products retain
// their provider coverage and existing fallback. Any country rotates all exits.
const countries = computed<{ code: string; name: string }[]>(() => {
  const live = (countryData.value?.countries || []).filter(c => !NOT_SOLD.has(c.code))
  // The own pool falls back to Flame, so it can target any country too.
  if (account.value?.proxy_type === 'residential') return live
  if (account.value?.proxy_type === 'network') return ALL_COUNTRIES
  return live.length ? live : ALL_COUNTRIES
})

interface UsageDay { date: string; gb: string; cost: string }
const { data: usage } = useCachedData<{ rate_per_gb: string; days: UsageDay[] }>(`usage-${id}`, () =>
  api.get<{ rate_per_gb: string; days: UsageDay[] }>(API.proxies.usage(id)).catch(() => ({ rate_per_gb: '0', days: [] })),
)
const usageDays = computed(() => usage.value?.days || [])
const maxGb = computed(() => Math.max(0.0001, ...usageDays.value.map(d => Number(d.gb))))
const totalGb = computed(() => usageDays.value.reduce((s, d) => s + Number(d.gb), 0))
const totalCost = computed(() => usageDays.value.reduce((s, d) => s + Number(d.cost), 0))

// --- Builder state ---
const sessionMode = ref<'rotating' | 'sticky'>('rotating')
const country = ref('')
const region = ref('')
const city = ref('')
const ttl = ref<number | null>(null)
const restoring = ref(true)
const editorLoading = ref(true)
const configLoadError = ref('')
const configName = ref('')
const configSaving = ref(false)
const configSaved = ref(false)
const configError = ref('')
const editingListId = typeof route.query.list === 'string' ? route.query.list : ''

// Fetch cities directly for the country: residential has no intermediate region list.
const regions = ref<string[]>([])
const cities = ref<string[]>([])
const cityLabels = ref<Record<string, string>>({})
const geoLoading = ref(false)
const geoError = ref(false)
let countryReq = 0
let cityReq = 0
watch([country, () => account.value?.proxy_type], async ([cc, type]) => {
  if (restoring.value) return
  const req = ++countryReq
  region.value = ''; regions.value = []
  if (!cc || !type) return
  const query = new URLSearchParams({ proxy_type: type, account_id: id, country: cc })
  try {
    const r = await api.get<{ regions: string[] }>(`${API.proxies.regions}?${query}`)
    if (req === countryReq) regions.value = r.regions || []
  } catch { /* City targeting remains usable when regions are unavailable. */ }
})
watch([country, region, () => account.value?.proxy_type], async ([cc, rg, type]) => {
  if (restoring.value) return
  const req = ++cityReq
  city.value = ''; cities.value = []; cityLabels.value = {}; geoError.value = false; geoLoading.value = false
  if (!cc || !type) return
  geoLoading.value = true
  const query = new URLSearchParams({ proxy_type: type, account_id: id, country: cc, region: rg })
  try {
    const r = await api.get<{ cities: string[]; city_options?: { code: string; name: string }[] }>(`${API.proxies.cities}?${query}`)
    if (req === cityReq) {
      cities.value = r.cities || []
      cityLabels.value = Object.fromEntries((r.city_options || []).map(c => [c.code, c.name]))
    }
  } catch {
    if (req === cityReq) geoError.value = true
  } finally {
    if (req === cityReq) geoLoading.value = false
  }
})
const sessionId = ref(Math.random().toString(16).slice(2, 14))
const isDatacenter = computed(() => account.value?.proxy_type === 'datacenter')
// Own-pool line (closed admin test): our devices first, Flame behind them.
const isNetwork = computed(() => account.value?.proxy_type === 'network')

function regenSession() {
  sessionId.value = Math.random().toString(16).slice(2, 14)
}

// Datacenter (and mobile lines not yet moved to Flame) run on DataImpulse, which
// targets geo via NATIVE username modifiers (__cr.<country> / __city.<city>) — NOT
// the "-country-XX" form, which DataImpulse rejects with a 407. The backend says
// which form a line takes (geo_style); older backends don't, so fall back to the
// product type there.
const isDataImpulse = computed(() => {
  const g = account.value?.geo_style
  if (g) return g === 'modifier'
  return ['mobile', 'datacenter'].includes(account.value?.proxy_type || '')
})

const effectiveUsername = computed(() => {
  const a = account.value
  if (!a?.username) return ''
  if (isDataImpulse.value) {
    // DataImpulse: per-request geo in the username; sticky is port-based (use
    // "Generate list" for sticky), so no session id is put in the username here.
    let u = a.username
    if (country.value) u += `__cr.${String(country.value).toLowerCase()}`
    if (city.value) u += `__city.${String(city.value).toLowerCase().replace(/\s+/g, '')}`
    return u
  }
  // Flame residential: dash-joined modifiers.
  const parts = [a.username]
  if (country.value) parts.push(`country-${country.value}`)
  if (sessionMode.value === 'sticky') {
    parts.push(`sid-${sessionId.value}`)
    if (ttl.value) parts.push(`ttl-${ttl.value}m`)
  }
  return parts.join('-')
})

// Sticky sessions and city targeting use the backend generator so quick-connect
// and downloaded lists share the provider's exact username grammar.
const stickyEp = ref<{ user: string; pass: string; host: string; port: string } | null>(null)
const stickyLoading = ref(false)
const stickyError = ref('')
let stickyReq = 0
function parseProxy(raw: string) {
  let s = (raw || '').trim()
  if (!s) return null
  if (s.includes('://')) s = s.split('://')[1]
  const at = s.lastIndexOf('@'); if (at < 0) return null
  const creds = s.slice(0, at); const hp = s.slice(at + 1)
  const ci = creds.indexOf(':'); const hi = hp.lastIndexOf(':')
  if (ci < 0 || hi < 0) return null
  return { user: creds.slice(0, ci), pass: creds.slice(ci + 1), host: hp.slice(0, hi), port: hp.slice(hi + 1) }
}

// Protocol the customer picked in the quick-connect box. SOCKS5 uses the
// account's socks_port (Flame :1080; DataImpulse = same port as HTTP); the host
// is identical for both. Everything below rebuilds instantly, no list needed.
const proto = ref<'http' | 'socks5'>('http')
const scheme = computed(() => (proto.value === 'socks5' ? 'socks5' : 'http'))
const activePort = computed(() => {
  const a = account.value
  if (!a) return null
  return proto.value === 'socks5' ? (a.socks_port ?? a.port) : a.port
})

// Generate one endpoint for sticky sessions or a selected city.
const needsGeneratedEndpoint = computed(() => sessionMode.value === 'sticky' || !!city.value
  || (account.value?.proxy_type === 'mobile' && !isDataImpulse.value))
async function loadSticky() {
  if (!needsGeneratedEndpoint.value) { stickyEp.value = null; stickyError.value = ''; return }
  const my = ++stickyReq
  stickyEp.value = null; stickyLoading.value = true; stickyError.value = ''
  // The lifetime box holds whatever is being typed (empty, 0, 500…). The server
  // only takes a whole number of minutes from 1 to 120, and every other value
  // came back as a "bad request" on each keystroke. So: a half-typed value is
  // not sent at all in sticky mode (the next keystroke, or the 1–120 clamp
  // below, asks again), and is simply left out when the lifetime is not used.
  const typed: unknown = ttl.value
  const life = typed === null || typed === undefined || typed === '' ? null : Number(typed)
  const lifeOk = life !== null && Number.isInteger(life) && life >= 1 && life <= 120
  const halfTyped = typed === '' || (life !== null && !lifeOk)
  if (sessionMode.value === 'sticky' && halfTyped) {
    stickyLoading.value = false
    return
  }
  try {
    const r = await api.post<{ proxies: string[] }>(API.proxies.proxyList(id), {
      count: 1, format: 1, protocol: proto.value,
      country: country.value, region: region.value, city: city.value,
      session_mode: sessionMode.value, session_lifetime: lifeOk ? life : null,
    })
    if (my !== stickyReq) return  // superseded by a newer request
    stickyEp.value = parseProxy((r.proxies || [])[0] || '')
    if (!stickyEp.value) stickyError.value = t('builder.testFail')
  } catch (e: any) {
    if (my !== stickyReq) return
    stickyEp.value = null
    stickyError.value = e?.data?.detail || t('builder.testFail')
  } finally {
    if (my === stickyReq) stickyLoading.value = false
  }
}
watch([sessionMode, country, region, city, ttl, proto, sessionId,
  () => account.value?.geo_style, () => account.value?.proxy_type, restoring], () => {
  if (restoring.value) return
  if (needsGeneratedEndpoint.value) loadSticky()
  else { ++stickyReq; stickyEp.value = null; stickyError.value = ''; stickyLoading.value = false }
}, { immediate: true })

// Keep city/sticky credentials unavailable until the latest generation completes.
const ep = computed(() => {
  const a = account.value
  if (!a) return null
  if (needsGeneratedEndpoint.value) return stickyEp.value
  return { user: effectiveUsername.value, pass: a.password || '', host: a.host || '', port: activePort.value ? String(activePort.value) : '' }
})
const hasEndpoint = computed(() => !!(ep.value && ep.value.user && ep.value.pass && ep.value.host && ep.value.port))

const connectionString = computed(() => {
  const e = ep.value
  return (e && hasEndpoint.value) ? `${e.user}:${e.pass}@${e.host}:${e.port}` : ''
})

const proxyUrl = computed(() =>
  connectionString.value ? `${scheme.value}://${connectionString.value}` : '',
)

// Ready-to-copy in each format for the chosen protocol — click a button, done.
const copyFormats = computed(() => {
  const e = ep.value
  if (!e) return [] as { key: string; label: string; val: string }[]
  const u = e.user, p = e.pass, h = e.host, port = e.port
  return [
    { key: 'f_hpup', label: 'host:port:user:pass', val: `${h}:${port}:${u}:${p}` },
    { key: 'f_auth', label: 'user:pass@host:port', val: `${u}:${p}@${h}:${port}` },
    { key: 'f_url', label: `${scheme.value}://url`, val: `${scheme.value}://${u}:${p}@${h}:${port}` },
  ]
})

// Restore a complete configuration before enabling cascading watchers. This
// prevents an async country/region response from wiping the saved city.
const PREF_KEY = `pal-builder:${id}`
let initialized = false
onMounted(() => {
  watch(account, async (a) => {
    if (!a || initialized) return
    initialized = true
    try {
      let settings: Record<string, any> = a.builder_settings || {}
      configName.value = a.name
      if (editingListId) {
        const list = await api.get<any>(API.proxies.listDetail(editingListId))
        if (String(list.proxy_account) !== id) throw new Error('Wrong proxy line')
        settings = { ...list, format: list.fmt, list_protocol: list.protocol }
        configName.value = list.name
        saveFolder.value = list.folder || ''
        proxies.value = list.proxies_list || []
      } else if (!Object.keys(settings).length) {
        try { settings = JSON.parse(localStorage.getItem(PREF_KEY) || '{}') || {} } catch { /* no local preferences */ }
      }
      country.value = typeof settings.country === 'string' ? settings.country : ''
      region.value = typeof settings.region === 'string' ? settings.region : ''
      city.value = typeof settings.city === 'string' ? settings.city : ''
      sessionMode.value = settings.session_mode === 'sticky' || settings.sessionMode === 'sticky' ? 'sticky' : 'rotating'
      ttl.value = settings.session_lifetime ?? settings.ttl ?? null
      proto.value = (settings.protocol || settings.proto) === 'socks5' ? 'socks5' : 'http'
      listProtocol.value = settings.list_protocol === 'socks5' ? 'socks5' : proto.value
      listCount.value = Number(settings.count) || 10
      listFormat.value = Number(settings.format) || 3
      if (country.value) {
        const query = new URLSearchParams({ proxy_type: a.proxy_type, account_id: id, country: country.value })
        const r = await api.get<{ regions: string[] }>(`${API.proxies.regions}?${query}`)
        regions.value = r.regions || []
        query.set('region', region.value)
        const c = await api.get<{ cities: string[]; city_options?: {code: string; name: string}[] }>(`${API.proxies.cities}?${query}`)
        cities.value = c.cities || []
        cityLabels.value = Object.fromEntries((c.city_options || []).map(c => [c.code, c.name]))
        // Preserve a saved selector even if the provider's catalog changed.
        if (region.value && !regions.value.includes(region.value)) regions.value.push(region.value)
        if (city.value && !cities.value.includes(city.value)) cities.value.push(city.value)
      }
      await nextTick()
    } catch {
      configLoadError.value = t('builder.configLoadError')
    } finally {
      restoring.value = false
      editorLoading.value = false
    }
  }, { immediate: true })
})
watch(ttl, (v) => {
  if (v == null) return
  if (v > 120) ttl.value = 120
  else if (v < 1) ttl.value = 1
})
function settingsPayload() {
  return {
    country: country.value, region: region.value, city: city.value,
    session_mode: sessionMode.value, session_lifetime: ttl.value,
    protocol: proto.value, list_protocol: listProtocol.value,
    count: listCount.value, format: listFormat.value,
  }
}
watch([sessionMode, ttl, country, region, city, proto], () => {
  if (restoring.value || configLoadError.value || editingListId) return
  try { localStorage.setItem(PREF_KEY, JSON.stringify(settingsPayload())) } catch { /* storage unavailable */ }
})
async function saveConfiguration() {
  if (editorLoading.value || configLoadError.value || configSaving.value) return
  configSaving.value = true; configError.value = ''; configSaved.value = false
  try {
    if (editingListId) {
      const list = await api.patch<any>(API.proxies.listDetail(editingListId), {
        name: configName.value, folder: saveFolder.value, ...listPayload(),
      })
      proxies.value = list.proxies_list || []
    } else {
      const updated = await api.patch<Account>(API.proxies.detail(id), {
        name: configName.value, builder_settings: settingsPayload(),
      })
      account.value = updated
    }
    configSaved.value = true
    await refreshNuxtData(['my-proxies', 'my-lists', `acc-${id}`])
  } catch (e: any) {
    configError.value = e?.data?.detail || t('builder.configSaveError')
  } finally { configSaving.value = false }
}

// --- Copy helper ---
const copied = ref('')
async function copy(text: string, key = 'x') {
  if (!text) return
  try {
    await navigator.clipboard.writeText(text)
    copied.value = key
    setTimeout(() => (copied.value = ''), 1500)
  } catch { /* ignore */ }
}

// --- Code examples ---
const codeTab = ref<'curl' | 'python' | 'node'>('curl')
const codeExample = computed(() => {
  const u = proxyUrl.value
  if (!u) return ''
  if (codeTab.value === 'curl') {
    return `curl -x "${u}" https://api.ipify.org`
  }
  if (codeTab.value === 'python') {
    return `import requests\nproxies = {"http": "${u}", "https": "${u}"}\nprint(requests.get("https://api.ipify.org", proxies=proxies).text)`
  }
  return `import axios from "axios";\nimport { HttpsProxyAgent } from "https-proxy-agent";\nconst agent = new HttpsProxyAgent("${u}");\nconst { data } = await axios.get("https://api.ipify.org", { httpAgent: agent, httpsAgent: agent });\nconsole.log(data);`
})

// --- Test proxy ---
const testing = ref(false)
const testResult = ref('')
const testError = ref('')
async function testProxy() {
  testError.value = ''; testResult.value = ''; testing.value = true
  try {
    const r = await api.post<{ ip: string }>(API.proxies.test(id), {
      country: country.value, region: region.value, city: city.value, session_mode: sessionMode.value, session_lifetime: ttl.value,
    })
    testResult.value = r.ip
  } catch (e: any) {
    // 502 = the backend already tried three times; its English text says the same.
    const gaveUp = [e?.statusCode, e?.status, e?.response?.status].includes(502)
    testError.value = gaveUp ? t('builder.testFailRetry') : (e?.data?.detail || t('builder.testFail'))
  } finally {
    testing.value = false
  }
}

// --- Proxy list ---
const listCount = ref(10)
const listFormat = ref(3)
const listProtocol = ref<'http' | 'socks5'>('http')
const listLoading = ref(false)
const listError = ref('')
const proxies = ref<string[]>([])
function listPayload() {
  return {
    count: listCount.value, format: listFormat.value, protocol: listProtocol.value,
    country: country.value, region: region.value, city: city.value,
    session_mode: sessionMode.value, session_lifetime: ttl.value,
  }
}
async function generateList() {
  listError.value = ''; listLoading.value = true
  try {
    const r = await api.post<{ proxies: string[] }>(API.proxies.proxyList(id), listPayload())
    proxies.value = r.proxies
  } catch (e: any) {
    listError.value = e?.data?.detail || 'Failed to generate list.'
  } finally {
    listLoading.value = false
  }
}

// Save a generated list into "My proxies" (a named folder).
const saveName = ref('')
const saveFolder = ref('')
const saving = ref(false)
const saved = ref(false)
async function saveList() {
  if (!saveName.value) return
  saving.value = true
  try {
    await api.post(API.proxies.lists, { proxy_account: id, name: saveName.value, folder: saveFolder.value, ...listPayload() })
    saved.value = true; saveName.value = ''; saveFolder.value = ''
    await refreshNuxtData('my-lists')
    setTimeout(() => (saved.value = false), 2000)
  } catch (e: any) {
    listError.value = e?.data?.detail || 'Could not save list.'
  } finally {
    saving.value = false
  }
}
watch([configName, country, region, city, sessionMode, ttl, proto, listProtocol, listCount, listFormat, saveFolder], () => {
  if (!restoring.value) configSaved.value = false
})
function downloadList() {
  const blob = new Blob([proxies.value.join('\n')], { type: 'text/plain' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `cozyproxy-${account.value?.proxy_type}-${sessionMode.value}.txt`
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <div v-if="account" class="mx-auto w-full max-w-6xl py-4 lg:py-8">
    <NuxtLink :to="localePath('/dashboard')" class="text-sm text-brand hover:underline">← {{ t('builder.back') }}</NuxtLink>
    <p v-if="editorLoading" class="mt-4 text-sm text-muted" role="status">{{ t('builder.configLoading') }}</p>
    <p v-if="configLoadError" class="mt-4 text-sm text-red-400" role="alert">{{ configLoadError }}</p>
    <fieldset :disabled="editorLoading || !!configLoadError" class="min-w-0">
    <section class="card mt-5">
      <h2 class="font-semibold">{{ editingListId ? t('builder.editList') : t('builder.editConfiguration') }}</h2>
      <div class="mt-3 flex flex-wrap items-end gap-3">
        <div class="min-w-0 flex-1 basis-56">
          <label for="config-name" class="text-xs text-muted">{{ t('builder.configurationName') }}</label>
          <input id="config-name" v-model="configName" :maxlength="editingListId ? 120 : 80" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2 text-fg" />
        </div>
        <button class="btn-primary px-5 py-2 disabled:opacity-60" :disabled="configSaving || geoLoading" @click="saveConfiguration">
          {{ configSaving ? t('builder.configSaving') : t('builder.saveConfiguration') }}
        </button>
      </div>
      <p class="mt-2 text-xs text-muted">{{ t('builder.configurationHelp') }}</p>
      <p v-if="configSaved" class="mt-2 text-sm text-brand" role="status">{{ t('builder.configurationSaved') }}</p>
      <p v-if="configError" class="mt-2 text-sm text-red-400" role="alert">{{ configError }}</p>
    </section>


    <div class="mt-3 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold text-fg">{{ account.name || account.proxy_type }} <span class="text-base font-normal capitalize text-muted">· {{ account.proxy_type }}</span> <span v-if="account.proxy_type === 'network'" class="badge-gold align-middle text-xs">🧪 {{ t('panel.testBadge') }}</span></h1>
        <p class="mt-1 text-sm text-muted">{{ t('builder.subtitle') }}</p>
      </div>
      <div class="text-right">
        <span class="rounded-full bg-brand/10 px-3 py-1 text-sm text-brand">
          {{ t('dashboard.remaining', { gb: Number(account.remaining_gb).toFixed(2) }) }}
        </span>
        <p class="mt-1 max-w-[16rem] text-xs text-muted">♻️ {{ t('dashboard.autoRefill') }}</p>
      </div>
    </div>

    <!-- Being set up (manual fulfilment) -->
    <div v-if="account.status === 'provisioning'" class="mt-8 card text-center" role="status" aria-live="polite">
      <div class="text-4xl">⏳</div>
      <template v-if="account.pending_state === 'retrying'">
        <h2 class="mt-3 text-lg font-bold text-fg">{{ t('builder.retryingTitle') }}</h2>
        <p class="mx-auto mt-2 max-w-md text-sm text-muted">{{ t('builder.retryingBody') }}</p>
        <p class="mx-auto mt-3 max-w-md text-xs text-muted">{{ t('builder.retryingAuto') }}</p>
      </template>
      <template v-else>
        <h2 class="mt-3 text-lg font-bold text-fg">{{ t('builder.settingUpTitle') }}</h2>
        <p class="mx-auto mt-2 max-w-md text-sm text-muted">{{ t('builder.settingUpBody') }}</p>
      </template>
    </div>

    <!-- Ran dry although the customer has balance: a refill is being retried -->
    <div v-if="account.pending_state === 'refilling'" class="mt-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-fg" role="status" aria-live="polite">
      <strong>{{ t('builder.refillingTitle') }}</strong> {{ t('builder.refillingBody') }}
    </div>

    <div v-if="account.status !== 'provisioning'" class="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
      <!-- Controls -->
      <div class="card lg:col-span-1">
        <div class="text-sm font-semibold text-fg">{{ t('builder.sessionMode') }}</div>
        <div class="mt-3 grid grid-cols-2 gap-2">
          <button
            class="rounded-xl border px-4 py-3 text-sm font-semibold transition"
            :class="sessionMode === 'rotating' ? 'border-brand bg-brand/10 text-brand' : 'border-line text-muted hover:bg-surface-2'"
            @click="sessionMode = 'rotating'"
          >♻️ {{ t('builder.rotating') }}</button>
          <button
            class="rounded-xl border px-4 py-3 text-sm font-semibold transition"
            :class="sessionMode === 'sticky' ? 'border-brand bg-brand/10 text-brand' : 'border-line text-muted hover:bg-surface-2'"
            @click="sessionMode = 'sticky'; regenSession()"
          >📌 {{ t('builder.sticky') }}</button>
        </div>
        <p class="mt-2 text-xs text-muted">{{ t('builder.sessionHelp') }}</p>

        <div class="mt-5">
          <label class="text-xs text-muted">{{ t('builder.country') }}</label>
          <CountrySelect
            v-model="country"
            :countries="countries"
            :any-label="t('builder.anyCountry')"
            :placeholder="t('builder.searchCountry')"
          />
          <p v-if="isNetwork" class="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
            <span class="badge-gold">🌐 {{ t('builder.poolBadge') }}</span>
            {{ country ? t('builder.poolCountryHelp') : t('builder.poolAnyHelp') }}
          </p>
        </div>
        <div v-if="regions.length" class="mt-4">
          <label class="text-xs text-muted">{{ t('builder.region') }}</label>
          <select v-model="region" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3 text-fg outline-none focus:border-brand">
            <option value="">{{ t('builder.any') }}</option>
            <option v-for="r in regions" :key="r" :value="r">{{ r.replace(/\+/g, ' ') }}</option>
          </select>
          <p v-if="region && !city" class="mt-1 text-xs font-medium text-fg">{{ t('builder.regionHint') }}</p>
        </div>
        <p v-if="geoLoading" class="mt-3 text-xs text-muted" role="status">{{ t('builder.geoLoading') }}</p>
        <p v-if="geoError" class="mt-3 text-xs text-red-400" role="alert">{{ t('builder.geoError') }}</p>
        <div v-if="cities.length" class="mt-4">
          <label class="text-xs text-muted">{{ t('builder.city') }}</label>
          <select v-model="city" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3 text-fg outline-none focus:border-brand">
            <option value="">{{ t('builder.any') }}</option>
            <option v-for="c in cities" :key="c" :value="c">{{ cityLabels[c] || c.replace(/\+/g, ' ') }}</option>
          </select>
        </div>

        <p v-if="city" class="mt-2 text-xs text-muted">{{ t('builder.geoAvailability') }}</p>
        <div v-if="sessionMode === 'sticky' && !isDatacenter" class="mt-4">
          <label class="text-xs text-muted">{{ t('builder.sessionTtl') }}</label>
          <input v-model.number="ttl" type="number" min="1" max="120" placeholder="—" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-3 text-fg outline-none focus:border-brand" />
        </div>

        <button :disabled="!hasEndpoint || testing" class="btn-ghost mt-6 w-full disabled:opacity-50" @click="testProxy">
          {{ testing ? t('builder.testing') : t('builder.test') }}
        </button>
        <p v-if="testResult" class="mt-2 text-sm text-brand">✅ {{ t('builder.testOk', { ip: testResult }) }}</p>
        <p v-if="testError" class="mt-2 text-sm text-red-400">{{ testError }}</p>
      </div>

      <!-- Endpoint values -->
      <div class="card lg:col-span-2">
        <!-- Protocol pick + one-click copy in any format — right here, no list needed -->
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-bg/40 p-3">
          <div class="flex items-center gap-2">
            <span class="text-xs text-muted">{{ t('builder.protocol') }}</span>
            <div class="inline-flex rounded-lg border border-line p-0.5">
              <button
                class="rounded-md px-3 py-1.5 text-xs font-semibold transition"
                :class="proto === 'http' ? 'bg-brand/15 text-brand' : 'text-muted hover:text-fg'"
                @click="proto = 'http'">HTTP/HTTPS</button>
              <button
                class="rounded-md px-3 py-1.5 text-xs font-semibold transition"
                :class="proto === 'socks5' ? 'bg-brand/15 text-brand' : 'text-muted hover:text-fg'"
                @click="proto = 'socks5'">SOCKS5</button>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs text-muted">{{ t('builder.quickCopy') }}</span>
            <div class="flex flex-wrap gap-1.5">
              <button v-for="f in copyFormats" :key="f.key" :disabled="!hasEndpoint"
                class="btn-ghost rounded-md border border-line px-2.5 py-1.5 font-mono text-[11px] disabled:opacity-50"
                @click="copy(f.val, f.key)">
                {{ copied === f.key ? t('builder.copied') : f.label }}
              </button>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div v-for="f in [
            { label: t('builder.host'), val: ep?.host || '' },
            { label: t('builder.port'), val: ep?.port || '' },
            { label: t('builder.username'), val: ep?.user || '' },
            { label: t('builder.password'), val: ep?.pass || '' },
          ]" :key="f.label">
            <div class="text-xs text-muted">{{ f.label }}</div>
            <div class="mt-1 flex items-center gap-2">
              <code class="flex-1 truncate rounded-lg border border-line bg-bg px-3 py-2 text-sm text-fg">{{ f.val || t('builder.notAvailable') }}</code>
              <button class="btn-ghost px-3 py-2 text-xs" :disabled="!f.val" @click="copy(f.val, f.label)">
                {{ copied === f.label ? t('builder.copied') : t('builder.copy') }}
              </button>
            </div>
          </div>
        </div>

        <p v-if="needsGeneratedEndpoint && stickyLoading" class="mt-4 text-xs text-muted">⏳ {{ sessionMode === 'sticky' ? t('builder.stickyLoading') : t('builder.generating') }}</p>
        <p v-else-if="needsGeneratedEndpoint && stickyError" class="mt-4 text-xs text-red-400">{{ stickyError }}</p>

        <div class="mt-6">
          <div class="text-xs text-muted">{{ t('builder.connectionString') }}</div>
          <div class="mt-1 flex items-center gap-2">
            <code class="flex-1 truncate rounded-lg border border-line bg-bg px-3 py-2 text-sm text-fg">{{ connectionString || t('builder.noString') }}</code>
            <button class="btn-primary px-4 py-2 text-xs" :disabled="!connectionString" @click="copy(connectionString, 'conn')">
              {{ copied === 'conn' ? t('builder.copied') : t('builder.copy') }}
            </button>
          </div>
        </div>

        <!-- Code examples -->
        <div class="mt-6">
          <div class="flex items-center justify-between">
            <div class="text-xs text-muted">{{ t('builder.codeExamples') }}</div>
            <div class="flex gap-1">
              <button v-for="tabName in ['curl','python','node']" :key="tabName"
                class="rounded-lg px-3 py-1 text-xs"
                :class="codeTab === tabName ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-surface-2'"
                @click="codeTab = tabName as any">{{ tabName }}</button>
            </div>
          </div>
          <div v-if="hasEndpoint" class="mt-2 flex items-start gap-2">
            <pre class="flex-1 overflow-x-auto rounded-lg border border-line bg-bg p-3 text-xs text-fg"><code>{{ codeExample }}</code></pre>
            <button class="btn-ghost px-3 py-2 text-xs" @click="copy(codeExample, 'code')">
              {{ copied === 'code' ? t('builder.copied') : t('builder.copy') }}
            </button>
          </div>
          <p v-else class="mt-2 text-xs text-muted">{{ t('builder.codeHint') }}</p>
        </div>
      </div>
    </div>

    <!-- Proxy list -->
    <div v-if="account.status !== 'provisioning'" class="card mt-6">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 class="text-lg font-bold text-fg">{{ t('builder.proxyList') }}</h2>
          <p class="mt-1 text-sm text-muted">{{ t('builder.listHelp') }}</p>
        </div>
        <div class="flex flex-wrap items-end gap-3">
          <div>
            <label class="block text-xs text-muted">{{ t('builder.count') }}</label>
            <input v-model.number="listCount" type="number" min="1" max="3000" class="mt-1 w-24 rounded-xl border border-line bg-bg px-3 py-2 text-fg outline-none focus:border-brand" />
          </div>
          <div>
            <label class="block text-xs text-muted">{{ t('builder.protocol') }}</label>
            <select v-model="listProtocol" class="mt-1 rounded-xl border border-line bg-bg px-3 py-2 text-fg outline-none focus:border-brand">
              <option value="http">HTTP / HTTPS</option>
              <option value="socks5">SOCKS5</option>
            </select>
          </div>
          <div>
            <label class="block text-xs text-muted">{{ t('builder.format') }}</label>
            <select v-model.number="listFormat" class="mt-1 rounded-xl border border-line bg-bg px-3 py-2 text-fg outline-none focus:border-brand">
              <option :value="3">host:port:user:pass</option>
              <option :value="1">user:pass@host:port</option>
              <option :value="2">{{ listProtocol }}://user:pass@host:port</option>
            </select>
          </div>
          <button :disabled="listLoading" class="btn-primary px-5 py-2 text-sm disabled:opacity-60" @click="generateList">
            {{ listLoading ? t('builder.generating') : t('builder.generate') }}
          </button>
        </div>
      </div>
      <p v-if="listError" class="mt-3 text-sm text-red-400">{{ listError }}</p>
      <div v-if="proxies.length" class="mt-4">
        <textarea readonly :value="proxies.join('\n')" rows="8" class="w-full rounded-xl border border-line bg-bg p-3 font-mono text-xs text-fg"></textarea>
        <div class="mt-3 flex gap-2">
          <button class="btn-ghost px-4 py-2 text-sm" @click="copy(proxies.join('\n'), 'list')">
            {{ copied === 'list' ? t('builder.copied') : t('builder.copyList') }}
          </button>
          <button class="btn-ghost px-4 py-2 text-sm" @click="downloadList">⬇ {{ t('builder.download') }}</button>
        </div>
        <!-- Save to My proxies -->
        <div class="mt-4 flex flex-wrap items-end gap-2 border-t border-line pt-4">
          <div>
            <label class="block text-xs text-muted">{{ t('builder.listName') }}</label>
            <input v-model="saveName" type="text" :placeholder="t('builder.listNamePh')" class="mt-1 w-40 rounded-xl border border-line bg-bg px-3 py-2 text-sm text-fg outline-none focus:border-brand" />
          </div>
          <div>
            <label class="block text-xs text-muted">{{ t('builder.folder') }}</label>
            <input v-model="saveFolder" type="text" :placeholder="t('builder.folderPh')" class="mt-1 w-40 rounded-xl border border-line bg-bg px-3 py-2 text-sm text-fg outline-none focus:border-brand" />
          </div>
          <button :disabled="!saveName || saving" class="btn-primary px-4 py-2 text-sm disabled:opacity-60" @click="saveList">
            {{ saving ? '…' : saved ? t('builder.saved') : t('builder.saveList') }}
          </button>
        </div>
      </div>
    </div>

    <!-- Usage chart -->
    <div class="card mt-6">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold text-fg">{{ t('builder.usage') }}</h2>
        <div class="text-sm text-muted">
          {{ totalGb.toFixed(2) }} GB · <span class="text-brand font-semibold">${{ totalCost.toFixed(2) }}</span> · {{ t('builder.last30') }}
        </div>
      </div>
      <div v-if="usageDays.length" class="mt-5 flex h-40 items-end gap-1">
        <div v-for="d in usageDays" :key="d.date" class="group relative flex-1">
          <div
            class="w-full rounded-t bg-brand/70 transition hover:bg-brand"
            :style="{ height: `${Math.max(2, (Number(d.gb) / maxGb) * 100)}%` }"
          />
          <div class="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 whitespace-nowrap rounded-lg border border-line bg-surface px-2 py-1 text-xs text-fg shadow group-hover:block">
            {{ d.date }} · {{ Number(d.gb).toFixed(2) }} GB · ${{ Number(d.cost).toFixed(2) }}
          </div>
        </div>
      </div>
      <p v-else class="mt-4 text-sm text-muted">{{ t('builder.noUsage') }}</p>
    </div>
    </fieldset>
  </div>

  <!-- Fetch failed (deleted line, someone else's id, bad UUID): say so instead
       of spinning forever while the 30 s revalidation keeps re-polling. -->
  <div v-else-if="accStatus === 'error'" class="mx-auto w-full max-w-6xl py-4 lg:py-8">
    <div class="card text-center">
      <p class="text-sm text-muted">This proxy line could not be loaded — it may have been deleted, or the link is wrong.</p>
      <NuxtLink to="/dashboard/proxies" class="btn-primary mt-5 inline-flex">Back to my proxies →</NuxtLink>
    </div>
  </div>
  <!-- First load: account not in cache yet -->
  <div v-else class="mx-auto w-full max-w-6xl py-4 lg:py-8">
    <div class="card"><Spinner /></div>
  </div>
</template>
