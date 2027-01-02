<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'reseller', middleware: ['auth', 'reseller'] })

const { t } = useI18n()
const localePath = useLocalePath()
const api = useApi()
const { load } = useResellerStatus()
const summary = useShownReseller()

useSeoMeta({ title: () => `${t('reseller.navOverview')} — ${t('brand')}` })

interface UsageRow { id: string; name: string; country: string; used_gb: string; spent_usd: string; remaining_gb: string; status: string }
interface UsagePayload { subusers: UsageRow[]; total_spent_usd: string; balance_usd: string }

const { data: usage, status: usageStatus } = useCachedData<UsagePayload>('reseller-usage', () =>
  api.get<UsagePayload>(API.reseller.usage),
)

onMounted(() => load(true))

/** An amount that is not known yet is no zero. */
const usd = (v: number | null) => (v === null ? '…' : v.toFixed(2))
const balance = computed(() => (summary.value ? Number(summary.value.balance_usd || 0) : null))
const spent = computed(() => (usage.value ? Number(usage.value.total_spent_usd || 0) : null))
const topSpenders = computed(() =>
  [...(usage.value?.subusers || [])].sort((a, b) => Number(b.used_gb) - Number(a.used_gb)).slice(0, 5),
)

const stats = computed(() => [
  { icon: '💳', label: t('reseller.balance'), value: summary.value ? `$${usd(balance.value)}` : '…', accent: true },
  { icon: '🏷️', label: t('reseller.rate'), value: summary.value ? `$${summary.value.rate_per_gb || '—'}/GB` : '…', accent: false },
  { icon: '👥', label: t('reseller.subusers'), value: summary.value ? String(summary.value.subuser_count ?? 0) : '…', accent: false },
  { icon: '📉', label: t('reseller.totalSpent'), value: `$${usd(spent.value)}`, accent: false },
])
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('reseller.overviewTitle') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('reseller.overviewSub') }}</p>

    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="s in stats" :key="s.label" class="card card-hover relative overflow-hidden">
        <div v-if="s.accent" class="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(213,116,85,0.10),transparent)]" />
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand/15 to-accent/15 text-sm">{{ s.icon }}</span>
          {{ s.label }}
        </div>
        <div class="mt-2 text-3xl font-extrabold" :class="s.accent ? 'gradient-text' : 'text-fg'">{{ s.value }}</div>
      </div>
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-3">
      <div class="card lg:col-span-2">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-bold text-fg">{{ t('reseller.whoSpent') }}</h2>
          <NuxtLink :to="localePath('/reseller/usage')" class="text-sm text-brand hover:underline">{{ t('reseller.viewAll') }} →</NuxtLink>
        </div>
        <Spinner v-if="usageStatus === 'pending' && !usage" />
        <p v-else-if="!topSpenders.length" class="mt-4 text-sm text-muted">{{ t('reseller.noSubusers') }}</p>
        <div v-else class="mt-3 divide-y divide-line">
          <div v-for="row in topSpenders" :key="row.id" class="flex items-center justify-between py-2.5">
            <div class="min-w-0">
              <div class="truncate text-sm font-semibold text-fg">{{ row.name || row.id.slice(0, 8) }}</div>
              <div class="text-xs text-muted">{{ row.country || '🌐' }} · {{ Number(row.used_gb).toFixed(2) }} GB {{ t('reseller.used') }}</div>
            </div>
            <span class="text-sm font-bold text-brand">${{ Number(row.spent_usd).toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="font-bold text-fg">{{ t('reseller.quickActions') }}</h3>
        <div class="mt-3 space-y-2">
          <NuxtLink :to="localePath('/reseller/subusers')" class="btn-primary block w-full !py-2.5 text-center text-sm">➕ {{ t('reseller.createSubuser') }}</NuxtLink>
          <NuxtLink :to="localePath('/reseller/balance')" class="btn-ghost block w-full !py-2.5 text-center text-sm">💳 {{ t('reseller.navBalance') }}</NuxtLink>
          <NuxtLink :to="localePath('/reseller/api')" class="btn-ghost block w-full !py-2.5 text-center text-sm">🧩 {{ t('reseller.navApi') }}</NuxtLink>
        </div>
        <div class="mt-4 rounded-xl border border-brand/20 bg-brand/5 p-3 text-xs leading-relaxed text-muted">
          {{ t('reseller.overviewTip') }}
        </div>
      </div>
    </div>
  </div>
</template>
