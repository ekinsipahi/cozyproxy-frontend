/**
 * CozyProxy: the facts the public pages may state, in one place.
 *
 * The shop explains proxies in everyday words, for people who have never used one.
 * Prices on the pages come from the pricing API when it answers (usePricing); the
 * ladders below are the fallback and mirror this shop's own price list in the backend
 * (apps/billing/shop_prices.py). Public pages show the lowest price of each kind ("from"),
 * the full table lives in the dashboard. Prices are never rounded to a dollar: they read
 * $1.04, $1.74.
 * Server routes and nuxt.config read this file too, so it imports nothing.
 */
export const SITE = {
  /** Names the keys in the visitor's browser and the site in the crawl log. */
  slug: 'cozyproxy',
  name: 'CozyProxy',
  url: 'https://cozyproxy.com',
} as const

export const FACTS = {
  /** addresses in the home (residential) pool */
  pool: '26M+',
  countries: '180+',
  /** Countries with phone addresses: fewer than with home addresses. */
  mobileCountries: '130+',
  minCrypto: 5,
  minCard: 15,
  firstTopUpBonusPct: 10,
  /** how long a home address can be asked to stay, in minutes (it goes earlier when that home goes offline) */
  stickyMinMinutes: 1,
  stickyMaxMinutes: 120,
} as const

export type PoolSlug = 'residential' | 'mobile' | 'datacenter'

/** [biggest single top-up in USD, price per GB]. The first row is the entry rate. */
export const LADDERS: Record<PoolSlug, Array<[number, number]>> = {
  residential: [[0, 1.74], [40, 1.54], [180, 1.34], [600, 1.14], [1800, 1.04]],
  mobile: [[0, 3.84], [40, 3.44], [180, 3.04], [600, 2.74], [1800, 2.54]],
  datacenter: [[0, 0.94], [40, 0.84], [180, 0.74], [600, 0.64], [1800, 0.61]],
}

export const usd = (n: number) => `$${n.toFixed(2)}`

export interface Coin { slug: string; name: string; note?: string }

/** What the hosted checkouts accept. `slug` is a CoinIcon key. */
export const PAY_WITH: Coin[] = [
  { slug: 'card', name: 'Bank card' },
  { slug: 'bitcoin', name: 'Bitcoin' },
  { slug: 'monero', name: 'Monero' },
  { slug: 'usdt', name: 'Tether', note: 'TRC20 or ERC20' },
  { slug: 'ethereum', name: 'Ethereum' },
  { slug: 'litecoin', name: 'Litecoin' },
  { slug: 'usdc', name: 'USD Coin' },
  { slug: 'solana', name: 'Solana' },
]
