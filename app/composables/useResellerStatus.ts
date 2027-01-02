import { API } from '~/config/api'

/**
 * Shared reseller status: the gate that decides which panel somebody sees.
 *
 * GET /reseller/panel/summary answers {is_reseller, approved, status, ...} for
 * ANY signed-in user (is_reseller=false and status="none" for somebody who never
 * applied). The answer is kept in useState, so the middleware, the layouts and
 * the pages share one.
 *
 * `null` means "not known", never "no reseller". A question without an answer
 * keeps what was known, and nobody is sent to the application page for it.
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

// In the browser only: the question that is on its way, so that two askers share one answer.
let asking: Promise<ResellerSummary | null> | null = null
let next: ReturnType<typeof setTimeout> | undefined // the next one, after a question without an answer
let missed = 0 // how many of those in a row

export function useResellerStatus() {
  const state = useState<ResellerSummary | null>('reseller_summary', () => null)

  async function load(force = false): Promise<ResellerSummary | null> {
    if (state.value && !force) return state.value
    const auth = useAuthStore()
    if (!auth.isAuthenticated) return null
    if (asking && !force) return asking
    const api = useApi()
    const mine: Promise<ResellerSummary | null> = api.get<ResellerSummary>(API.reseller.summary)
      // a later question, or another customer, makes this answer worthless
      .then((answer) => { if (asking === mine) { state.value = answer; missed = 0 } }, (e: any) => {
        // What is known stays, but it may be old by now: GB have just been bought, or a reseller stands in the dashboard
        // without the link to their panel. So it is asked again soon, a few times at most.
        if (asking !== mine || missed >= 4 || (e?.statusCode ?? 500) < 500) return
        clearTimeout(next)
        next = setTimeout(() => { if (!asking) load(true) }, 2000 * 2 ** missed++)
      })
      .then(() => { if (asking === mine) asking = null; return state.value })
    asking = mine
    return mine
  }

  const isApprovedReseller = computed(() => !!state.value?.approved)

  return { summary: state, load, isApprovedReseller }
}

/** Another customer begins (forgetCustomer in useCachedData.ts). */
export function forgetReseller() {
  asking = null
  clearTimeout(next)
  missed = 0
  useState<ResellerSummary | null>('reseller_summary', () => null).value = null
}
