<script setup lang="ts">
/**
 * OfferBanner — the customer's sign-up offer (ad landing pages), from the wallet
 * API's `offer` object: the per-GB rates it gives, how much of the first $250
 * has been loaded, and how much offer credit is left. Renders nothing for an
 * account without an offer or once it is used up (the API then sends null).
 * `cta` adds a "Top up" button — off on the balance page, where the form is
 * already on screen. `stacked` keeps the two rates in one column for a narrow
 * card (the balance page's side column).
 */
export interface WalletOffer {
  code: string
  cap_usd: string
  deposited_usd: string
  room_usd: string
  credit_left_usd: string
  rates: Record<string, string>
  ladder_rates: Record<string, string>
}

const props = defineProps<{ offer?: WalletOffer | null; cta?: boolean; stacked?: boolean }>()
const { t } = useI18n()
const localePath = useLocalePath()

const n = (v?: string | null) => Number(v || 0)
const usd0 = (v: number) => `$${v.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
const usd2 = (v: number) => `$${v.toFixed(2)}`

// Fixed order, and only the products the offer actually covers for this account.
const rows = computed(() => (['residential', 'mobile'] as const)
  .filter(slug => props.offer?.rates?.[slug])
  .map(slug => ({
    slug,
    name: t(`panel.${slug}`),
    rate: usd2(n(props.offer!.rates[slug])),
    was: usd2(n(props.offer!.ladder_rates?.[slug])),
  })))

const cap = computed(() => n(props.offer?.cap_usd))
const loaded = computed(() => Math.min(n(props.offer?.deposited_usd), cap.value))
const room = computed(() => n(props.offer?.room_usd))
const credit = computed(() => n(props.offer?.credit_left_usd))
const pct = computed(() => (cap.value > 0 ? Math.round((loaded.value / cap.value) * 100) : 0))
</script>

<template>
  <section v-if="offer && rows.length" class="relative overflow-hidden rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-emerald-400/[0.12] via-surface to-surface p-5 shadow-card" aria-labelledby="offer-banner-title">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="min-w-0">
        <h2 id="offer-banner-title" class="flex items-center gap-2 text-base font-bold text-fg">
          <span class="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-400/20 text-emerald-600 dark:text-emerald-300"><AppIcon name="gift" class="h-4 w-4" /></span>
          {{ t('offer.title') }}
        </h2>
        <p class="mt-1.5 text-sm text-muted">{{ t('offer.lead', { cap: usd0(cap) }) }}</p>
      </div>
      <NuxtLink v-if="cta && room > 0" :to="localePath('/dashboard/balance')" class="btn-primary shrink-0 px-4 py-2 text-sm">{{ t('dashboard.topup') }}</NuxtLink>
    </div>

    <dl class="mt-4 grid gap-2" :class="stacked ? '' : 'sm:grid-cols-2'">
      <div v-for="r in rows" :key="r.slug" class="flex items-baseline justify-between gap-3 rounded-xl border border-line bg-bg/60 px-3.5 py-2.5">
        <dt class="text-sm font-medium text-fg">{{ r.name }}</dt>
        <dd class="text-right">
          <span class="text-base font-extrabold text-emerald-600 tabular-nums dark:text-emerald-400">{{ r.rate }}/GB</span>
          <span class="ms-2 text-xs text-muted tabular-nums line-through">{{ r.was }}</span>
        </dd>
      </div>
    </dl>

    <div class="mt-4">
      <div class="h-2 overflow-hidden rounded-full bg-line" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100" :aria-label="t('offer.loaded', { loaded: usd0(loaded), cap: usd0(cap) })">
        <div class="h-full rounded-full bg-emerald-500 transition-[width] duration-500" :style="{ width: `${pct}%` }" />
      </div>
      <div class="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-xs text-muted">
        <span class="font-medium text-fg">{{ t('offer.loaded', { loaded: usd0(loaded), cap: usd0(cap) }) }}</span>
        <span v-if="room > 0">{{ t('offer.room', { room: usd0(room) }) }}</span>
        <span v-else>{{ t('offer.used', { cap: usd0(cap) }) }}</span>
        <span v-if="credit > 0">{{ t('offer.credit', { credit: usd2(credit) }) }}</span>
      </div>
    </div>
  </section>
</template>
