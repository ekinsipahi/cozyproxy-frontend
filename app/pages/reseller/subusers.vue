<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'reseller', middleware: ['auth', 'reseller'] })

const { t } = useI18n()
const api = useApi()
const { load } = useResellerStatus()
const summary = useShownReseller()

useSeoMeta({ title: () => `${t('reseller.navSubusers')} — ${t('brand')}` })

interface Subuser {
  id: string; name: string; country: string; provider: string; status: string
  username: string; password: string; host: string; port: number | null
  allocated_gb: string; used_gb: string; remaining_gb: string
  created_at: string; last_synced_at: string | null
}

const { data, refresh, status: listStatus } = useCachedData<{ subusers: Subuser[] }>(
  'reseller-subusers',
  () => api.get<{ subusers: Subuser[] }>(API.reseller.subusers),
)
const subusers = computed(() => data.value?.subusers || [])
const rate = computed(() => Number(summary.value?.rate_per_gb || 0))

// --- create ---
const form = reactive({ name: '', country: '', gb: '1' })
const creating = ref(false)
const createErr = ref('')
const estCost = computed(() => (rate.value ? (Number(form.gb || 0) * rate.value).toFixed(2) : '…'))

async function createSubuser() {
  creating.value = true; createErr.value = ''
  try {
    await api.post(API.reseller.subusers, { name: form.name, country: form.country.toUpperCase(), gb: form.gb })
    form.name = ''; form.country = ''; form.gb = '1'
  } catch (e: any) {
    createErr.value = e?.data?.detail || e?.data?.error || 'Could not create the subuser.'
  } finally {
    await Promise.all([refresh(), load(true)]) // after an error too: with no answer it may still have been done, and paid
    creating.value = false
  }
}

// --- per-row GB controls: money only moves for an amount that stands in the box ---
const gbInput = reactive<Record<string, string>>({})
const typed = (id: string) => Number(gbInput[id]) > 0
const busy = reactive<Record<string, boolean>>({})
const rowErr = reactive<Record<string, string>>({})

async function act(id: string, run: () => Promise<any>) {
  busy[id] = true; rowErr[id] = ''
  try {
    await run()
  } catch (e: any) {
    rowErr[id] = e?.data?.detail || e?.data?.error || 'Action failed.'
  } finally {
    await Promise.all([refresh(), load(true)]) // after an error too, see above
    busy[id] = false
  }
}

async function moveGb(id: string, path: string) {
  await api.post(path, { gb: gbInput[id] })
  gbInput[id] = '' // the button goes off with it: a second click must not buy the same once more
}
const addGb = (s: Subuser) => act(s.id, () => moveGb(s.id, API.reseller.addGb(s.id)))
const removeGb = (s: Subuser) => act(s.id, () => moveGb(s.id, API.reseller.removeGb(s.id)))
const syncRow = (s: Subuser) => act(s.id, () => api.post(API.reseller.sync(s.id), {}))
async function del(s: Subuser) {
  if (!confirm(t('reseller.deleteConfirm'))) return
  await act(s.id, () => api.del(API.reseller.subuser(s.id)))
}

// --- copy ---
const copiedId = ref('')
async function copy(text: string, id: string) {
  try { await navigator.clipboard.writeText(text); copiedId.value = id; setTimeout(() => (copiedId.value = ''), 1500) } catch { /* ignore */ }
}
function connString(s: Subuser) {
  return `${s.username}:${s.password}@${s.host}:${s.port}`
}
const statusColor = (st: string) => st === 'active' ? 'text-emerald-400' : st === 'depleted' ? 'text-amber-400' : 'text-muted'
</script>

<template>
  <div class="max-w-5xl">
    <h1 class="text-2xl font-bold text-fg">{{ t('reseller.subusersTitle') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('reseller.subusersSub') }}</p>

    <!-- Create -->
    <section class="mt-6 card">
      <h2 class="text-lg font-bold text-fg">➕ {{ t('reseller.createSubuser') }}</h2>
      <div class="mt-4 grid gap-3 sm:grid-cols-4">
        <div class="sm:col-span-2">
          <label class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('reseller.name') }}</label>
          <input v-model="form.name" type="text" maxlength="80" :placeholder="t('reseller.namePh')" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-sm text-fg outline-none focus:border-brand" />
        </div>
        <div>
          <label class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('reseller.country') }}</label>
          <input v-model="form.country" type="text" maxlength="2" placeholder="US" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-sm uppercase text-fg outline-none focus:border-brand" />
        </div>
        <div>
          <label class="text-xs font-semibold uppercase tracking-wider text-muted">{{ t('reseller.gb') }}</label>
          <input v-model="form.gb" type="number" min="0.01" step="0.01" class="mt-1 w-full rounded-xl border border-line bg-bg px-3 py-2.5 text-sm text-fg outline-none focus:border-brand" />
        </div>
      </div>
      <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p class="text-sm text-muted">{{ t('reseller.estCost') }} <span class="font-bold text-fg">${{ estCost }}</span> <span class="text-xs">(${{ summary?.rate_per_gb || '—' }}/GB)</span></p>
        <button :disabled="creating" class="btn-primary px-5 py-2.5 text-sm disabled:opacity-60" @click="createSubuser">
          {{ creating ? '…' : t('reseller.createCta') }}
        </button>
      </div>
      <p v-if="createErr" class="mt-2 text-sm text-red-400">{{ createErr }}</p>
    </section>

    <!-- List -->
    <h2 class="mt-8 text-lg font-bold text-fg">{{ t('reseller.yourSubusers') }} <span class="text-sm font-normal text-muted">({{ data ? subusers.length : '…' }})</span></h2>
    <div class="mt-3">
      <Spinner v-if="listStatus === 'pending' && !data" />
      <p v-else-if="!subusers.length" class="card text-sm text-muted">{{ t('reseller.noSubusers') }}</p>
      <div v-else class="space-y-4">
        <div v-for="s in subusers" :key="s.id" class="card">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="text-base font-bold text-fg">{{ s.name || s.id.slice(0, 8) }}</span>
                <span v-if="s.country" class="rounded-md border border-line px-1.5 py-0.5 text-[11px] font-semibold text-muted">{{ s.country }}</span>
                <span class="text-[11px] font-bold uppercase" :class="statusColor(s.status)">● {{ s.status }}</span>
              </div>
              <div class="mt-1 text-xs text-muted">
                {{ Number(s.used_gb).toFixed(2) }} / {{ Number(s.allocated_gb).toFixed(2) }} GB {{ t('reseller.used') }} ·
                <span class="text-fg">{{ Number(s.remaining_gb).toFixed(2) }} GB {{ t('reseller.left') }}</span>
              </div>
            </div>
            <button class="text-xs text-red-400 hover:underline" :disabled="busy[s.id]" @click="del(s)">🗑 {{ t('reseller.delete') }}</button>
          </div>

          <!-- connection creds -->
          <div v-if="s.username && s.host" class="mt-3 flex items-center gap-2">
            <code class="min-w-0 flex-1 overflow-x-auto rounded-lg border border-line bg-bg px-3 py-2 text-xs text-fg">{{ connString(s) }}</code>
            <button class="btn-ghost shrink-0 px-3 py-2 text-xs" @click="copy(connString(s), s.id)">{{ copiedId === s.id ? '✓' : t('reseller.copy') }}</button>
          </div>
          <p v-else class="mt-3 text-xs text-amber-400">{{ t('reseller.provisioning') }}</p>

          <!-- GB controls -->
          <div class="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
            <input v-model="gbInput[s.id]" type="number" min="0.01" step="0.01" :placeholder="t('reseller.gbAmount')" class="w-28 rounded-lg border border-line bg-bg px-3 py-1.5 text-sm text-fg outline-none focus:border-brand" />
            <button class="btn-ghost px-3 py-1.5 text-xs" :disabled="busy[s.id] || !typed(s.id)" @click="addGb(s)">➕ {{ t('reseller.addGb') }}</button>
            <button class="btn-ghost px-3 py-1.5 text-xs" :disabled="busy[s.id] || !typed(s.id)" @click="removeGb(s)">➖ {{ t('reseller.removeGb') }}</button>
            <button class="btn-ghost px-3 py-1.5 text-xs" :disabled="busy[s.id]" @click="syncRow(s)">🔄 {{ t('reseller.sync') }}</button>
          </div>
          <p v-if="rowErr[s.id]" class="mt-2 text-sm text-red-400">{{ rowErr[s.id] }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
