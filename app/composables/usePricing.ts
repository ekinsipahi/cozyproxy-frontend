import { API } from '~/config/api'
import { LADDERS, type PoolSlug } from '~/data/site'

interface Tier { min_deposit_usd: string; price_per_gb: string }
interface ProxyType { slug: string; tiers: Tier[] }

/**
 * The lowest price per GB of each kind, for the public pages: from the pricing API when it
 * answers, from the ladders in data/site.ts until then and whenever it does not. The request
 * is lazy, so a slow backend never holds a page back; the server and the first render in the
 * browser both show the fallback, which is the same number.
 */
export function usePricing() {
  const api = useApi()
  const { data } = useAsyncData('proxy-types', () =>
    api.get<ProxyType[]>(API.billing.proxyTypes).catch(() => [] as ProxyType[]),
  { lazy: true })

  function floor(slug: PoolSlug): number {
    const tiers = (data.value || []).find(p => p.slug === slug)?.tiers || []
    const live = tiers.map(t => Number(t.price_per_gb)).filter(p => Number.isFinite(p) && p > 0)
    return Math.min(...(live.length ? live : LADDERS[slug].map(row => row[1])))
  }

  return { floor }
}
