/**
 * The signed-in customer's wallet: one answer, shared by the chip in the header and every panel page that shows or depends
 * on the balance.
 *
 * Two rules, both learned from customers who opened tickets about "my balance is gone":
 *
 *  1. UNKNOWN IS NOT ZERO. Until the API has answered, `balance` is null and a shimmer stands there
 *     (components/WalletAmount.vue). "$0.00" is only ever shown for a wallet that really holds nothing.
 *  2. IT MOVES BY ITSELF. After a top-up or with the traffic used the amount changes without a reload: every 30 s while
 *     the page is looked at, and at once when a page calls `refresh()`, for example right after a card payment.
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

export function useWallet() {
  const api = useApi()
  const res = useCachedData<WalletData>('wallet', () => api.get<WalletData>(API.billing.wallet), { poll: 30_000 })

  /** A real answer from the API is on hand. */
  const known = computed(() => res.data.value != null && res.data.value.balance_usd != null)
  /** The balance in USD, or null while it is not known. */
  const balance = computed<number | null>(() => {
    if (!known.value) return null
    const n = Number(res.data.value!.balance_usd)
    return Number.isFinite(n) ? n : null
  })

  return { wallet: res.data, balance, known, status: res.status, refresh: res.refresh }
}
