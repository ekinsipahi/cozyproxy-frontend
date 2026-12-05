/**
 * ProxyPal: the facts the public pages may state, in one place.
 * ProxyPal is the friendly storefront: it explains proxies in everyday words
 * for people who have never used one, and keeps the technical details for a
 * short section at the end. Prices on the pages come from the pricing API
 * when it answers (usePricing); the ladders below are the fallback and must
 * mirror the backend seed. Never write "$1/GB": prices read $0.99, $1.79.
 * Public pages show "from" prices only; the full table lives in the dashboard.
 */
export const SITE = {
  name: 'ProxyPal',
  wordmark: 'proxypal',
  tagline: 'Proxies made simple: appear in the country you choose, pay for what you use.',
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
  name: string       // the plain name a visitor reads
  pro: string        // the trade name, for people who know it
  sees: string       // what the website on the other end sees
  blurb: string      // when to choose it, in one or two sentences
  sticky: boolean    // can keep the same address for a while
}

export const POOLS: Pool[] = [
  {
    slug: 'residential',
    name: 'Home internet',
    pro: 'Residential proxies',
    sees: 'a home internet connection',
    blurb: 'You look like an ordinary household. The safe choice for shops, search engines and most websites.',
    sticky: true,
  },
  {
    slug: 'mobile',
    name: 'Mobile network',
    pro: 'Mobile 4G/5G proxies',
    sees: 'a phone on a mobile network',
    blurb: 'You look like someone on their phone. The best fit for apps and social platforms.',
    sticky: true,
  },
  {
    slug: 'datacenter',
    name: 'Server',
    pro: 'Datacenter proxies',
    sees: 'a server in a data centre',
    blurb: 'The fastest and the lowest price. Fine for websites that do not mind visits from servers.',
    sticky: false,
  },
]

/** Countries offered in the home page's picker (all three kinds reach them). */
export const PICKER_COUNTRIES: Array<{ code: string; name: string }> = [
  { code: 'US', name: 'United States' },
  { code: 'DE', name: 'Germany' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'BR', name: 'Brazil' },
  { code: 'IN', name: 'India' },
  { code: 'JP', name: 'Japan' },
]
/** The same list in the shape the earlier developer-style builder reads. */
export const BUILDER_COUNTRIES = PICKER_COUNTRIES.map(c => ({ code: c.code.toLowerCase(), name: c.name }))

/** What people use it for, in everyday words. */
export const USES: Array<{ title: string; body: string }> = [
  { title: 'Compare prices abroad', body: 'Shops and airlines often show different prices per country. See the price a local sees before you buy, or before you set your own.' },
  { title: 'See search results like a local', body: 'Search results and ads change with location. Check where your site or your ad really shows up in another country.' },
  { title: 'Test your own website or app', body: 'Open your site the way a visitor from Germany, Brazil or Japan would: language, currency, checkout and all.' },
  { title: 'Collect public information', body: 'Gather public listings or prices for research, without every request coming from one address.' },
]

/** From nothing to working, in three steps. */
export const STEPS: Array<{ title: string; body: string }> = [
  { title: 'Sign up with an email', body: 'An email and a password. No ID, no phone number, no call with sales.' },
  { title: 'Add a little credit', body: `Pay with crypto from $${FACTS.minCrypto} or by card from $${FACTS.minCard}. Your first top-up gets ${FACTS.firstTopUpBonusPct}% extra.` },
  { title: 'Pick a country and connect', body: 'Choose the country, copy your proxy details and paste them into your browser, app or tool. That is the whole setup.' },
]

/** Pricing in plain sentences. */
export const PRICING_POINTS: string[] = [
  'You pay for the data you use, counted in gigabytes (GB).',
  'No subscription. Nothing renews on its own.',
  'Credit stays in your account until you use it. It never expires.',
  'The more you top up at once, the lower your price per GB, and it stays that low.',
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

/** Asked before the first top-up, answered in plain words. */
export const HOME_FAQS: Array<{ q: string; a: string }> = [
  { q: 'What is a proxy, in simple terms?', a: "A middle step between you and a website. Your request goes to the proxy first and leaves from there, so the website sees the proxy's address and country, not yours." },
  { q: 'Do I need technical skills?', a: 'No. You get four things to copy (an address, a port, a username and a password) and paste them into the proxy settings of your browser, app or tool. If you get stuck, open a ticket and a person helps you.' },
  { q: 'Is it the same as a VPN?', a: 'Not quite. A VPN moves your whole device to one location. A proxy works for the browser or app you set it in, lets you pick the country each time, and can give you a new address on every visit.' },
  { q: 'What is a GB and how much do I need?', a: 'A gigabyte is a measure of data. One GB is roughly 400 ordinary web pages; pages full of video and images use more. Most people start with the smallest top-up and see how far it goes.' },
  { q: 'Can I try it for free?', a: `There is no free version. The smallest top-up is $${FACTS.minCrypto} in crypto, and whatever you do not use stays in your account.` },
  { q: 'Do you keep track of the websites I visit?', a: 'No. We count how much data you use, because that is the bill. The websites you open and what you send to them are not recorded.' },
  { q: 'What if something does not work?', a: 'Open a ticket in your dashboard. A real person answers it, and the whole conversation stays in one place.' },
]

/** For people who write code: the same service, in their terms. */
export const DEV_FACTS: string[] = [
  'HTTP, HTTPS and SOCKS5 on every line, with username and password login',
  `Rotating (a new IP per request) or sticky (the same IP for ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes)`,
  'No limit on simultaneous connections',
  'An API that does everything the dashboard does',
]

/** Kept for the earlier developer-style page parts (key/value billing rows). */
export const BILLING: Array<[string, string]> = [
  ['unit', 'gigabytes of traffic'],
  ['subscription', 'none'],
  ['credit', 'prepaid, never expires'],
]
