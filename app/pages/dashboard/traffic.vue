<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const api = useApi()
useSeoMeta({ title: () => `${t('panel.traffic')} — ${t('brand')}` })

interface Period { gb: string; cost: string }
interface Day { date: string; gb: string; cost: string }
interface Summary {
  traffic: { today: Period; yesterday: Period; last30: Period; all_time: Period }
  daily: Day[]
}
const { data: summary, status: sumStatus } = useCachedData<Summary>('summary', () => api.get<Summary>(API.proxies.summary))
const loading = computed(() => sumStatus.value === 'pending' && !summary.value)

const days = computed(() => summary.value?.daily || [])

function fmtGb(gb: string | number) {
  const n = Number(gb) || 0
  return n >= 1 ? `${n.toFixed(2)} GB` : `${(n * 1000).toFixed(0)} MB`
}
const rows = computed(() => {
  const tr = summary.value?.traffic
  return [
    { label: t('panel.today'), p: tr?.today },
    { label: t('panel.yesterday'), p: tr?.yesterday },
    { label: t('panel.in30'), p: tr?.last30 },
    { label: t('panel.allTime'), p: tr?.all_time },
  ]
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.traffic') }}</h1>

    <div v-if="loading" class="mt-6 card"><Spinner /></div>

    <!-- Day-by-day consumption over the last 30 days -->
    <div v-else class="mt-6 card">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-lg font-bold text-fg">{{ t('panel.trafficConsumption') }}</h2>
        <span class="text-sm text-muted">
          <bdi>{{ summary?.traffic.last30.gb == null ? '…' : fmtGb(summary?.traffic.last30.gb) }}</bdi> ·
          <span class="font-semibold text-brand">{{ summary?.traffic.last30.cost == null ? '…' : '$' + Number(summary?.traffic.last30.cost).toFixed(2) }}</span> ·
          {{ t('panel.in30') }}
        </span>
      </div>
      <div class="mt-5">
        <UsageChart :days="days" />
      </div>
    </div>

    <div v-if="!loading" class="mt-6 card max-w-2xl">
      <div class="divide-y divide-line">
        <div v-for="r in rows" :key="r.label" class="flex items-center justify-between py-4">
          <span class="text-sm text-muted">{{ r.label }}</span>
          <span dir="ltr" class="text-sm font-medium text-fg">{{ r.p?.gb == null ? '…' : fmtGb(r.p?.gb) }} · <span class="text-brand">{{ r.p?.cost == null ? '…' : '$' + Number(r.p?.cost).toFixed(2) }}</span></span>
        </div>
      </div>
    </div>
  </div>
</template>
