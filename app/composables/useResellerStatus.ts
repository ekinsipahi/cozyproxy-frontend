import { API } from '~/config/api'

/**
 * Shared reseller status — the gate that decides panel routing.
 *
 * GET /reseller/panel/summary returns {is_reseller, approved, status, ...} for
 * ANY authenticated user (is_reseller=false + status="none" when they've never
 * applied). The result is cached in useState so the whole app (middleware,
 * layout redirect, pages) shares ONE fetch per session.
 */
export interface ResellerSummary {
  is_reseller: boolean
  approved?: boolean
  status: string // none | pending | approved | suspended
  company_name?: string
  has_api_key?: boolean
  api_key_prefix?: string
  balance_usd?: string
  lifetime_deposited_usd?: string
  rate_per_gb?: string
  tier_index?: number
  tier_total?: number
  subuser_count?: number
  total_spent_usd?: string
  rate_ladder?: { level: number; min_deposit: string; rate: string; current: boolean }[]
}

export function useResellerStatus() {
  const state = useState<ResellerSummary | null>('reseller_summary', () => null)

  async function load(force = false): Promise<ResellerSummary | null> {
    if (state.value && !force) return state.value
    const auth = useAuthStore()
    if (!auth.isAuthenticated) return null
    const api = useApi()
    try {
      state.value = await api.get<ResellerSummary>(API.reseller.summary)
    } catch {
      state.value = null
    }
    return state.value
  }

  const isApprovedReseller = computed(() => !!state.value?.approved)

  return { summary: state, load, isApprovedReseller }
}
