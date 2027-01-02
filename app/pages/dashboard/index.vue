<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const api = useApi()
const auth = useAuthStore()
const me = useShownUser()

interface Period { gb: string; cost: string }
interface Day { date: string; gb: string; cost: string }
interface TierProduct { slug: string; name: string; current_rate: string }
interface TierRow { level: number; min_deposit: string; current: boolean; rates: Record<string, string> }
interface RatesBlock {
  deposit_usd: string
  cumulative: boolean
  tier_index: number
  tier_total: number
  next_deposit_more: string | null
  products: TierProduct[]
  ladder: TierRow[]
}
interface Summary {
  created_lines: number
  active_lines: number
  traffic: { today: Period; yesterday: Period; last30: Period; all_time: Period }
  daily: Day[]
  rates: RatesBlock | null
}

useSeoMeta({ title: () => `${t('panel.dashboard')} — ${t('brand')}` })

// Shared wallet (composables/useWallet.ts): `walletBalance` is null while unknown.
const { wallet, balance: walletBalance, status: walletStatus } = useWallet()
const { data: summary, status: sumStatus } = useCachedData<Summary>('summary', () => api.get<Summary>(API.proxies.summary))
// First-load spinner: only while we have nothing cached yet for either source.
const loading = computed(() =>
  (sumStatus.value === 'pending' && !summary.value) || (walletStatus.value === 'pending' && !wallet.value),
)

const balance = computed(() => walletBalance.value ?? 0)
const avgDaily = computed(() => Number(summary.value?.traffic.last30.cost || 0) / 30)
// No "lasts for N days" while the balance is unknown: it would say 0 days.
const daysLeft = computed(() => (avgDaily.value > 0 && walletBalance.value !== null ? Math.floor(balance.value / avgDaily.value) : null))

const days = computed(() => summary.value?.daily || [])
const showTierInfo = ref(false)

// --- Deposit-tier ladder (gamified): one card, all tiers + all products at once ---
const tiers = computed(() => summary.value?.rates || null)
// Best tier at the TOP → the coral gets stronger as you climb.
const ladderTopFirst = computed(() => [...(tiers.value?.ladder || [])].reverse())
// The one top-up that reaches the next step: the full step while the biggest single
// top-up sets the price, only the rest of it once everything paid in counts together.
const nextStepAmount = computed(() => {
  const r = tiers.value
  const next = r?.ladder.find(row => Number(row.min_deposit) > Number(r.deposit_usd))
  return r && next ? Number(next.min_deposit) - (r.cumulative ? Number(r.deposit_usd) : 0) : 0
})
const shortName = (name: string) => name.replace(/\s*prox(y|ies)\s*$/i, '')
// The coral climbs with the tier level (1..total): higher = stronger.
function tierBg(level: number, total: number) {
  const t = total > 1 ? (level - 1) / (total - 1) : 1
  const a = 0.05 + t * 0.20 // 0.05 → 0.25
  return `linear-gradient(90deg, rgba(213,116,85,${a.toFixed(3)}) 0%, rgba(213,116,85,${(a * 0.3).toFixed(3)}) 100%)`
}

function fmtGb(gb: string | number) {
  const n = Number(gb)
  return n >= 1 ? `${n.toFixed(2)} GB` : `${(n * 1000).toFixed(0)} MB`
}
const fmtUsd = (v: string | number) => Number(v).toLocaleString('en-US', { maximumFractionDigits: 0 })

// Gamification: when the customer climbs to a cheaper tier, celebrate ONCE on their
// next dashboard visit — a "level up" animation + reward sparkle, kept in sync with
// the mounted tier card. A per-user "previous tier" lives in localStorage; we compare
// current vs previous, fire on a real climb, then store the current tier as the new
// baseline (so it never re-fires, and never fires on an existing customer's first load).
const { play: playTierChime } = useChime('coin')  // tier level-up = retro coin
const leveledUp = ref<{ tier: number } | null>(null)
const mounted = ref(false)
let celebrateTimer: ReturnType<typeof setTimeout> | null = null

function checkTierClimb() {
  if (!import.meta.client || !mounted.value) return
  const idx = tiers.value?.tier_index
  if (!idx || !auth.user) return // whose step it is must be known: it is remembered per person
  const uid = String(auth.user?.id || auth.user?.email || 'anon')
  const key = `pal-tier-seen:${uid}`
  const prevRaw = localStorage.getItem(key)
  const prev = prevRaw == null ? null : Number(prevRaw)
  if (prev != null && Number.isFinite(prev) && idx > prev) {
    leveledUp.value = { tier: idx }   // → "you leveled up" animation
    playTierChime()                   // → reward sparkle, in sync with the card
    if (celebrateTimer) clearTimeout(celebrateTimer)
    celebrateTimer = setTimeout(() => { leveledUp.value = null }, 6500)
  }
  if (prev == null || idx > prev) localStorage.setItem(key, String(idx)) // new baseline
}

onMounted(() => { mounted.value = true })
// Fires only once BOTH the component is mounted AND the tier data is present, so the
// sound + animation land together with the rendered card — never before (no SSR flash).
watch([() => tiers.value?.tier_index, mounted, () => auth.user?.id], checkTierClimb, { immediate: true })
onBeforeUnmount(() => { if (celebrateTimer) clearTimeout(celebrateTimer) })
const stats = computed(() => [
  { icon: '🌐', label: t('panel.activeProxies'), value: String(summary.value?.active_lines ?? '…'), accent: false, sub: '', wallet: false },
  { icon: '📦', label: t('panel.createdProxies'), value: String(summary.value?.created_lines ?? '…'), accent: false, sub: '', wallet: false },
  // `wallet`: drawn by <WalletAmount> (a shimmer while the balance is unknown).
  { icon: '💳', label: t('dashboard.balance'), value: `$${balance.value.toFixed(2)}`, accent: true, sub: '', wallet: true },
  { icon: '📉', label: t('panel.avgDailySpend'), value: summary.value ? `$${avgDaily.value.toFixed(2)}` : '…', accent: false, sub: daysLeft.value !== null ? t('panel.lastsFor', { days: daysLeft.value }) : '', wallet: false },
])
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
    <h1 class="text-2xl font-bold text-fg">
      {{ t('panel.hello', { name: me?.display_name || me?.email?.split('@')[0] || '' }) }}
    </h1>

    <!-- Any questions? A person answers tickets; feature requests welcome -->
    <HelpNote />

    <!-- Stat cards -->
    <div v-if="loading" class="mt-6 card"><Spinner /></div>
    <div v-else class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="s in stats" :key="s.label" class="card card-hover relative overflow-hidden">
        <div v-if="s.accent" class="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(213,116,85,0.10),transparent)]" />
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand/15 to-accent/15 text-sm">{{ s.icon }}</span>
          {{ s.label }}
        </div>
        <div class="mt-2 text-3xl font-extrabold" :class="s.accent ? 'gradient-text' : 'text-fg'">
          <WalletAmount v-if="s.wallet" :value="walletBalance" />
          <template v-else>{{ s.value }}</template>
        </div>
        <div v-if="s.sub" class="mt-1 text-xs text-muted">{{ s.sub }}</div>
      </div>
    </div>

    <!-- Sign-up offer (ad landing pages) — renders only for an account that holds one -->
    <OfferBanner :offer="wallet?.offer" cta class="mt-6" />

    <!-- Active email-marketing campaign (VIP lock / promo) — renders only when one is live for this user -->
    <CampaignCards :campaigns="wallet?.campaigns" />

    <!-- Your per-GB rate — gamified deposit-tier ladder (one card, all tiers at once) -->
    <div v-if="tiers && tiers.ladder.length" class="mt-6">
      <!-- Level-up celebration — fires once on a real tier climb, in sync with this card -->
      <Transition name="levelup">
        <div v-if="leveledUp" class="levelup" role="status" @click="leveledUp = null">
          <span class="levelup__spark" aria-hidden="true">✨</span>
          <div class="min-w-0">
            <div class="levelup__title">{{ t('panel.levelUpTitle') }}</div>
            <div class="levelup__sub">{{ t('panel.levelUpBody', { n: leveledUp.tier, total: tiers.tier_total }) }}</div>
          </div>
          <span class="levelup__badge">{{ leveledUp.tier === tiers.tier_total ? '👑' : '⭐' }} {{ t('panel.tierN', { n: leveledUp.tier, total: tiers.tier_total }) }}</span>
          <span class="levelup__glow" aria-hidden="true"></span>
        </div>
      </Transition>

      <div class="flex flex-wrap items-center gap-2">
        <h2 class="text-lg font-bold text-fg">{{ t('panel.yourRates') }}</h2>
        <span class="rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold text-muted">
          {{ t('panel.tierN', { n: tiers.tier_index, total: tiers.tier_total }) }}
        </span>
        <button
          class="flex h-5 w-5 items-center justify-center rounded-full border border-line text-[11px] font-bold italic text-muted transition hover:border-brand hover:text-brand"
          :aria-expanded="showTierInfo" :aria-label="t('panel.tierExplainTitle')"
          @click="showTierInfo = !showTierInfo"
        >i</button>
        <span v-if="tiers.cumulative" class="rounded-full bg-brand/15 px-2.5 py-0.5 text-[11px] font-bold text-brand">♾️ {{ t('panel.cumulativeOn') }}</span>
      </div>

      <!-- Tier explainer (click 'i' → open/close) -->
      <div v-if="showTierInfo" class="mt-3 rounded-xl border border-brand/30 bg-brand/5 p-4 text-sm leading-relaxed text-muted">
        <p class="font-semibold text-fg">{{ t('panel.tierExplainTitle') }}</p>
        <p class="mt-1">{{ t('panel.tierExplainBody') }}</p>
        <p class="mt-2 font-semibold text-brand">⭐ {{ t('panel.tierExplainCumulative') }}</p>
      </div>

      <!-- The ladder table: rows = deposit tiers (best on top), columns = each product's rate -->
      <div class="mt-3 card overflow-hidden p-0">
        <div class="overflow-x-auto">
          <div class="min-w-[420px]">
            <!-- header -->
            <div
              class="grid items-center gap-2 border-b border-line px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted"
              :style="{ gridTemplateColumns: `minmax(96px,1.1fr) repeat(${tiers.products.length}, minmax(0,1fr))` }"
            >
              <div>{{ t('panel.depositCol') }}</div>
              <div v-for="p in tiers.products" :key="p.slug" class="text-right capitalize">{{ shortName(p.name) }}</div>
            </div>
            <!-- tier rows -->
            <div
              v-for="row in ladderTopFirst" :key="row.level"
              class="relative grid items-center gap-2 px-4 py-3 transition"
              :class="row.current ? 'ring-2 ring-inset ring-brand' : ''"
              :style="{ gridTemplateColumns: `minmax(96px,1.1fr) repeat(${tiers.products.length}, minmax(0,1fr))`, background: tierBg(row.level, tiers.tier_total) }"
            >
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-sm font-bold text-fg">${{ fmtUsd(row.min_deposit) }}<span class="text-xs font-medium text-muted">+</span></span>
                  <span v-if="row.level === tiers.tier_total">👑</span>
                </div>
                <!-- "you're here" marker — kept in the left column so it never covers a rate -->
                <span
                  v-if="row.current"
                  class="mt-1 inline-block rounded-full bg-brand px-2 py-0.5 text-[10px] font-bold leading-none text-on-brand shadow"
                >◀ {{ t('panel.youAreHere') }}</span>
              </div>
              <div v-for="p in tiers.products" :key="p.slug" class="text-right">
                <span
                  class="text-sm font-bold tabular-nums"
                  :class="row.current ? 'text-brand' : 'text-fg'"
                >${{ Number(row.rates[p.slug]).toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- next-tier nudge -->
      <p v-if="nextStepAmount" class="mt-2 text-sm font-medium text-brand">
        🎉 {{ t('panel.unlockNext', { amount: fmtUsd(nextStepAmount) }) }}
      </p>
      <p v-else class="mt-2 text-sm font-semibold text-brand">👑 {{ t('panel.bestRate') }}</p>
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-3">
      <!-- Usage chart -->
      <div class="card lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-lg font-bold text-fg">{{ t('panel.trafficConsumption') }}</h2>
          <span class="text-sm text-muted">
            <bdi>{{ summary?.traffic.last30.gb == null ? '…' : fmtGb(summary?.traffic.last30.gb) }}</bdi> ·
            <span class="text-brand font-semibold">{{ summary?.traffic.last30.cost == null ? '…' : '$' + Number(summary?.traffic.last30.cost).toFixed(2) }}</span> ·
            {{ t('panel.in30') }}
          </span>
        </div>
        <div class="mt-5">
          <!-- "No usage yet" is an answer, so it waits for one -->
          <UsageChart v-if="summary" :days="days" />
          <Spinner v-else />
        </div>
      </div>

      <!-- Traffic breakdown -->
      <div class="card">
        <h3 class="font-bold text-fg">{{ t('panel.traffic') }}</h3>
        <div class="mt-3 divide-y divide-line">
          <div v-for="r in rows" :key="r.label" class="flex items-center justify-between py-2.5">
            <span class="text-sm text-muted">{{ r.label }}</span>
            <span dir="ltr" class="text-sm font-medium text-fg">{{ r.p?.gb == null ? '…' : fmtGb(r.p?.gb) }} · <span class="text-brand">{{ r.p?.cost == null ? '…' : '$' + Number(r.p?.cost).toFixed(2) }}</span></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* "You leveled up": one look in both themes, dark text on coral. */
.levelup {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  padding: 14px 16px;
  border-radius: 16px;
  cursor: pointer;
  color: #0D1117;
  background: linear-gradient(100deg, #D57455, #F0B9A6);
  box-shadow: 0 14px 34px -12px rgba(213, 116, 85, 0.6);
}
.levelup__spark { font-size: 1.6rem; animation: lu-bounce 0.9s ease infinite; }
.levelup__title { font-weight: 800; font-size: 1rem; line-height: 1.15; }
.levelup__sub { font-size: 0.8rem; opacity: 0.92; margin-top: 2px; }
.levelup__badge {
  margin-left: auto;
  flex-shrink: 0;
  font-weight: 800;
  font-size: 0.8rem;
  white-space: nowrap;
  background: rgba(13, 17, 23, 0.12);
  border: 1px solid rgba(13, 17, 23, 0.35);
  padding: 4px 10px;
  border-radius: 999px;
}
.levelup__glow {
  position: absolute;
  inset: 0;
  background: linear-gradient(100deg, transparent 20%, rgba(255, 255, 255, 0.35) 50%, transparent 80%);
  transform: translateX(-100%);
  animation: lu-sweep 1.9s ease-in-out infinite;
  pointer-events: none;
}
@keyframes lu-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px) rotate(-8deg); } }
@keyframes lu-sweep { 0% { transform: translateX(-100%); } 60%, 100% { transform: translateX(100%); } }
/* pop-in / fade-out */
.levelup-enter-active { transition: transform 0.45s cubic-bezier(0.2, 1.2, 0.3, 1), opacity 0.45s; }
.levelup-leave-active { transition: transform 0.3s ease, opacity 0.3s; }
.levelup-enter-from { transform: scale(0.85) translateY(-6px); opacity: 0; }
.levelup-leave-to { transform: scale(0.96); opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .levelup__spark, .levelup__glow { animation: none; }
  .levelup-enter-active, .levelup-leave-active { transition: opacity 0.3s; }
  .levelup-enter-from, .levelup-leave-to { transform: none; }
}
</style>
