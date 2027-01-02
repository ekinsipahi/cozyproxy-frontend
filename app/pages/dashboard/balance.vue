<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const api = useApi()
const { track } = useGtag()
const route = useRoute()
const { report: reportConversions } = useConversions()

useSeoMeta({ title: () => `${t('panel.balance')} — ${t('brand')}` })

interface Tx { id: string; kind: string; amount_usd: string; balance_after: string; description: string; created_at: string }
interface Tier { min_deposit_usd: string; price_per_gb: string }
interface PType { slug: string; name: string; tiers: Tier[] }

// Shared wallet (composables/useWallet.ts): `walletBalance` is null while unknown,
// and refreshWallet() really refetches — the balance must move the moment a
// payment is confirmed, without a page reload.
const { wallet, balance: walletBalance, refresh: refreshWallet } = useWallet()
const { data: txs, refresh: refreshTxs, status: txStatus } = useCachedData<Tx[]>('bal-txs', () => api.get<Tx[]>(API.billing.transactions), { poll: 30_000 })
const { data: ptypes } = useCachedData<PType[]>('ptypes', () => api.get<PType[]>(API.billing.proxyTypes), { keep: 600_000 })

const minDeposit = computed(() => Number(wallet.value?.next_min_deposit || 5))
const promo = computed(() => wallet.value?.promo || null)
// Card (Stripe) has a higher floor than crypto — small card charges lose most of
// their value to fixed fees + carry chargeback risk (kept in sync with the backend
// STRIPE_MIN_TOPUP_USD, $15). Crypto stays at the account's normal minimum.
const CARD_MIN = 15
const method = ref<'card' | 'crypto'>('crypto')
const effectiveMin = computed(() => method.value === 'card' ? Math.max(minDeposit.value, CARD_MIN) : minDeposit.value)
const amount = ref(5)
// Clamp only when the FLOOR changes (initial load, card/crypto switch) and on
// blur — never on each keystroke, which used to snap "10" to 5 and then to
// 50/1500 as the user kept typing. The Pay button is also gated on the minimum.
watch(effectiveMin, (m) => { if (m && amount.value < m) amount.value = m }, { immediate: true })
const belowMin = computed(() => !Number.isFinite(amount.value) || amount.value < effectiveMin.value)
function clampAmount() { if (effectiveMin.value && amount.value < effectiveMin.value) amount.value = effectiveMin.value }

// Deposit ladder: the bigger a single top-up, the lower the per-GB rate it
// unlocks (residential shown as the reference). Clicking a tier sets the amount.
const ladder = computed<Tier[]>(() => {
  const res = (ptypes.value || []).find(p => p.slug === 'residential') || (ptypes.value || [])[0]
  return res ? [...res.tiers].sort((a, b) => Number(a.min_deposit_usd) - Number(b.min_deposit_usd)) : []
})
// What sets the price after this top-up: the biggest single one, this one included.
// Once one of them was $1,000 or more, everything paid in counts together
// (backend: Wallet.tier_deposit).
const best = computed(() => Math.max(Number(wallet.value?.best_deposit_usd) || 0, Number(amount.value) || 0))
const cumulative = computed(() => best.value >= 1000)
const basis = computed(() => cumulative.value
  ? Math.round(((Number(wallet.value?.lifetime_deposited_usd) || 0) + (Number(amount.value) || 0)) * 100) / 100
  : best.value)
const activeTier = computed<Tier | null>(() => {
  let tier: Tier | null = null
  for (const tr of ladder.value) if (basis.value >= Number(tr.min_deposit_usd)) tier = tr
  return tier || ladder.value[0] || null
})
const nextTier = computed<Tier | null>(() =>
  ladder.value.find(tr => Number(tr.min_deposit_usd) > basis.value
    && (!activeTier.value || Number(tr.price_per_gb) < Number(activeTier.value.price_per_gb))) || null,
)

const loading = ref(false)
const error = ref('')
const notice = ref('')

// --- Crypto (NowPayments) ---
async function payCrypto() {
  const p = await api.post<{ invoice_url: string }>(API.payments.topup, { amount_usd: amount.value })
  if (p.invoice_url) window.location.href = p.invoice_url
  else error.value = 'Could not start payment.'
}

// GA4 funnel: fired when the user commits to paying (before leaving to the
// gateway). The actual `purchase` is fired on the success return below.
function trackCheckout() {
  track('begin_checkout', {
    currency: 'USD', value: Number(amount.value),
    payment_type: method.value, items: [{ item_name: 'wallet_topup' }],
  })
  track('add_payment_info', { currency: 'USD', value: Number(amount.value), payment_type: method.value })
}

// --- Card (Stripe Checkout — hosted redirect) ---
async function payCard() {
  const data = await api.post<{ checkout_url: string }>(
    API.payments.stripeTopup, { amount_usd: amount.value },
  )
  if (data.checkout_url) window.location.href = data.checkout_url
  else error.value = 'Could not start payment.'
}

async function pay() {
  error.value = ''; notice.value = ''; loading.value = true
  try {
    trackCheckout()
    if (method.value === 'card') await payCard()
    else await payCrypto()
  } catch (e: any) {
    error.value = e?.data?.detail || 'Could not start payment.'
  } finally {
    // The payment page takes a moment to come, and until then a second click would open a second bill.
    setTimeout(() => { loading.value = false }, error.value ? 0 : 5000)
  }
}

// Back from the gateway with ?status=success: credit the card payment, refresh
// the figures, then report the top-up to analytics. The reporting itself is
// server-tracked (composables/useConversions.ts): each top-up is sent once, and
// one that is credited only after this page has closed (crypto) is sent on the
// customer's next visit — the dashboard layout asks on every load.
onMounted(() => {
  if (route.query.status !== 'success') return
  notice.value = t('balancePage.processing')
  const sessionId = String(route.query.session_id || '')
  const run = async () => {
    // Credit straight from the Checkout session (webhook-independent) so the
    // balance updates now even if the webhook is delayed, disabled or failing.
    if (sessionId) { try { await api.post(API.payments.stripeConfirm, { session_id: sessionId }) } catch {} }
    await Promise.all([refreshWallet(), refreshTxs()])
    notice.value = ''
    reportConversions()
  }
  // With a session id we credit synchronously; crypto returns without one, so
  // keep the short wait for the IPN as before.
  if (sessionId) run()
  else setTimeout(run, 3500)
})

function fmt(d: string) { return new Date(d).toLocaleString('en-US') }

// --- Transactions: view modes + spend breakdown + CSV export ---
const viewMode = ref<'list' | 'daily' | 'monthly'>('list')

function groupSpend(keyFn: (d: Date) => string) {
  const map = new Map<string, { spent: number; added: number; count: number }>()
  for (const tx of txs.value || []) {
    const k = keyFn(new Date(tx.created_at))
    const g = map.get(k) || { spent: 0, added: 0, count: 0 }
    const amt = Number(tx.amount_usd)
    if (amt < 0) g.spent += -amt
    else g.added += amt
    g.count++
    map.set(k, g)
  }
  return [...map.entries()]
    .map(([key, v]) => ({ key, ...v }))
    .sort((a, b) => b.key.localeCompare(a.key))
}
const byDay = computed(() => groupSpend(d => d.toISOString().slice(0, 10)))
const byMonth = computed(() => groupSpend(d => d.toISOString().slice(0, 7)))
function fmtDay(k: string) {
  return new Date(k).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
function fmtMonth(k: string) {
  return new Date(k + '-01').toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
}

function exportCsv() {
  const rows: string[][] = [['Date', 'Type', 'Description', 'Amount USD', 'Balance After']]
  for (const tx of txs.value || []) {
    rows.push([
      new Date(tx.created_at).toISOString(),
      tx.kind,
      tx.description || '',
      Number(tx.amount_usd).toFixed(2),
      Number(tx.balance_after).toFixed(2),
    ])
  }
  const csv = rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `cozyproxy-transactions-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.balance') }}</h1>

    <div class="mt-6 grid gap-6 lg:grid-cols-3">
      <div class="card">
        <div class="text-sm text-muted">{{ t('dashboard.balance') }}</div>
        <div class="mt-1 text-4xl font-extrabold text-brand"><WalletAmount :value="walletBalance" /></div>

        <!-- Sign-up offer (ad landing pages): what this top-up is billed at -->
        <OfferBanner :offer="wallet?.offer" stacked class="mt-4" />

        <!-- Campaign promo banner -->
        <div v-if="promo" class="mt-4 rounded-xl border border-amber-400/40 bg-gradient-to-br from-amber-400/15 to-transparent p-3">
          <div class="flex items-center gap-1.5 text-sm font-bold text-fg"><span>🎉</span> Your ${{ Number(promo.rate).toFixed(2) }}/GB starter deal is active</div>
          <p class="mt-1 text-xs leading-relaxed text-muted">Deposit $10 and your first <strong class="text-fg">~{{ Math.round(Number(promo.gb_remaining)) }} GB</strong> of residential bills at <strong class="text-amber-400">${{ Number(promo.rate).toFixed(2) }}/GB</strong> — then the normal rate.</p>
        </div>

        <!-- Payment method -->
        <div class="mt-6 grid grid-cols-2 gap-2">
          <button
            class="rounded-xl border px-4 py-3 text-sm font-semibold transition"
            :class="method === 'card' ? 'border-brand bg-brand/10 text-brand' : 'border-line text-muted hover:bg-surface-2'"
            @click="method = 'card'"
          >💳 {{ t('balancePage.card') }}</button>
          <button
            class="rounded-xl border px-4 py-3 text-sm font-semibold transition"
            :class="method === 'crypto' ? 'border-brand bg-brand/10 text-brand' : 'border-line text-muted hover:bg-surface-2'"
            @click="method = 'crypto'"
          >₿ {{ t('balancePage.crypto') }}</button>
        </div>

        <div class="mt-4 space-y-3">
          <label class="text-sm text-muted">{{ t('dashboard.amount') }} · min ${{ effectiveMin }}</label>
          <input v-model.number="amount" type="number" :min="effectiveMin" class="w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none focus:border-brand" @blur="clampAmount" />
          <p class="text-xs text-muted">💳 Card: min $15 · ₿ Crypto: min ${{ minDeposit }}</p>

          <!-- Deposit ladder: load more at once, unlock a lower per-GB rate -->
          <div v-if="ladder.length" class="rounded-xl border border-line bg-surface-2 p-3">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-fg">{{ t('panel.residential') }}: {{ t('balancePage.ladderTitle') }}</span>
              <span v-if="activeTier" dir="ltr" class="font-bold text-brand">${{ Number(activeTier.price_per_gb).toFixed(2) }}/GB</span>
            </div>
            <div class="mt-2 space-y-1">
              <button
                v-for="tr in ladder" :key="tr.min_deposit_usd" type="button"
                class="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-xs transition"
                :class="activeTier && tr.min_deposit_usd === activeTier.min_deposit_usd ? 'bg-brand/15 font-semibold text-fg' : 'text-muted hover:bg-bg'"
                @click="amount = Math.max(Number(tr.min_deposit_usd) || effectiveMin, effectiveMin)"
              >
                <span>{{ Number(tr.min_deposit_usd) === 0 ? t('balancePage.ladderBase') : '$' + Number(tr.min_deposit_usd).toLocaleString('en-US') + '+' }}</span>
                <span dir="ltr">${{ Number(tr.price_per_gb).toFixed(2) }}/GB</span>
              </button>
            </div>
            <p v-if="nextTier" class="mt-2 text-[11px] text-brand">
              🎉 {{ t('balancePage.ladderNudge', { amount: (Number(nextTier.min_deposit_usd) - (cumulative ? basis : amount)).toLocaleString('en-US'), rate: Number(nextTier.price_per_gb).toFixed(2) }) }}
            </p>
            <NuxtLink to="/dashboard" class="mt-2 block text-[11px] text-muted underline hover:text-fg">{{ t('balancePage.ladderOther') }}</NuxtLink>
          </div>

          <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
          <p v-if="notice" class="text-sm text-brand">{{ notice }}</p>
          <button :disabled="loading || belowMin" class="btn-primary w-full disabled:opacity-60" @click="pay">
            {{ loading ? '…' : method === 'card' ? t('balancePage.payCard') : t('balancePage.payCrypto') }}
          </button>
          <p class="text-xs text-muted">{{ t('dashboard.meteredNote') }}</p>
        </div>
      </div>

      <div class="card lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-lg font-bold text-fg">{{ t('panel.transactions') }}</h2>
          <div class="flex flex-wrap items-center gap-2">
            <div class="inline-flex rounded-lg border border-line p-0.5 text-xs">
              <button
                v-for="m in (['list', 'daily', 'monthly'] as const)" :key="m"
                type="button"
                class="rounded-md px-2.5 py-1 font-semibold transition"
                :class="viewMode === m ? 'bg-brand/15 text-brand' : 'text-muted hover:text-fg'"
                @click="viewMode = m"
              >{{ t('balancePage.view_' + m) }}</button>
            </div>
            <button
              type="button"
              :disabled="!(txs || []).length"
              class="btn-ghost rounded-lg border border-line px-3 py-1.5 text-xs disabled:opacity-50"
              @click="exportCsv"
            >⬇ {{ t('panel.exportCsv') }}</button>
          </div>
        </div>

        <Spinner v-if="txStatus === 'pending' && !txs" class="mt-4" :pad="false" />
        <p v-else-if="!(txs || []).length" class="mt-4 text-sm text-muted">{{ t('panel.noTx') }}</p>

        <!-- Full list — scrollable, capped height -->
        <div v-else-if="viewMode === 'list'" class="mt-4 max-h-96 divide-y divide-line overflow-y-auto pr-1">
          <div v-for="tx in txs || []" :key="tx.id" class="flex items-center justify-between py-3">
            <div>
              <div class="text-sm text-fg">{{ tx.description || tx.kind }}</div>
              <div class="text-xs text-muted">{{ fmt(tx.created_at) }}</div>
            </div>
            <div class="text-right">
              <div class="text-sm font-semibold" :class="Number(tx.amount_usd) >= 0 ? 'text-green-400' : 'text-red-400'">
                {{ Number(tx.amount_usd) >= 0 ? '+' : '-' }}${{ Math.abs(Number(tx.amount_usd)).toFixed(2) }}
              </div>
              <div class="text-xs text-muted">${{ Number(tx.balance_after).toFixed(2) }}</div>
            </div>
          </div>
        </div>

        <!-- Day / month spend breakdown — scrollable, capped height -->
        <div v-else class="mt-4 max-h-96 divide-y divide-line overflow-y-auto pr-1">
          <div v-for="g in (viewMode === 'daily' ? byDay : byMonth)" :key="g.key" class="flex items-center justify-between py-3">
            <div>
              <div class="text-sm font-medium text-fg">{{ viewMode === 'daily' ? fmtDay(g.key) : fmtMonth(g.key) }}</div>
              <div class="text-xs text-muted">{{ g.count }} {{ t('balancePage.entries') }}</div>
            </div>
            <div class="text-right">
              <div class="text-sm font-semibold text-red-400">-${{ g.spent.toFixed(2) }} <span class="text-xs font-normal text-muted">{{ t('balancePage.spent') }}</span></div>
              <div v-if="g.added > 0" class="text-xs text-green-400">+${{ g.added.toFixed(2) }} {{ t('balancePage.added') }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
