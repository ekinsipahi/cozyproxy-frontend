<script setup lang="ts">
import { API, API_BASE } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
const api = useApi()
useSeoMeta({ title: () => `${t('panel.apiDocs')} — ${t('brand')}` })

const base = `${useSiteURL().origin}${API_BASE}/v1`
const lang = ref<'curl' | 'python' | 'node'>('curl')
const quickstart = computed<Record<string, string>>(() => ({
  curl: `curl ${base}/proxies \\\n  -H "Authorization: Bearer psk_live_xxx"`,
  python: `import requests\n\nr = requests.get(\n    "${base}/proxies",\n    headers={"Authorization": "Bearer psk_live_xxx"},\n)\nprint(r.json())`,
  node: `const r = await fetch("${base}/proxies", {\n  headers: { Authorization: "Bearer psk_live_xxx" },\n});\nconsole.log(await r.json());`,
}))

interface ApiKey {
  id: number
  name: string
  prefix: string
  last_used_at: string | null
  created_at: string
  revoked: boolean
}

const { data: keysData, refresh: refreshKeys, status: keysStatus } = useCachedData<{ keys: ApiKey[] }>(
  'api-keys',
  () => api.get<{ keys: ApiKey[] }>(API.apiKeys.list),
)
const keys = computed(() => (keysData.value?.keys || []).filter(k => !k.revoked))

// --- Create / reveal (shown once) / revoke ---
const newName = ref('')
const creating = ref(false)
const createErr = ref('')
const rawKey = ref('') // the full secret, shown exactly once after creation

async function createKey() {
  creating.value = true; createErr.value = ''
  try {
    const r = await api.post<{ key: string }>(API.apiKeys.list, { name: newName.value })
    rawKey.value = r.key
    newName.value = ''
    await refreshKeys()
  } catch (e: any) {
    createErr.value = e?.data?.detail || 'Could not create the key.'
  } finally {
    creating.value = false
  }
}

let going = 0 // keys being revoked: the list is asked anew after the last one, any earlier it would bring the others back
async function revokeKey(k: ApiKey) {
  if (!confirm(t('apiDocs.revokeConfirm'))) return
  createErr.value = ''
  keysData.value = { keys: (keysData.value?.keys || []).filter(x => x.id !== k.id) }
  going++
  try {
    await api.del(API.apiKeys.revoke(k.id))
  } catch (e: any) {
    createErr.value = e?.data?.detail || t('builder.configSaveError') // the key is back in the list, and it still works
  }
  if (!--going) await refreshKeys()
}

// --- Copy helper ---
const copiedId = ref('')
async function copy(text: string, id: string) {
  try {
    await navigator.clipboard.writeText(text)
    copiedId.value = id
    setTimeout(() => (copiedId.value = ''), 1500)
  } catch { /* ignore */ }
}

function fmtDate(d: string | null) {
  return d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : t('apiDocs.never')
}

// --- Endpoint reference (technical content stays English — universal for API docs) ---
const endpoints = [
  {
    id: 'account', method: 'GET', path: '/account',
    desc: 'Your wallet balance and per-GB rate for each proxy type.',
    curl: `curl ${base}/account \\\n  -H "Authorization: Bearer psk_live_xxx"`,
    resp: `{
  "email": "you@example.com",
  "balance_usd": "54.36",
  "currency": "USD",
  "rates": [
    { "proxy_type": "residential", "name": "Residential Proxies", "price_per_gb": "1.54" },
    { "proxy_type": "datacenter",  "name": "Datacenter Proxies",  "price_per_gb": "0.84" },
    { "proxy_type": "mobile",      "name": "Mobile Proxies",       "price_per_gb": "3.44" }
  ]
}`,
  },
  {
    id: 'proxies', method: 'GET', path: '/proxies',
    desc: 'List all of your proxy lines.',
    curl: `curl ${base}/proxies \\\n  -H "Authorization: Bearer psk_live_xxx"`,
    resp: `{
  "proxies": [
    {
      "id": "31fa5871-4f6e-42cd-b4cf-8a9eeff6ed4b",
      "name": "Residential",
      "proxy_type": "residential",
      "host": "HOST",
      "port": 8989,
      "username": "user",
      "password": "pass",
      "status": "active",
      "allocated_gb": "1.39",
      "used_gb": "0.39",
      "remaining_gb": "1.00"
    }
  ]
}`,
  },
  {
    id: 'create', method: 'POST', path: '/proxies',
    desc: 'Create a new proxy line. Body: proxy_type (residential | datacenter | mobile), name (optional). Requires a funded wallet — it provisions a starting buffer from your credit and returns 402 if your balance can’t cover it (nothing is created).',
    curl: `curl -X POST ${base}/proxies \\\n  -H "Authorization: Bearer psk_live_xxx" \\\n  -H "Content-Type: application/json" \\\n  -d '{"proxy_type": "residential", "name": "My line"}'`,
    resp: `{
  "id": "9f4c1e8a-...",
  "name": "My line",
  "proxy_type": "residential",
  "host": "HOST",
  "port": 8989,
  "username": "user",
  "password": "pass",
  "status": "active"
}`,
  },
  {
    id: 'proxy', method: 'GET', path: '/proxies/{id}',
    desc: 'One line, including a ready-to-use connection string.',
    curl: `curl ${base}/proxies/{id} \\\n  -H "Authorization: Bearer psk_live_xxx"`,
    resp: `{
  "id": "31fa5871-4f6e-42cd-b4cf-8a9eeff6ed4b",
  "host": "HOST",
  "port": 8989,
  "username": "user",
  "password": "pass",
  "connection_string": "user:pass@HOST:8989",
  "status": "active"
}`,
  },
  {
    id: 'delete', method: 'DELETE', path: '/proxies/{id}',
    desc: 'Delete a proxy line — reclaims any unused bandwidth. Returns 204 No Content.',
    curl: `curl -X DELETE ${base}/proxies/{id} \\\n  -H "Authorization: Bearer psk_live_xxx"`,
    resp: `204 No Content`,
  },
  {
    id: 'generate', method: 'POST', path: '/proxies/{id}/list',
    desc: 'Generate a proxy list. Body fields (all optional): count (1–3000, default 10), format (1–3), protocol (http|socks5), country (ISO code), city (residential and mobile, together with a country), session_mode (rotating|sticky), session_lifetime (minutes, sticky on a residential line).',
    curl: `curl -X POST ${base}/proxies/{id}/list \\\n  -H "Authorization: Bearer psk_live_xxx" \\\n  -H "Content-Type: application/json" \\\n  -d '{"count": 5, "country": "US", "session_mode": "rotating"}'`,
    resp: `{
  "count": 5,
  "proxies": [
    "HOST:8989:user-country-US:pass",
    "HOST:8989:user-country-US:pass",
    "..."
  ]
}`,
  },
  {
    id: 'usage', method: 'GET', path: '/proxies/{id}/usage',
    desc: 'Daily GB usage for a line.',
    curl: `curl ${base}/proxies/{id}/usage \\\n  -H "Authorization: Bearer psk_live_xxx"`,
    resp: `{
  "proxy_id": "31fa5871-4f6e-42cd-b4cf-8a9eeff6ed4b",
  "used_gb": "0.39",
  "days": [
    { "date": "2026-08-09", "gb": "0.12" },
    { "date": "2026-08-10", "gb": "0.27" }
  ]
}`,
  },
]

const errors = [
  { code: '401', text: 'Missing, invalid, or revoked API key.' },
  { code: '402', text: 'Not enough wallet credit to open the line — add funds and retry.' },
  { code: '403', text: 'Wallet has never been funded — add credit before creating an API key.' },
  { code: '404', text: 'The proxy line was not found on your account.' },
  { code: '429', text: 'Rate limit exceeded (120 requests/minute per account, or too many new lines in an hour).' },
  { code: '502', text: 'The upstream proxy provider is temporarily unavailable.' },
]
</script>

<template>
  <div class="max-w-4xl">
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.apiDocs') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('apiDocs.subtitle') }}</p>

    <!-- ── API keys ─────────────────────────────────────────── -->
    <section class="mt-6 card">
      <h2 class="text-lg font-bold text-fg">🔑 {{ t('apiDocs.keysTitle') }}</h2>
      <p class="mt-1 text-sm text-muted">{{ t('apiDocs.keysHelp') }}</p>
      <p class="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/5 px-2.5 py-1 text-xs text-amber-400">
        💳 {{ t('apiDocs.depositNote') }}
      </p>

      <!-- freshly created key, shown once -->
      <div v-if="rawKey" class="mt-4 rounded-xl border border-brand/40 bg-brand/5 p-3">
        <div class="text-xs font-semibold text-brand">⚠️ {{ t('apiDocs.keyOnce') }}</div>
        <div class="mt-2 flex items-center gap-2">
          <code class="flex-1 overflow-x-auto rounded-lg border border-line bg-bg px-3 py-2 text-xs text-fg">{{ rawKey }}</code>
          <button class="btn-primary shrink-0 px-3 py-2 text-xs" @click="copy(rawKey, 'raw')">
            {{ copiedId === 'raw' ? '✓ ' + t('builder.copied') : t('builder.copy') }}
          </button>
        </div>
        <button class="mt-2 text-xs text-muted hover:text-fg" @click="rawKey = ''">{{ t('apiDocs.dismiss') }}</button>
      </div>

      <!-- create -->
      <div class="mt-4 flex flex-wrap items-center gap-2">
        <input
          v-model="newName" type="text" maxlength="60" :placeholder="t('apiDocs.keyNamePh')"
          class="min-w-[180px] flex-1 rounded-xl border border-line bg-bg px-3 py-2 text-sm text-fg outline-none focus:border-brand"
        />
        <button :disabled="creating" class="btn-primary px-4 py-2 text-sm disabled:opacity-60" @click="createKey">
          {{ creating ? '…' : '＋ ' + t('apiDocs.createKey') }}
        </button>
      </div>
      <p v-if="createErr" class="mt-2 text-sm text-red-400">{{ createErr }}</p>

      <!-- list -->
      <div class="mt-4">
        <Spinner v-if="keysStatus === 'pending' && !keysData" :pad="false" />
        <p v-else-if="!keys.length" class="text-sm text-muted">{{ t('apiDocs.noKeys') }}</p>
        <div v-else class="divide-y divide-line">
          <div v-for="k in keys" :key="k.id" class="flex flex-wrap items-center justify-between gap-2 py-3">
            <div class="min-w-0">
              <code class="text-sm font-semibold text-fg">{{ k.prefix }}…</code>
              <span v-if="k.name" class="ml-2 text-sm text-muted">{{ k.name }}</span>
              <div class="text-xs text-muted">
                {{ t('apiDocs.created') }} {{ fmtDate(k.created_at) }} · {{ t('apiDocs.lastUsed') }} {{ fmtDate(k.last_used_at) }}
              </div>
            </div>
            <button class="text-xs text-red-400 hover:underline" @click="revokeKey(k)">🗑 {{ t('apiDocs.revoke') }}</button>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Base + auth ──────────────────────────────────────── -->
    <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div class="card">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">{{ t('apiDocs.baseUrl') }}</div>
        <div class="mt-1 flex items-center gap-2">
          <code class="min-w-0 flex-1 truncate text-sm font-semibold text-brand">{{ base }}</code>
          <button class="btn-ghost shrink-0 px-2.5 py-1.5 text-xs" @click="copy(base, 'base')">
            {{ copiedId === 'base' ? '✓' : t('builder.copy') }}
          </button>
        </div>
      </div>
      <div class="card">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">🔑 {{ t('apiDocs.authTitle') }}</div>
        <code class="mt-1 block overflow-x-auto rounded-lg border border-line bg-bg px-3 py-2 text-xs text-fg">Authorization: Bearer psk_live_xxx</code>
        <p class="mt-2 text-xs text-muted">{{ t('apiDocs.authAlt') }} <code class="text-fg">X-Api-Key: psk_live_xxx</code></p>
      </div>
    </div>

    <!-- ── Quick start (curl / python / node) ───────────────── -->
    <div class="mt-6 card">
      <div class="flex items-center justify-between">
        <h2 class="font-bold text-fg">⚡ Quick start</h2>
        <div class="flex gap-1">
          <button
            v-for="l in (['curl', 'python', 'node'] as const)" :key="l"
            class="rounded-lg px-3 py-1 text-xs font-semibold"
            :class="lang === l ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-surface-2'"
            @click="lang = l"
          >{{ l }}</button>
        </div>
      </div>
      <div class="mt-3 flex items-start gap-2">
        <pre class="flex-1 overflow-x-auto rounded-lg border border-line bg-bg p-3 text-[11px] leading-relaxed text-fg"><code>{{ quickstart[lang] }}</code></pre>
        <button class="btn-ghost px-3 py-2 text-xs" @click="copy(quickstart[lang], 'qs')">
          {{ copiedId === 'qs' ? '✓' : t('builder.copy') }}
        </button>
      </div>
    </div>

    <!-- ── Endpoints ────────────────────────────────────────── -->
    <h2 class="mt-8 text-lg font-bold text-fg">{{ t('apiDocs.endpointsTitle') }}</h2>
    <div class="mt-3 space-y-4">
      <div v-for="e in endpoints" :key="e.id" class="card">
        <div class="flex items-center gap-2">
          <span
            class="rounded-md px-2 py-0.5 text-[11px] font-bold"
            :class="e.method === 'GET' ? 'bg-emerald-500/12 text-emerald-400' : e.method === 'DELETE' ? 'bg-rose-500/12 text-rose-400' : 'bg-brand/12 text-brand'"
          >{{ e.method }}</span>
          <code class="min-w-0 break-all text-sm font-semibold text-fg">{{ e.path }}</code>
        </div>
        <p class="mt-2 text-sm text-muted">{{ e.desc }}</p>
        <div class="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div>
            <div class="mb-1 flex items-center justify-between">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-muted">{{ t('apiDocs.request') }}</span>
              <button class="text-[11px] text-brand hover:underline" @click="copy(e.curl, e.id + '-curl')">
                {{ copiedId === e.id + '-curl' ? '✓' : t('builder.copy') }}
              </button>
            </div>
            <pre class="overflow-x-auto rounded-lg border border-line bg-bg p-3 text-[11px] leading-relaxed text-fg"><code>{{ e.curl }}</code></pre>
          </div>
          <div>
            <div class="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted">{{ t('apiDocs.response') }}</div>
            <pre class="overflow-x-auto rounded-lg border border-line bg-bg p-3 text-[11px] leading-relaxed text-fg"><code>{{ e.resp }}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Rate limits + errors ─────────────────────────────── -->
    <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div class="card">
        <h3 class="font-bold text-fg">⏱️ {{ t('apiDocs.rateTitle') }}</h3>
        <p class="mt-2 text-sm text-muted">{{ t('apiDocs.rateBody') }}</p>
      </div>
      <div class="card">
        <h3 class="font-bold text-fg">⚠️ {{ t('apiDocs.errorsTitle') }}</h3>
        <div class="mt-2 space-y-1.5">
          <div v-for="er in errors" :key="er.code" class="flex gap-2 text-xs">
            <code class="shrink-0 font-bold text-red-400">{{ er.code }}</code>
            <span class="text-muted">{{ er.text }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
