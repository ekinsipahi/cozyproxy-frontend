<script setup lang="ts">
import { API, API_BASE } from '~/config/api'

definePageMeta({ layout: 'reseller', middleware: ['auth', 'reseller'] })

const { t } = useI18n()
const api = useApi()
const { load } = useResellerStatus()

useSeoMeta({ title: () => `${t('reseller.navApi')} — ${t('brand')}` })

const base = `${useSiteURL().origin}${API_BASE}/reseller/v1`

interface KeyMeta { has_api_key: boolean; prefix: string; created_at: string | null; last_used_at: string | null }
const { data: keyMeta, refresh: refreshKey } = useCachedData<KeyMeta>('reseller-key', () =>
  api.get<KeyMeta>(API.reseller.apiKey),
)

const rawKey = ref('')
const rotating = ref(false)
const keyErr = ref('')
async function rotateKey() {
  if (keyMeta.value?.has_api_key && !confirm(t('reseller.rotateConfirm'))) return
  rotating.value = true
  keyErr.value = ''
  try {
    const r = await api.post<{ key: string }>(API.reseller.apiKey, {})
    rawKey.value = r.key
  } catch (e: any) {
    keyErr.value = e?.data?.detail || t('builder.configSaveError')
  }
  // After an error too: the new key may be there all the same, and then the old one is dead.
  await Promise.all([refreshKey(), load(true)])
  rotating.value = false
}

const copiedId = ref('')
async function copy(text: string, id: string) {
  try { await navigator.clipboard.writeText(text); copiedId.value = id; setTimeout(() => (copiedId.value = ''), 1500) } catch { /* ignore */ }
}

// Technical docs stay English — universal for API reference.
const endpoints = [
  { method: 'GET', path: '/account', desc: 'Your wholesale balance, per-GB rate, tier and total spend.' },
  { method: 'GET', path: '/subusers', desc: 'List all of your subusers.' },
  { method: 'POST', path: '/subusers', desc: 'Create + fund a subuser. Body: gb (required), name, country (ISO). Charges your balance at your wholesale rate; 402 if it can’t cover it.' },
  { method: 'GET', path: '/subusers/{id}', desc: 'One subuser, including its connection credentials.' },
  { method: 'DELETE', path: '/subusers/{id}', desc: 'Delete a subuser — reclaims the unused buffer to your balance.' },
  { method: 'POST', path: '/subusers/{id}/add-gb', desc: 'Fund more GB. Body: gb. Charges your balance.' },
  { method: 'POST', path: '/subusers/{id}/remove-gb', desc: 'Reclaim unused GB. Body: gb. Credits your balance.' },
  { method: 'GET', path: '/subusers/{id}/usage', desc: 'Live usage for one subuser.' },
  { method: 'GET', path: '/transactions', desc: 'Your wholesale ledger (deposits, charges, refunds).' },
]
const curl = `curl ${base}/subusers \\\n  -H "Authorization: Bearer rsk_live_xxx"`
</script>

<template>
  <div class="max-w-4xl">
    <h1 class="text-2xl font-bold text-fg">{{ t('reseller.apiTitle') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('reseller.apiSub') }}</p>

    <!-- Key -->
    <section class="mt-6 card">
      <h2 class="text-lg font-bold text-fg">🔑 {{ t('reseller.apiKeyTitle') }}</h2>
      <p class="mt-1 text-sm text-muted">{{ t('reseller.apiKeyHelp') }}</p>

      <div v-if="rawKey" class="mt-4 rounded-xl border border-brand/40 bg-brand/5 p-3">
        <div class="text-xs font-semibold text-brand">⚠️ {{ t('reseller.keyOnce') }}</div>
        <div class="mt-2 flex items-center gap-2">
          <code class="flex-1 overflow-x-auto rounded-lg border border-line bg-bg px-3 py-2 text-xs text-fg">{{ rawKey }}</code>
          <button class="btn-primary shrink-0 px-3 py-2 text-xs" @click="copy(rawKey, 'raw')">{{ copiedId === 'raw' ? '✓' : t('reseller.copy') }}</button>
        </div>
        <button class="mt-2 text-xs text-muted hover:text-fg" @click="rawKey = ''">{{ t('reseller.dismiss') }}</button>
      </div>

      <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div v-if="keyMeta?.has_api_key" class="text-sm text-muted">
          <code class="font-semibold text-fg">{{ keyMeta.prefix }}…</code>
        </div>
        <div v-else class="text-sm text-muted">{{ keyMeta ? t('reseller.noKey') : '…' }}</div>
        <button :disabled="rotating || !keyMeta" class="btn-primary px-4 py-2 text-sm disabled:opacity-60" @click="rotateKey">
          {{ rotating ? '…' : (keyMeta?.has_api_key ? t('reseller.rotateKey') : t('reseller.generateKey')) }}
        </button>
      </div>
      <p v-if="keyErr" class="mt-3 text-sm text-red-400" role="alert">{{ keyErr }}</p>
    </section>

    <!-- Base + auth -->
    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      <div class="card">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">{{ t('reseller.baseUrl') }}</div>
        <div class="mt-1 flex items-center gap-2">
          <code class="min-w-0 flex-1 truncate text-sm font-semibold text-brand">{{ base }}</code>
          <button class="btn-ghost shrink-0 px-2.5 py-1.5 text-xs" @click="copy(base, 'base')">{{ copiedId === 'base' ? '✓' : t('reseller.copy') }}</button>
        </div>
      </div>
      <div class="card">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-muted">🔑 {{ t('reseller.authTitle') }}</div>
        <code class="mt-1 block overflow-x-auto rounded-lg border border-line bg-bg px-3 py-2 text-xs text-fg">Authorization: Bearer rsk_live_xxx</code>
      </div>
    </div>

    <div class="mt-6 card">
      <div class="flex items-center justify-between">
        <h2 class="font-bold text-fg">⚡ Quick start</h2>
        <button class="btn-ghost px-3 py-2 text-xs" @click="copy(curl, 'qs')">{{ copiedId === 'qs' ? '✓' : t('reseller.copy') }}</button>
      </div>
      <pre class="mt-3 overflow-x-auto rounded-lg border border-line bg-bg p-3 text-[11px] leading-relaxed text-fg"><code>{{ curl }}</code></pre>
    </div>

    <h2 class="mt-8 text-lg font-bold text-fg">{{ t('reseller.endpointsTitle') }}</h2>
    <div class="mt-3 space-y-3">
      <div v-for="e in endpoints" :key="e.method + e.path" class="card">
        <div class="flex items-center gap-2">
          <span class="rounded-md px-2 py-0.5 text-[11px] font-bold"
            :class="e.method === 'GET' ? 'bg-emerald-500/12 text-emerald-400' : e.method === 'DELETE' ? 'bg-rose-500/12 text-rose-400' : 'bg-brand/12 text-brand'">{{ e.method }}</span>
          <code class="min-w-0 break-all text-sm font-semibold text-fg">{{ e.path }}</code>
        </div>
        <p class="mt-2 text-sm text-muted">{{ e.desc }}</p>
      </div>
    </div>
  </div>
</template>
