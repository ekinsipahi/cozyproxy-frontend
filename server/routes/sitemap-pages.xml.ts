/**
 * Every public page with the day its text last changed (app/data/pages.ts), and the pages of
 * the native-language folders that are switched on (app/data/launched-markets.ts) with their
 * language versions. Sign-in, sign-up and the panels are not listed.
 */
import { cleanAddress } from '../../app/data/address'
import { LAUNCHED_MARKETS } from '../../app/data/launched-markets'
import { PUBLIC_PAGES } from '../../app/data/pages'
import { SITE } from '../../app/data/site'

interface Entry { path: string; changed: string; versions: Array<{ hreflang: string; path: string }> }

export default defineEventHandler(async (event) => {
  const base = cleanAddress(process.env.NUXT_PUBLIC_SITE_URL || SITE.url)
  const entries: Entry[] = PUBLIC_PAGES.map(({ path, changed }) => ({ path, changed, versions: [] }))
  if (LAUNCHED_MARKETS.length) {
    const { INTL_CHANGED, alternatesOf, groupOfPath, launchedPages } = await import('../../app/data/intl')
    for (const entry of entries) entry.versions = alternatesOf({ group: groupOfPath(entry.path) })
    for (const page of launchedPages()) {
      entries.push({ path: `/${page.market}/${page.slug}`, changed: INTL_CHANGED, versions: alternatesOf(page) })
    }
  }
  const urls = entries.map(({ path, changed, versions }) => {
    const links = versions.length > 1
      ? versions.map(v => `<xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${base}${v.path}"/>`).join('')
      : ''
    return `  <url><loc>${base}${path}</loc><lastmod>${changed}</lastmod>${links}</url>`
  }).join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
  return '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    + `${urls}\n</urlset>`
})
