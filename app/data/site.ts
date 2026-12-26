/**
 * ProxyPal: the facts the public pages may state, in one place.
 *
 * The shop explains proxies in everyday words, for people who have never used one.
 * Prices on the pages come from the pricing API when it answers (usePricing); the
 * ladders below are the fallback and mirror the backend. Public pages show the lowest
 * price of each kind ("from"), the full table lives in the dashboard. Prices are never
 * rounded to a dollar: they read $0.99, $1.79.
 * Server routes and nuxt.config read this file too, so it imports nothing.
 */
export const SITE = {
  /** Names the keys in the visitor's browser and the site in the crawl log. */
  slug: 'proxypal',
  name: 'ProxyPal',
  url: 'https://proxypal.com',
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
  residential: [[0, 1.79], [50, 1.59], [250, 1.39], [1000, 1.19], [2000, 0.99]],
  mobile: [[0, 3.99], [50, 3.59], [250, 3.19], [1000, 2.89], [2000, 2.75], [3500, 2.62], [5000, 2.49]],
  datacenter: [[0, 0.99], [50, 0.89], [250, 0.79], [1000, 0.69], [2000, 0.66], [3500, 0.63], [5000, 0.59]],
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
