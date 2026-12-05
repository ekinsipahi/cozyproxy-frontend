import { API } from '~/config/api'
import { LADDERS, type PoolSlug } from '~/data/site'

interface Tier { min_deposit_usd: string; price_per_gb: string }
interface ProxyType { slug: string; tiers: Tier[] }

/**
 * Price ladders for the public pages: the pricing API when it answers, the
 * static ladders (data/site.ts) until then and whenever it does not. The fetch
 * is lazy, so a slow backend never holds a page back; the server render and
 * the first client render both show the fallback, which is the same numbers.
 */
export function usePricing() {
  const api = useApi()
  const { data } = useAsyncData('proxy-types', () =>
    api.get<ProxyType[]>(API.billing.proxyTypes).catch(() => [] as ProxyType[]),
  { lazy: true })

  function ladder(slug: PoolSlug): Array<[number, number]> {
    const live = (data.value || []).find(p => p.slug === slug)
    if (live?.tiers?.length) {
      const rows = [...live.tiers]
        .map(t => [Number(t.min_deposit_usd), Number(t.price_per_gb)] as [number, number])
        .filter(([d, p]) => Number.isFinite(d) && Number.isFinite(p) && p > 0)
        .sort((a, b) => a[0] - b[0])
      if (rows.length) return rows
    }
    return LADDERS[slug]
  }
  const entry = (slug: PoolSlug) => ladder(slug)[0]![1]
  const floor = (slug: PoolSlug) => Math.min(...ladder(slug).map(r => r[1]))

  return { ladder, entry, floor }
}
