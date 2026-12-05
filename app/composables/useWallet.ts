/**
 * The signed-in customer's wallet — one fetch, shared by the header chip and
 * every panel page that shows or depends on the balance.
 *
 * Two rules, both learned from customers opening tickets about "my balance is
 * gone":
 *
 *  1. UNKNOWN IS NOT ZERO. Until the API has answered, `balance` is null and the
 *     UI shows a loading state (components/WalletAmount.vue). "$0.00" is only
 *     ever shown for a wallet that really holds nothing. A failed fetch keeps
 *     the last value that was right, or stays unknown and retries — it never
 *     turns into a zero.
 *  2. A REFRESH REALLY REFRESHES. This uses useCachedData's `live` mode, so the
 *     balance follows a top-up or metered usage without a page reload: on mount,
 *     when the tab is looked at again, every 30 s while visible, and whenever a
 *     page calls `refresh()` (e.g. right after a card payment is confirmed).
 *
 * Everything that needs the wallet goes through here, so there is exactly one
 * handler for the shared 'wallet' key (useAsyncData keeps the first one it sees).
 */
import { API } from '~/config/api'

export interface WalletData {
  balance_usd: string
  lifetime_deposited_usd?: string
  best_deposit_usd?: string
  has_deposited?: boolean
  next_min_deposit?: string
  promo?: { rate: string; gb_remaining: string; label: string } | null
  campaigns?: any[]
  offer?: any
}

const RETRY_MS = [1500, 3000, 6000, 12000] // first-load failures; after that the 30 s poll carries on

export function useWallet() {
  const api = useApi()
  const res = useCachedData<WalletData>('wallet', () => api.get<WalletData>(API.billing.wallet), { live: true })

  /** A real answer from the API is on hand. */
  const known = computed(() => res.data.value != null && res.data.value.balance_usd != null)
  /** The balance in USD, or null while it is not known (loading / failed). */
  const balance = computed<number | null>(() => {
    if (!known.value) return null
    const n = Number(res.data.value!.balance_usd)
    return Number.isFinite(n) ? n : null
  })
  /** The first load failed and nothing is on hand yet (it is being retried). */
  const failed = computed(() => !known.value && res.status.value === 'error')

  if (import.meta.client) {
    let tries = 0
    let timer: ReturnType<typeof setTimeout> | null = null
    watch(failed, (isFailed) => {
      if (!isFailed || timer || tries >= RETRY_MS.length) return
      timer = setTimeout(() => { timer = null; res.refresh() }, RETRY_MS[tries++])
    }, { immediate: true })
    onBeforeUnmount(() => { if (timer) clearTimeout(timer) })
  }

  return { wallet: res.data, balance, known, failed, status: res.status, refresh: res.refresh }
}
