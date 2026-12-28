import { API } from '~/config/api'
import { FACTS, LADDERS, type PoolSlug } from '~/data/site'

interface Tier { min_deposit_usd: string; price_per_gb: string }
interface ProxyType { slug: string; tiers: Tier[] }

/**
 * The lowest price per GB of each kind, for the public pages: from the pricing API when it
 * answers, from the ladders in data/site.ts until then and whenever it does not. The request
 * is lazy, so a slow backend never holds a page back; the server and the first render in the
 * browser both show the fallback, which is the same number.
 *
 * Nobody starts at that price: a small first top-up buys at the first step of the ladder. So the
 * pages also say in gigabytes and web pages what the first dollars are good for (firstGb, firstPages),
 * with the first-time extra in it and cut, never rounded up. The step itself is not shown as a price.
 */
const PAGE_GB = 0.0029 // HTTP Archive, Page Weight report, 1 December 2026: 2,900 KB
export function usePricing() {
  const api = useApi()
  const { data } = useAsyncData('proxy-types', () =>
    // an address that answers with something else, a parking page for one, counts as no answer
    api.get<ProxyType[]>(API.billing.proxyTypes).then(list => (Array.isArray(list) ? list : [])).catch(() => [] as ProxyType[]),
  { lazy: true })

  function floor(slug: PoolSlug): number {
    const tiers = (data.value || []).find(p => p.slug === slug)?.tiers || []
    const live = tiers.map(t => Number(t.price_per_gb)).filter(p => Number.isFinite(p) && p > 0)
    return Math.min(...(live.length ? live : LADDERS[slug].map(row => row[1])))
  }

  /** the price of a gigabyte after a small first top-up */
  function entry(slug: PoolSlug): number {
    const steps = ((data.value || []).find(p => p.slug === slug)?.tiers || [])
      .map(t => [Number(t.min_deposit_usd), Number(t.price_per_gb)] as const).filter(([from, p]) => Number.isFinite(from) && p > 0)
    return steps.length ? steps.reduce((a, b) => (b[0] < a[0] ? b : a))[1] : LADDERS[slug][0]![1]
  }
  const first = (slug: PoolSlug, dollars: number) => dollars * (100 + FACTS.firstTopUpBonusPct) / 100 / entry(slug)
  const firstGb = (slug: PoolSlug, dollars: number) => Math.floor(first(slug, dollars) * 10) / 10
  const firstPages = (slug: PoolSlug, dollars: number) => (Math.floor(first(slug, dollars) / PAGE_GB / 50) * 50).toLocaleString('en-US')

  return { floor, entry, firstGb, firstPages }
}
