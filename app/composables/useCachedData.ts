/**
 * Stale-while-revalidate wrapper around useAsyncData for the dashboard.
 *
 * The dashboard shows per-user data (no SSR value). This makes navigation feel
 * instant AND keeps the numbers continuously fresh:
 *
 *  1. `getCachedData` returns the last value for this key, so revisiting a page
 *     paints immediately from cache instead of flashing empty and refetching.
 *  2. Shared keys ('wallet', 'ptypes', 'summary') are fetched ONCE and reused
 *     across every page/layout that needs them.
 *  3. It self-refreshes: on navigation (mount), when the tab regains focus or
 *     becomes visible, when the network reconnects, and on a light interval
 *     while the tab is visible — so data never goes stale in front of the user.
 *
 * First visit (cache miss) still fetches normally with a loading state, exposed
 * as `pending` so cards can show a spinner.
 *
 * `live: true` — what (3) was always meant to be, opt-in per key for now.
 * Nuxt 4 asks `getCachedData` on EVERY fetch, including `refresh()`, and a
 * function that ignores the cause (as the default one below does) answers from
 * the cache each time: nothing is ever fetched again after the first load. In
 * live mode the cache only paints a mount; a refresh, a watched change and the
 * timers above really hit the API. And because a real fetch can fail, a failed
 * refresh keeps the last value that came back instead of blanking it (Nuxt
 * resets `data` to undefined on error). Used by the wallet and the transaction
 * list, where a stale or blank number sends customers to support.
 */
export function useCachedData<T>(
  key: string,
  handler: () => Promise<T>,
  opts: { watch?: any[]; poll?: number; live?: boolean } = {},
) {
  const nuxtApp = useNuxtApp()
  const cached = (k: string) => nuxtApp.payload.data[k] ?? nuxtApp.static.data[k]
  const live = opts.live === true
  const run = live
    ? async () => {
        try {
          return await handler()
        } catch (e) {
          // A refresh that fails must not wipe what is on screen: hand back the
          // last value the API gave us. Nothing on hand yet (first load) = let
          // the error through, so the caller shows "loading", not a made-up value.
          const last = nuxtApp.payload.data[key]
          if (last !== undefined && last !== null) return last as T
          throw e
        }
      }
    : handler
  const res = useAsyncData<T>(key, run, {
    lazy: true,
    server: false,
    watch: opts.watch,
    getCachedData: live
      ? (k, _app, ctx) => (ctx?.cause === 'initial' ? cached(k) : undefined)
      : k => cached(k),
  })

  if (import.meta.client) {
    // Only revalidate when the tab is actually being looked at — never hammer
    // the backend for a hidden/background tab.
    const revalidate = () => {
      if (document.visibilityState === 'visible') res.refresh()
    }
    const onVisible = () => { if (document.visibilityState === 'visible') res.refresh() }
    const pollMs = opts.poll ?? 30000 // 0 disables the interval
    let timer: ReturnType<typeof setInterval> | null = null

    onMounted(() => {
      // Served from cache on this mount → revalidate quietly in the background.
      if (res.data.value != null) res.refresh()
      window.addEventListener('focus', revalidate)
      document.addEventListener('visibilitychange', onVisible)
      window.addEventListener('online', revalidate)
      if (pollMs > 0) timer = setInterval(revalidate, pollMs)
    })
    onBeforeUnmount(() => {
      window.removeEventListener('focus', revalidate)
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('online', revalidate)
      if (timer) clearInterval(timer)
    })
  }

  // The server never asks the API, so its page used to arrive "idle" and empty: for a moment it said
  // "no tickets yet" or showed zeros, and the browser, already loading, drew something else over it.
  // Nothing on hand and nothing asked yet is the same as loading, on both sides.
  const status = computed(() => (res.status.value === 'idle' && res.data.value == null ? 'pending' : res.status.value))
  return { ...res, status }
}
