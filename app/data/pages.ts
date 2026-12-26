/**
 * Every public page of the site, by hand. This one list feeds the cache rules
 * (nuxt.config.ts), the sitemap, the menu, the footer, /llms.txt and tests/pages.test.mjs.
 *
 * `changed` is the day the text of that page last changed. Move it when you change the page,
 * and only then: a date that is always "today" teaches crawlers to ignore the field.
 * Sign-in, sign-up and the panels are not public pages and are not listed.
 */
export interface PublicPage {
  path: string
  /** the link text in the footer; of a page about one kind of proxy, "its name: the same in everyday words" (the menu shows both) */
  label: string
  /** what a reader finds there, for /llms.txt */
  line: string
  changed: string
  /** which footer column the page stands in; the ones in 'kinds' are in the menu too */
  column: 'guides' | 'kinds' | 'shop' | 'rules'
}

export const PUBLIC_PAGES: PublicPage[] = [
  { path: '/', label: 'What is my IP, and what is a proxy?', line: 'shows the visitor the IP address websites see, and explains proxies as a letter with a sender', changed: '2026-12-26', column: 'guides' },
  { path: '/proxy-settings', label: 'Proxy settings, device by device', line: 'where the four details go on Windows, Mac, iPhone, Android and in the browsers, what each setting leaves out, and how to turn it off', changed: '2026-12-26', column: 'guides' },
  { path: '/change-ip-address', label: 'Change your IP address', line: 'every way to a new IP address, the ones that cost nothing first', changed: '2026-12-26', column: 'guides' },
  { path: '/residential-proxy', label: 'Residential proxy: a home address', line: 'what a website reads from a home address, whether it changes or stays, what an ordinary day with it costs, and what the labels in other shops mean', changed: '2026-12-26', column: 'kinds' },
  { path: '/mobile-proxy', label: 'Mobile proxy: a phone address', line: 'the three things people want from a proxy for mobile and which of them needs a phone address, what 4G, LTE and 5G change, and what one minute on a phone network looks like', changed: '2026-12-26', column: 'kinds' },
  { path: '/datacenter-proxy', label: 'Datacenter proxy: a server address', line: 'how to find out for a few cents whether a server address is enough, and which pages turn it away', changed: '2026-12-26', column: 'kinds' },
  { path: '/rotating-proxy', label: 'Rotating proxy: a new address by itself', line: 'when the address changes, how long each kind can stay, what a backconnect proxy is, and which kind to rotate', changed: '2026-12-26', column: 'kinds' },
  { path: '/socks5-proxy', label: 'SOCKS5 proxy: for programs that ask for one', line: 'SOCKS5 or HTTP, a SOCKS5 setting field by field, and where it does not work', changed: '2026-12-26', column: 'kinds' },
  { path: '/buy-proxy', label: 'How to buy a proxy', line: 'three questions that find the right kind, every click until the first page opens, how to judge a proxy provider, and what private, shared, premium and anonymous mean', changed: '2026-12-26', column: 'shop' },
  { path: '/pricing', label: 'What it costs', line: 'what a gigabyte is, how many you need and what that comes to, what the first top-up buys, how to spend less, and how to pay by card or with a coin', changed: '2026-12-26', column: 'shop' },
  { path: '/contact', label: 'Contact', line: 'how to reach a person', changed: '2026-12-25', column: 'shop' },
  { path: '/legal/terms', label: 'Terms', line: 'the contract in plain words', changed: '2026-12-26', column: 'rules' },
  { path: '/legal/privacy', label: 'Privacy', line: 'what is stored about a customer, who else receives something, and for how long', changed: '2026-12-26', column: 'rules' },
  { path: '/legal/refunds', label: 'Refunds', line: 'when unused credit goes back', changed: '2026-12-26', column: 'rules' },
  { path: '/legal/acceptable-use', label: 'Acceptable use', line: 'what a proxy from here may not be used for', changed: '2026-12-25', column: 'rules' },
]
