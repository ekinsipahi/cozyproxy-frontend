/**
 * Sitemap for ProxyPal: the public pages, listed by hand. Each entry has
 * the date its content last changed; update it when you change that page (a
 * date that is always "today" teaches crawlers to ignore the field).
 * Sign-in, sign-up and the dashboards are not listed. Native-language pages
 * (app/data/intl.ts) are added as they are written.
 */
import { INTL_PAGES } from '../../app/data/intl'

const PAGES: Array<[string, string]> = [
  ['/', '2026-12-05'],
]

export default defineEventHandler((event) => {
  const base = (process.env.NUXT_PUBLIC_SITE_URL || 'https://proxypal.com').replace(/\/$/, '')
  const pages: Array<[string, string]> = [
    ...PAGES,
    ...INTL_PAGES.map(p => [`/${p.market}/${p.slug}`, '2026-12-05'] as [string, string]),
  ]
  const urls = pages
    .map(([path, changed]) => `  <url><loc>${base}${path}</loc><lastmod>${changed}</lastmod></url>`)
    .join('\n')
  setHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
})
