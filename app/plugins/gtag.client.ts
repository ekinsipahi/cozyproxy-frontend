/**
 * Google Analytics 4 (gtag.js), in the browser only and only for visits that are
 * counted (composables/useVisitCount.ts). In Europe that means: not before the note
 * at the foot of the window has been answered with a yes.
 *
 * Sends one page_view for the first page and one for each change of page. The events
 * of the panels (sign_up, begin_checkout, purchase, create_proxy…) go through useGtag().
 * Without NUXT_PUBLIC_GA_ID nothing of this runs.
 *
 * NUXT_PUBLIC_GADS_ID ("AW-XXXXXXXXXX") adds the Google Ads tag for native conversions
 * (composables/useConversions.ts); usually the GA4 property is linked in Google Ads and
 * this stays empty. The note asks about Analytics only, so the Ads tag is left out for
 * everybody who had to be asked. Extend the note in all languages before changing that.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const { gaId, gadsId } = useRuntimeConfig().public
  const id = String(gaId || '')
  if (!id) return

  const w = window as any
  const router = useRouter()
  const { counted, asks } = useVisitCount()
  const running = shallowRef(false)

  // The library is on the page only while somebody is being counted.
  useHead(() => running.value
    ? { script: [{ key: 'gtag-js', src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true }] }
    : {})

  /** Tell Google which page is open. What follows the question mark on some pages is between us and the
   *  customer: the one-time token of a mail, the number of a card payment, the page to go back to.
   *  Of those, Google gets the bare address. */
  function enter(path: string) {
    const bare = /^\/(reset-password|login|dashboard|reseller)([/?#]|$)/.test(path)
    const page_path = bare ? path.split(/[?#]/)[0]! : path
    const page_location = bare ? window.location.origin + page_path : window.location.href.split('#')[0]!
    w.gtag('set', { page_location })
    return () => w.gtag('event', 'page_view', { page_path, page_location, page_title: document.title })
  }

  function start() {
    running.value = true
    w.dataLayer = w.dataLayer || []
    w.gtag = function () { w.dataLayer.push(arguments) }
    const off = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }
    if (asks.value) {
      w.gtag('consent', 'default', off)
      w.gtag('consent', 'update', { analytics_storage: 'granted' })
    }
    // Not asked although the address is European (the clock is set elsewhere): Google then sets no cookie.
    else w.gtag('consent', 'default', { ...off, region: 'DE FR IT ES PL NL BE SE AT GR PT CZ HU RO BG DK FI SK IE HR LT SI LV EE CY LU MT IS NO LI GB CH'.split(' ') })
    w.gtag('js', new Date())
    // Page views are sent by hand below, so that changes of page inside the app count too.
    w.gtag('config', id, { send_page_view: false })
    const adsId = String(gadsId || '')
    if (!asks.value && /^AW-[0-9]{6,}$/.test(adsId)) w.gtag('config', adsId)

    // When the app is created, the router goes once more to where it already is, and a jump to a
    // heading of the page changes the address too. Neither is a new page.
    let here = router.currentRoute.value.fullPath.split('#')[0]!
    enter(here)()
    // A change of page is counted when the new page is complete. Until then the tab still carries the
    // title of the page before, and Google would list the visit under that one. The clock is for a
    // change that brings no new page (another query), the first line for somebody who is off again already.
    let count: (() => void) | undefined
    router.afterEach((to, _from, failure) => {
      const path = to.fullPath.split('#')[0]!
      if (failure || path === here) return
      count?.()
      here = path
      const send = enter(path), clock = setTimeout(() => count?.(), 3000)
      count = () => { count = undefined; clearTimeout(clock); send() }
    })
    nuxtApp.hook('page:finish', () => { setTimeout(() => count?.()) })
  }

  const stop = watch(counted, (yes) => {
    if (!yes) return
    start()
    nextTick(() => stop())
  }, { immediate: true })
})
