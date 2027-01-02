<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const localePath = useLocalePath()
const api = useApi()
const { refresh: refreshWallet } = useWallet()

useSeoMeta({ title: () => `${t('panel.myProxies')} — ${t('brand')}` })

interface ProxyAccount { id: string; name: string; proxy_type: string; allocated_gb: string; used_gb: string; remaining_gb: string; status: string; pending_state?: string }
interface SavedList { id: string; proxy_account: string; name: string; folder: string; count: number; country: string; region: string; city: string; session_mode: string; proxies_list: string[]; created_at: string }

const { data: accounts, refresh: refreshAccounts, status: accStatus } = useCachedData<ProxyAccount[]>('my-proxies', () => api.get<ProxyAccount[]>(API.proxies.accounts))
const { data: lists, refresh: refreshLists } = useCachedData<SavedList[]>('my-lists', () => api.get<SavedList[]>(API.proxies.lists))

const ICON: Record<string, string> = { residential: '🏠', datacenter: '⚡', mobile: '📱' }
const total = computed(() => accounts.value?.length ?? '…') // not known yet is not 0

const nuxtApp = useNuxtApp()

/** Deletes on their way. Both lists are asked anew after the last of them: any earlier, it would bring the others back. */
let going = 0
async function settle() {
  if (!--going) await Promise.all([refreshAccounts(), refreshLists()])
}

async function delAccount(a: ProxyAccount) {
  if (!confirm(t('panel.confirmDelete'))) return
  // Optimistic: drop the card the instant you click. We update BOTH the reactive
  // list AND the cached copy the SWR layer reads ('my-proxies'), so a navigation
  // can't revive it. Once the server has done it the lists are asked anew: an older
  // answer still on its way would bring the line back, and it would stay. The
  // saved lists of a line go with it. On failure we restore, say so and resync.
  const prev = accounts.value || []
  const next = prev.filter(x => x.id !== a.id)
  accounts.value = next
  if (nuxtApp.payload?.data) nuxtApp.payload.data['my-proxies'] = next
  going++
  try {
    await api.del(API.proxies.detail(a.id))
    refreshWallet() // what the line has used up to now is settled with it
  } catch (e: any) {
    accounts.value = prev
    if (nuxtApp.payload?.data) nuxtApp.payload.data['my-proxies'] = prev
    alert(e?.data?.detail || t('builder.configSaveError'))
  }
  await settle()
}

// Group saved lists by folder.
const folders = computed(() => {
  const map: Record<string, SavedList[]> = {}
  for (const l of lists.value || []) {
    const f = l.folder || t('panel.ungrouped')
    ;(map[f] ||= []).push(l)
  }
  return map
})

const copied = ref('')
async function copyList(l: SavedList) {
  try { await navigator.clipboard.writeText(l.proxies_list.join('\n')); copied.value = l.id; setTimeout(() => (copied.value = ''), 1500) } catch {}
}
function downloadList(l: SavedList) {
  const blob = new Blob([l.proxies_list.join('\n')], { type: 'text/plain' })
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${l.name}.txt`; a.click(); URL.revokeObjectURL(a.href)
}
async function del(l: SavedList) {
  // Same optimistic pattern as endpoints: the saved list disappears instantly.
  const prev = lists.value || []
  const next = prev.filter(x => x.id !== l.id)
  lists.value = next
  if (nuxtApp.payload?.data) nuxtApp.payload.data['my-lists'] = next
  going++
  try {
    await api.del(API.proxies.listDelete(l.id))
  } catch (e: any) {
    lists.value = prev
    if (nuxtApp.payload?.data) nuxtApp.payload.data['my-lists'] = prev
    alert(e?.data?.detail || t('builder.configSaveError'))
  }
  await settle()
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="flex h-12 w-12 flex-col items-center justify-center rounded-full bg-brand/10 text-brand">
          <span class="text-lg font-extrabold leading-none">{{ total }}</span>
        </div>
        <div>
          <h1 class="text-2xl font-bold text-fg">{{ t('panel.myProxies') }}</h1>
          <p class="text-xs text-muted">{{ t('panel.totalProxies') }}: {{ total }}</p>
        </div>
      </div>
      <NuxtLink :to="localePath('/dashboard/create')" class="btn-primary px-4 py-2 text-sm">➕ {{ t('panel.create') }}</NuxtLink>
    </div>

    <!-- Proxy lines -->
    <div v-if="accStatus === 'pending' && !accounts" class="mt-6 card"><Spinner /></div>
    <div v-else-if="(accounts || []).length" class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div v-for="a in accounts || []" :key="a.id" class="card">
        <div class="flex items-center justify-between">
          <span class="flex items-center gap-2 font-semibold text-fg"><span>{{ ICON[a.proxy_type] || '🌐' }}</span> {{ a.name || a.proxy_type }}</span>
          <span class="rounded-full px-3 py-1 text-xs" :class="a.status === 'suspended' ? 'bg-red-500/10 text-red-500' : a.status !== 'active' || a.pending_state === 'refilling' ? 'bg-amber-500/10 text-amber-500' : 'bg-brand/10 text-brand'">
            {{ a.status === 'provisioning' ? t('builder.provisioning') : a.pending_state === 'refilling' ? t('builder.refilling') : a.status }}
          </span>
        </div>
        <div class="mt-1 text-xs text-muted capitalize">{{ a.proxy_type }}</div>
        <div class="mt-3 text-sm text-muted">
          {{ t('dashboard.remaining', { gb: Number(a.remaining_gb).toFixed(2) }) }} · {{ t('dashboard.used', { gb: Number(a.used_gb).toFixed(2) }) }}
        </div>
        <div class="mt-1 text-xs text-brand">♻️ {{ t('dashboard.autoRefill') }}</div>
        <div class="mt-4 flex items-center justify-between">
          <NuxtLink :to="localePath(`/dashboard/proxy/${a.id}`)" class="text-sm font-semibold text-brand">⚡ {{ t('dashboard.configure') }} →</NuxtLink>
          <button class="text-xs text-red-400 hover:underline" @click="delAccount(a)">🗑 {{ t('panel.deleteEndpoint') }}</button>
        </div>
      </div>
    </div>
    <div v-else class="mt-6 card text-center">
      <p class="text-muted">{{ t('panel.noProxiesYet') }}</p>
      <NuxtLink :to="localePath('/dashboard/create')" class="btn-primary mt-4">{{ t('panel.createFirst') }}</NuxtLink>
    </div>

    <!-- Saved lists (folders) -->
    <div v-if="(lists || []).length" class="mt-10">
      <h2 class="text-lg font-bold text-fg">{{ t('panel.savedLists') }}</h2>
      <div v-for="(items, folder) in folders" :key="folder" class="mt-4">
        <div class="text-sm font-semibold text-muted">📁 {{ folder }}</div>
        <div class="mt-2 grid gap-3 md:grid-cols-2">
          <div v-for="l in items" :key="l.id" class="card">
            <div class="flex items-center justify-between">
              <span class="font-semibold text-fg">{{ l.name }}</span>
              <span class="text-xs text-muted">{{ l.count }} · {{ l.session_mode }}<span v-if="l.country"> · {{ l.country }}</span><span v-if="l.city"> · {{ l.city }}</span></span>
            </div>
            <div class="mt-3 flex flex-wrap gap-2">
              <NuxtLink :to="localePath(`/dashboard/proxy/${l.proxy_account}?list=${l.id}`)" class="btn-ghost px-3 py-1.5 text-xs">{{ t('builder.editConfiguration') }}</NuxtLink>
              <button class="btn-ghost px-3 py-1.5 text-xs" @click="copyList(l)">{{ copied === l.id ? t('builder.copied') : t('builder.copy') }}</button>
              <button class="btn-ghost px-3 py-1.5 text-xs" @click="downloadList(l)">⬇ {{ t('builder.download') }}</button>
              <button class="btn-ghost px-3 py-1.5 text-xs !text-red-400" @click="del(l)">🗑</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
