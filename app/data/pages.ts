/**
 * Every public page of the site, by hand. This one list feeds the cache rules
 * (nuxt.config.ts), the sitemap, the footer, /llms.txt and tests/pages.test.mjs.
 *
 * `changed` is the day the text of that page last changed. Move it when you change the page,
 * and only then: a date that is always "today" teaches crawlers to ignore the field.
 * Sign-in, sign-up and the panels are not public pages and are not listed.
 */
export interface PublicPage {
  path: string
  /** the link text in the footer */
  label: string
  /** what a reader finds there, for /llms.txt */
  line: string
  changed: string
  /** which footer column the page stands in */
  column: 'guides' | 'shop' | 'rules'
}

export const PUBLIC_PAGES: PublicPage[] = [
  { path: '/', label: 'What is my IP, and what is a proxy?', line: 'shows the visitor the IP address websites see, and explains proxies as a letter with a sender', changed: '2026-12-25', column: 'guides' },
  { path: '/proxy-settings', label: 'Proxy settings, device by device', line: 'where the four details go on Windows, Mac, iPhone, Android and in the browsers, what each setting leaves out, and how to turn it off', changed: '2026-12-25', column: 'guides' },
  { path: '/change-ip-address', label: 'Change your IP address', line: 'every way to a new IP address, the ones that cost nothing first', changed: '2026-12-25', column: 'guides' },
  { path: '/pricing', label: 'What it costs', line: 'what a gigabyte is, how many you need and what that comes to', changed: '2026-12-25', column: 'shop' },
  { path: '/contact', label: 'Contact', line: 'how to reach a person', changed: '2026-12-25', column: 'shop' },
  { path: '/legal/terms', label: 'Terms', line: 'the contract in plain words', changed: '2026-12-25', column: 'rules' },
  { path: '/legal/privacy', label: 'Privacy', line: 'what is stored about a customer, who else receives something, and for how long', changed: '2026-12-25', column: 'rules' },
  { path: '/legal/refunds', label: 'Refunds', line: 'when unused credit goes back', changed: '2026-12-25', column: 'rules' },
  { path: '/legal/acceptable-use', label: 'Acceptable use', line: 'what a proxy from here may not be used for', changed: '2026-12-25', column: 'rules' },
]
