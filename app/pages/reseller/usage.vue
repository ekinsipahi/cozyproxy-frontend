<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'reseller', middleware: ['auth', 'reseller'] })

const { t } = useI18n()
const api = useApi()

useSeoMeta({ title: () => `${t('reseller.navUsage')} — ${t('brand')}` })

interface Row { id: string; name: string; country: string; status: string; allocated_gb: string; used_gb: string; remaining_gb: string; spent_usd: string; last_synced_at: string | null }
interface Payload { subusers: Row[]; total_spent_usd: string; balance_usd: string }

const { data, status: st } = useCachedData<Payload>('reseller-usage', () =>
  api.get<Payload>(API.reseller.usage),
)
const rows = computed(() => [...(data.value?.subusers || [])].sort((a, b) => Number(b.spent_usd) - Number(a.spent_usd)))
const totalUsed = computed(() => rows.value.reduce((n, r) => n + Number(r.used_gb), 0))
</script>

<template>
  <div class="max-w-5xl">
    <h1 class="text-2xl font-bold text-fg">{{ t('reseller.usageTitle') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('reseller.usageSub') }}</p>

    <div class="mt-6 grid gap-4 sm:grid-cols-3">
      <div class="card"><div class="text-sm text-muted">{{ t('reseller.totalSpent') }}</div><div class="mt-2 text-2xl font-extrabold text-fg">{{ data?.total_spent_usd == null ? '…' : '$' + Number(data?.total_spent_usd).toFixed(2) }}</div></div>
      <div class="card"><div class="text-sm text-muted">{{ t('reseller.totalUsed') }}</div><div class="mt-2 text-2xl font-extrabold text-fg">{{ data ? totalUsed.toFixed(2) + ' GB' : '…' }}</div></div>
      <div class="card"><div class="text-sm text-muted">{{ t('reseller.balance') }}</div><div class="mt-2 text-2xl font-extrabold gradient-text">{{ data?.balance_usd == null ? '…' : '$' + Number(data?.balance_usd).toFixed(2) }}</div></div>
    </div>

    <div class="mt-6 card overflow-hidden p-0">
      <Spinner v-if="st === 'pending' && !data" />
      <p v-else-if="!rows.length" class="p-4 text-sm text-muted">{{ t('reseller.noSubusers') }}</p>
      <div v-else class="overflow-x-auto">
        <table class="min-w-[640px] w-full text-sm">
          <thead>
            <tr class="border-b border-line text-left text-[11px] font-semibold uppercase tracking-wider text-muted">
              <th class="px-4 py-2.5">{{ t('reseller.name') }}</th>
              <th class="px-4 py-2.5">{{ t('reseller.country') }}</th>
              <th class="px-4 py-2.5 text-right">{{ t('reseller.used') }}</th>
              <th class="px-4 py-2.5 text-right">{{ t('reseller.left') }}</th>
              <th class="px-4 py-2.5 text-right">{{ t('reseller.spent') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr v-for="r in rows" :key="r.id" class="hover:bg-surface-2/50">
              <td class="px-4 py-3 font-semibold text-fg">{{ r.name || r.id.slice(0, 8) }}</td>
              <td class="px-4 py-3 text-muted">{{ r.country || '🌐' }}</td>
              <td class="px-4 py-3 text-right tabular-nums text-fg">{{ Number(r.used_gb).toFixed(2) }} GB</td>
              <td class="px-4 py-3 text-right tabular-nums text-muted">{{ Number(r.remaining_gb).toFixed(2) }} GB</td>
              <td class="px-4 py-3 text-right font-bold tabular-nums text-brand">${{ Number(r.spent_usd).toFixed(2) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
