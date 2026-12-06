/**
 * Native-language pages (pSEO schema), rendered at /<market>/<slug> by
 * app/pages/[market]/[slug].vue: Hungarian, Uzbek, Bengali, Bulgarian,
 * Azerbaijani and Serbian, written 2026-12-06 from the keyword research in
 * seo-audits/new-sites/arastirma/proxypal-<lang>-plan.md. Copy is written
 * natively for this site and never copied from another of the owner's sites.
 *
 *  - Pages of the same `group` in different markets are each other's hreflang
 *    alternates; a group listed in GROUP_EN has an English x-default.
 *  - `tool: 'my-ip'` puts the "your IP right now" box under the lead.
 *  - Every registered page goes into the sitemap automatically.
 * This file holds EVERY page of every language: only server code (the
 * sitemap, the hreflang links) and the checkers import it. The page view
 * loads one language at a time from intl-pages/<lang>.ts; markets and types
 * live in intl-markets.ts. Imports are relative so server routes can read it.
 */
import { GROUP_EN, findMarket, type IntlPage } from './intl-markets'
import { HU_PAGES } from './intl-pages/hu'
import { UZ_PAGES } from './intl-pages/uz'
import { BN_PAGES } from './intl-pages/bn'
import { BG_PAGES } from './intl-pages/bg'
import { AZ_PAGES } from './intl-pages/az'
import { SR_PAGES } from './intl-pages/sr'

export * from './intl-markets'

export const INTL_PAGES: IntlPage[] = [...HU_PAGES, ...UZ_PAGES, ...BN_PAGES, ...BG_PAGES, ...AZ_PAGES, ...SR_PAGES]

export function findIntlPage(market: string, slug: string): IntlPage | undefined {
  return INTL_PAGES.find(p => p.market === market && p.slug === slug)
}
/** hreflang alternates of a page: every market's page of its group, plus English where it exists. */
export function alternatesOf(page: Pick<IntlPage, 'group'>): Array<{ hreflang: string; path: string }> {
  const out = INTL_PAGES.filter(p => p.group === page.group).map(p => ({ hreflang: findMarket(p.market)?.hreflang || p.market, path: `/${p.market}/${p.slug}` }))
  const en = GROUP_EN[page.group]
  if (en) out.push({ hreflang: 'en', path: en }, { hreflang: 'x-default', path: en })
  return out
}
