/**
 * Google Analytics 4 (gtag.js) — loaded on EVERY page, client-side only.
 * Sends the initial page_view + one on each SPA route change, so GA sees the
 * full journey (which pages users linger on / bounce from). Conversion events
 * (sign_up, begin_checkout, purchase, create_proxy...) are fired from pages via
 * useGtag(). Set NUXT_PUBLIC_GA_ID to disable/override.
 *
 * Google Ads: conversions are imported from this GA4 property by default (link
 * the property in Google Ads), which needs nothing here. Setting
 * NUXT_PUBLIC_GADS_ID ("AW-XXXXXXXXXX") additionally loads the Google Ads tag,
 * for native Ads conversions (see composables/useConversions.ts).
 */
export default defineNuxtPlugin(() => {
  const id = useRuntimeConfig().public.gaId as string
  if (!id) return

  // Inject the gtag.js library on every page.
  useHead({
    script: [{ src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true }],
  })

  const w = window as any
  w.dataLayer = w.dataLayer || []
  w.gtag = function () { w.dataLayer.push(arguments) }
  w.gtag('js', new Date())
  // Let us send SPA page_views manually so single-page navigations are counted.
  w.gtag('config', id, { send_page_view: false })
  const adsId = String(useRuntimeConfig().public.gadsId || '')
  if (/^AW-[0-9]{6,}$/.test(adsId)) w.gtag('config', adsId)

  const router = useRouter()
  const sendPageView = (path: string) => {
    w.gtag('event', 'page_view', {
      page_path: path,
      page_location: window.location.href,
      page_title: document.title,
    })
  }
  // Initial load + every subsequent route change.
  sendPageView(router.currentRoute.value.fullPath)
  router.afterEach((to) => sendPageView(to.fullPath))
})
