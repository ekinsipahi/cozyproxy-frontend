/** robots.txt. The sitemap address follows the site's origin. */
import { cleanAddress } from '../../app/data/address'
import { SITE } from '../../app/data/site'

export default defineEventHandler((event) => {
  const base = cleanAddress(process.env.NUXT_PUBLIC_SITE_URL || SITE.url)
  setHeader(event, 'Content-Type', 'text/plain; charset=UTF-8')
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /dashboard',
    'Disallow: /reseller',
    'Disallow: /reset-password',
    'Disallow: /forgot-password',
    '',
    `Sitemap: ${base}/sitemap.xml`,
    '',
  ].join('\n')
})
