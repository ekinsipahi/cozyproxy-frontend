/**
 * Canonical site URL for ABSOLUTE links in SEO tags (og:image, JSON-LD @id /
 * url / logo, hreflang alternates, share links).
 *
 * Never derive these from the request. Public marketing pages are served from
 * Nitro's SWR cache, and a cached render runs with the Host header (and
 * cookies) stripped, so Nuxt's request-derived origin comes back as
 * "http://localhost" — and that string was being baked into the cached HTML
 * site-wide. NUXT_PUBLIC_SITE_URL (the same value i18n uses for canonicals) is
 * the source of truth; it is exposed as runtimeConfig.public.siteUrl.
 *
 * Returns the same shape pages previously consumed from the request URL
 * (`origin`, `href`, `pathname`), so call sites only swapped the composable.
 */
export function useSiteURL() {
  const config = useRuntimeConfig()
  const route = useRoute()
  const origin = String(config.public.siteUrl || 'https://proxypal.com').replace(/\/+$/, '')
  return {
    origin,
    pathname: route.path,
    href: origin + route.fullPath,
  }
}
