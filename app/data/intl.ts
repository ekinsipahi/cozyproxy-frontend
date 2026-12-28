/**
 * Native-language pages (pSEO schema), rendered at /<market>/<slug> by
 * app/pages/[market]/[slug].vue: Hungarian, Uzbek, Bengali, Bulgarian,
 * Azerbaijani and Serbian, written 2026-12-06 from the keyword research in
 * seo-audits/new-sites/arastirma/cozyproxy-<lang>-plan.md. Copy is written
 * natively for this site.
 *
 *  - Pages of the same `group` in different markets are each other's hreflang
 *    alternates; a group listed in GROUP_EN has an English x-default.
 *  - `tool: 'my-ip'` puts the "your IP right now" box under the lead.
 *  - Only the languages named in launched-markets.ts are on the site: the sitemap,
 *    the hreflang links and the page view all go through launchedPages().
 * This file holds EVERY page of every language: only server code (the
 * sitemap, the hreflang links) and the checkers import it. The page view
 * loads one language at a time from intl-pages/<lang>.ts; markets and types
 * live in intl-markets.ts. Imports are relative so server routes can read it.
 */
import { GROUP_EN, findMarket, type IntlPage } from './intl-markets'
import { LAUNCHED_MARKETS } from './launched-markets'
import { HU_PAGES } from './intl-pages/hu'
import { UZ_PAGES } from './intl-pages/uz'
import { BN_PAGES } from './intl-pages/bn'
import { BG_PAGES } from './intl-pages/bg'
import { AZ_PAGES } from './intl-pages/az'
import { SR_PAGES } from './intl-pages/sr'

export * from './intl-markets'

export const INTL_PAGES: IntlPage[] = [...HU_PAGES, ...UZ_PAGES, ...BN_PAGES, ...BG_PAGES, ...AZ_PAGES, ...SR_PAGES]

/** The day the text of these pages last changed (they were written together). */
export const INTL_CHANGED = '2026-12-06'

/** The pages of the languages that are switched on. */
export const launchedPages = (launched = LAUNCHED_MARKETS) => INTL_PAGES.filter(p => launched.includes(p.market))

/** The group an English page stands for, '' when it has no native version. */
export const groupOfPath = (path: string) => Object.keys(GROUP_EN).find(group => GROUP_EN[group] === path) || ''

/** hreflang alternates of a page: every launched market's page of its group, plus English where it exists. */
export function alternatesOf(page: Pick<IntlPage, 'group'>, launched = LAUNCHED_MARKETS): Array<{ hreflang: string; path: string }> {
  const out = launchedPages(launched).filter(p => p.group === page.group)
    .map(p => ({ hreflang: findMarket(p.market)?.hreflang || p.market, path: `/${p.market}/${p.slug}` }))
  if (!out.length) return []
  const en = GROUP_EN[page.group]
  if (en) out.push({ hreflang: 'en', path: en }, { hreflang: 'x-default', path: en })
  return out
}
