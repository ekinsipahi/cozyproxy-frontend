/**
 * The address search engines are given: an index that names the one list behind it
 * (/sitemap-pages.xml). A second list can be added later without sending anything anew.
 */
import { SITE } from '../../app/data/site'

export default defineEventHandler((event) => {
  const base = (process.env.NUXT_PUBLIC_SITE_URL || SITE.url).replace(/\/$/, '')
  setHeader(event, 'Content-Type', 'application/xml; charset=UTF-8')
  return '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + `  <sitemap><loc>${base}/sitemap-pages.xml</loc></sitemap>\n</sitemapindex>`
})
