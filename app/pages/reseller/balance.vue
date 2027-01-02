<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'reseller', middleware: ['auth', 'reseller'] })

const { t } = useI18n()
const api = useApi()
const { load } = useResellerStatus()
const summary = useShownReseller()

useSeoMeta({ title: () => `${t('reseller.navBalance')} — ${t('brand')}` })

interface Txn { id: string; kind: string; amount_usd: string; balance_after: string; description: string; subuser_ref: string; created_at: string }
const { data: txData, status: txStatus } = useCachedData<{ transactions: Txn[] }>('reseller-txns', () =>
  api.get<{ transactions: Txn[] }>(API.reseller.transactions),
)
const txns = computed(() => txData.value?.transactions || [])

onMounted(() => load(true))

const ladder = computed(() => summary.value?.rate_ladder || [])
/** An amount that is not known yet is no zero (components/WalletAmount.vue). */
const balance = computed(() => (summary.value ? Number(summary.value.balance_usd || 0) : null))
const lifetime = computed(() => (summary.value ? Number(summary.value.lifetime_deposited_usd || 0) : null))

function fmtDate(d: string) {
  return new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}
const kindColor = (k: string) => k === 'deposit' || k === 'refund' ? 'text-emerald-400' : k === 'charge' ? 'text-amber-400' : 'text-muted'
const fmtUsd = (v: string | number) => Number(v).toLocaleString('en-US', { maximumFractionDigits: 0 })
</script>

<template>
  <div class="max-w-4xl">
    <h1 class="text-2xl font-bold text-fg">{{ t('reseller.balanceTitle') }}</h1>

    <div class="mt-6 grid gap-4 sm:grid-cols-3">
      <div class="card relative overflow-hidden">
        <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(213,116,85,0.10),transparent)]" />
        <div class="text-sm text-muted">{{ t('reseller.balance') }}</div>
        <div class="mt-2 text-3xl font-extrabold gradient-text"><WalletAmount :value="balance" /></div>
      </div>
      <div class="card">
        <div class="text-sm text-muted">{{ t('reseller.lifetimeDeposited') }}</div>
        <div class="mt-2 text-3xl font-extrabold text-fg"><WalletAmount :value="lifetime" /></div>
      </div>
      <div class="card">
        <div class="text-sm text-muted">{{ t('reseller.rate') }}</div>
        <div class="mt-2 text-3xl font-extrabold text-fg">${{ summary?.rate_per_gb || '—' }}<span class="text-base font-medium text-muted">/GB</span></div>
      </div>
    </div>

    <!-- Deposit ladder -->
    <h2 class="mt-8 text-lg font-bold text-fg">{{ t('reseller.ladderTitle') }}</h2>
    <p class="mt-1 text-sm text-muted">{{ t('reseller.ladderSub') }}</p>
    <div class="mt-3 card overflow-hidden p-0">
      <div class="overflow-x-auto">
        <div class="min-w-[360px]">
          <div class="grid grid-cols-2 border-b border-line px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
            <div>{{ t('reseller.depositCol') }}</div>
            <div class="text-right">{{ t('reseller.rateCol') }}</div>
          </div>
          <div
            v-for="row in ladder" :key="row.level"
            class="grid grid-cols-2 items-center px-4 py-3 transition"
            :class="row.current ? 'ring-2 ring-inset ring-brand bg-brand/5' : ''"
          >
            <div class="flex items-center gap-1.5">
              <span class="text-sm font-bold text-fg">${{ fmtUsd(row.min_deposit) }}<span class="text-xs font-medium text-muted">+</span></span>
              <span v-if="row.level === ladder.length">👑</span>
              <span v-if="row.current" class="rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold leading-none text-on-brand">{{ t('reseller.youAreHere') }}</span>
            </div>
            <div class="text-right text-sm font-bold tabular-nums" :class="row.current ? 'text-brand' : 'text-fg'">${{ row.rate }}/GB</div>
          </div>
        </div>
      </div>
    </div>

    <div class="mt-4 rounded-xl border border-brand/20 bg-brand/5 p-4 text-sm leading-relaxed text-muted">
      💬 {{ t('reseller.depositHelp') }}
    </div>

    <!-- Transactions -->
    <h2 class="mt-8 text-lg font-bold text-fg">{{ t('reseller.transactions') }}</h2>
    <div class="mt-3 card overflow-hidden p-0">
      <Spinner v-if="txStatus === 'pending' && !txData" />
      <p v-else-if="!txns.length" class="p-4 text-sm text-muted">{{ t('reseller.noTx') }}</p>
      <div v-else class="divide-y divide-line">
        <div v-for="tx in txns" :key="tx.id" class="flex items-center justify-between gap-3 px-4 py-3">
          <div class="min-w-0">
            <div class="truncate text-sm text-fg">{{ tx.description || tx.kind }}</div>
            <div class="text-xs text-muted">{{ fmtDate(tx.created_at) }}<span v-if="tx.subuser_ref"> · {{ tx.subuser_ref }}</span></div>
          </div>
          <div class="text-right">
            <div class="text-sm font-bold" :class="kindColor(tx.kind)">{{ Number(tx.amount_usd) >= 0 ? '+' : '-' }}${{ Math.abs(Number(tx.amount_usd)).toFixed(2) }}</div>
            <div class="text-xs text-muted">${{ Number(tx.balance_after).toFixed(2) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
