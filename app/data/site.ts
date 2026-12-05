/**
 * ProxyPal: the facts the public pages may state, in one place.
 * ProxyPal is the developer's storefront: every page shows the proxy line
 * and the code that uses it. Prices on the pages come from the pricing API
 * when it answers (usePricing); the ladders below are the fallback and must
 * mirror the backend seed. Never write "$1/GB": prices read $0.99, $1.79.
 * Public pages show "from" prices only; the full table lives in the dashboard.
 */
export const SITE = {
  name: 'ProxyPal',
  wordmark: 'proxypal',
  tagline: 'Rotating proxies you set up with one line. Billed per GB.',
  trustpilot: 'https://www.trustpilot.com/review/proxypal.com',
} as const

export const FACTS = {
  pool: '26M+',
  countries: '180+',
  uptime: '99.9%',
  minCrypto: 5,
  minCard: 15,
  firstTopUpBonusPct: 10,
  referralPct: 10,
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

export interface Pool {
  slug: PoolSlug
  name: string
  exits: string      // what the exit IPs are, in a few words
  pick: string       // when a developer picks this pool
  sticky: boolean    // sticky sessions offered
  city: boolean      // city targeting offered
}

export const POOLS: Pool[] = [
  {
    slug: 'residential',
    name: 'Residential',
    exits: 'home broadband lines',
    pick: 'The target treats visitors from servers differently: shops, search results, anything with a bot wall.',
    sticky: true,
    city: true,
  },
  {
    slug: 'mobile',
    name: 'Mobile 4G/5G',
    exits: 'phone carrier networks',
    pick: 'The target is an app or a social platform that expects traffic from phones.',
    sticky: true,
    city: false,
  },
  {
    slug: 'datacenter',
    name: 'Datacenter',
    exits: 'server ranges',
    pick: 'The target does not mind servers and you have a lot to fetch: the lowest price per GB we sell.',
    sticky: false,
    city: false,
  },
]

/** Countries offered in the home page's line builder (all three pools reach them). */
export const BUILDER_COUNTRIES: Array<{ code: string; name: string }> = [
  { code: 'us', name: 'United States' },
  { code: 'de', name: 'Germany' },
  { code: 'gb', name: 'United Kingdom' },
  { code: 'br', name: 'Brazil' },
  { code: 'in', name: 'India' },
  { code: 'jp', name: 'Japan' },
]

export interface Coin { slug: string; name: string; ticker: string; note?: string }

/** What the hosted crypto checkout accepts. `slug` is a CoinIcon key. */
export const COINS: Coin[] = [
  { slug: 'bitcoin', name: 'Bitcoin', ticker: 'BTC' },
  { slug: 'monero', name: 'Monero', ticker: 'XMR' },
  { slug: 'usdt', name: 'Tether', ticker: 'USDT', note: 'TRC20 or ERC20' },
  { slug: 'ethereum', name: 'Ethereum', ticker: 'ETH' },
  { slug: 'litecoin', name: 'Litecoin', ticker: 'LTC' },
  { slug: 'usdc', name: 'USD Coin', ticker: 'USDC' },
  { slug: 'solana', name: 'Solana', ticker: 'SOL' },
]

export const usd = (n: number) => `$${n.toFixed(2)}`

/** How billing works, as key/value rows (printed like a config file on the home page). */
export const BILLING: Array<[string, string]> = [
  ['unit', 'gigabytes of traffic, per pool'],
  ['subscription', 'none: nothing renews by itself'],
  ['credit', 'prepaid wallet in USD, never expires'],
  ['top_up.crypto', `from $${FACTS.minCrypto}, seven coins, no ID asked`],
  ['top_up.card', `from $${FACTS.minCard}, 3-D Secure`],
  ['first_top_up', `+${FACTS.firstTopUpBonusPct}% extra credit`],
  ['rate', 'drops as your largest single top-up grows, and stays there'],
  ['threads', 'no limit on simultaneous connections'],
]

/** Asked before the first request. */
export const HOME_FAQS: Array<{ q: string; a: string }> = [
  { q: 'What exactly do I get after signing up?', a: 'A line: one host, one port, a username and a password. You paste it into a scraper, a browser profile or a script, and each request leaves from an IP in the country you chose.' },
  { q: 'How do I change country or session type?', a: 'In the dashboard you tick them and copy the new line. In code it is a change to the username, so one account can run many countries at the same time.' },
  { q: 'Is it HTTP or SOCKS5?', a: 'Both, on every line, with username and password login. Browsers cannot send a password to a SOCKS5 proxy, so use the HTTP port there.' },
  { q: 'How long does a sticky session hold an IP?', a: `From ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, on residential and mobile lines. The IP comes from a shared pool; the login is yours alone.` },
  { q: 'Can I try it without paying?', a: `There is no free tier. The smallest top-up is $${FACTS.minCrypto} in crypto, and what you do not use stays in the wallet.` },
  { q: 'Do you keep a log of what I fetch?', a: 'No. We count gigabytes per line, because that is the bill. The addresses you request and the responses are not stored.' },
  { q: 'Is there an API?', a: 'Yes. Whatever the dashboard does (create lines, read usage, top up) the API does too, with a key from your account page.' },
]
