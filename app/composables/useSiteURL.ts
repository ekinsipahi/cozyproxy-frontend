import { cleanAddress } from '~/data/address'
import { SITE } from '~/data/site'

/**
 * The site's own address for absolute links in the head (og:image, JSON-LD, hreflang).
 *
 * Never take these from the request. Public pages come out of a cache whose render runs
 * without the Host header, so the request says "http://localhost" and that would be
 * written into the copy everybody gets. NUXT_PUBLIC_SITE_URL is the source (the same
 * value i18n uses for the canonical link), with SITE.url behind it.
 */
export function useSiteURL() {
  const config = useRuntimeConfig()
  const route = useRoute()
  const origin = cleanAddress(config.public.siteUrl || SITE.url)
  return {
    origin,
    pathname: route.path,
    href: origin + route.fullPath,
  }
}
