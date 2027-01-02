/**
 * What the API says about the signed-in customer, kept while they move around the panel.
 *
 *  - A page that was open before paints at once with what is known, and asks again behind it.
 *  - A refresh really asks. Nuxt puts every refresh to `getCachedData` first, so a function that answers from memory each
 *    time means that nothing is ever asked again: a new ticket or a new line then stands in no list until a reload.
 *  - Asked again: when a page opens, when the tab is looked at again, when the connection is back, and every `poll` ms
 *    where a number has to move by itself. Never for a hidden tab, and not for an answer younger than `keep` ms.
 *  - No answer is not an empty answer. What is known stays on the screen. With nothing known yet it is asked again a few
 *    times, and after that the layout says that a part is missing (layouts/dashboard.vue). `status` says "pending" until there is
 *    an answer. So a handler lets its error through: a `.catch(() => [])` in it tells a customer that they have nothing.
 *  - The next person who signs in in this tab starts with nothing (`forgetCustomer`, called by the auth store).
 *
 * The server asks none of this, it does not know the customer. A page arrives with `status` "pending".
 */
const RETRY_MS = [1500, 3000, 6000, 12000]
// Both are filled in the browser only: when each key was asked last, and the keys that hold something of this customer.
const askedAt = new Map<string, number>()
const keys = new Set<string>()

/** "There is no such line", said by the shop itself (`detail`) and not by whatever stands in front of it. */
const noSuch = (e: any) => [404, 410].includes(e?.statusCode) && 'detail' in Object(e.data)

export function useCachedData<T>(
  key: string,
  handler: () => Promise<T>,
  opts: { watch?: any[]; poll?: number; keep?: number } = {},
) {
  const nuxtApp = useNuxtApp()
  const missing = useState<string[]>('panel_missing', () => [])
  // Nobody shows this key at the moment. The page that did may have left a question behind. Nuxt writes its answer where
  // nobody looks any more, and a page opened again before it is in would wait for it for ever: it does not count.
  const first = !nuxtApp._asyncData[key]?._init
  if (import.meta.client && first && nuxtApp._asyncDataPromises[key]) {
    delete nuxtApp._asyncDataPromises[key]
    askedAt.delete(key)
  }
  const res = useAsyncData<T>(key, async () => {
    askedAt.set(key, Date.now())
    try {
      return await handler()
    } catch (e) {
      askedAt.delete(key) // it was no answer: the next occasion asks again, however soon it comes
      // What stands on the screen stays, and not the answer before it: a key just revoked, or a new name, would go back.
      const last = noSuch(e) ? undefined : nuxtApp._asyncData[key]?.data.value
      if (last !== undefined && last !== null) return last as T
      if (noSuch(e)) nuxtApp.payload.data[key] = undefined
      throw e
    }
  }, {
    lazy: true,
    server: false,
    // One that is on its way already is enough, also for the layout and a page that want the same. refreshNuxtData goes by
    // the word of the first one: after saving something, an answer from before does not count.
    dedupe: first ? 'cancel' : 'defer',
    getCachedData: (k, app, ctx) => (ctx?.cause === 'initial' ? app.payload.data[k] ?? app.static.data[k] : undefined),
  })

  /** For a page that has just changed something: an answer that was on its way before does not count. */
  const refresh = () => res.refresh({ dedupe: 'cancel' })
  /** It failed with nothing on hand: the next try is on its way, or the last one is over and the layout says so. */
  const again = ref(false)

  if (import.meta.client) {
    keys.add(key)
    const old = (ms: number) => Date.now() - (askedAt.get(key) ?? 0) >= ms
    const ask = () => res.refresh({ dedupe: 'defer' })
    const look = () => { if (document.visibilityState === 'visible' && old(opts.keep ?? 15_000)) ask() }
    const mark = (gone: boolean) => {
      if (missing.value.includes(key) !== gone) missing.value = gone ? [...missing.value, key] : missing.value.filter(k => k !== key)
    }
    let tries = 0
    let next: ReturnType<typeof setTimeout> | undefined
    let slow: ReturnType<typeof setTimeout> | undefined
    let timer: ReturnType<typeof setInterval> | undefined

    // 'sync': between a failed answer and the next try the page must not say "nothing here", not even for one frame.
    watch(res.status, (s) => {
      // "There is no such line" is an answer, and the page says it itself.
      const answer = s === 'success' || (s === 'error' && [400, 403, 404, 410].includes(res.error.value?.statusCode ?? 0))
      // however it came: a next try that is still waiting has nothing left to ask
      if (answer) { again.value = false; clearTimeout(next); mark(false) }
      // No time is noted: it was no answer, only what was known (see above). After something was saved that is the old
      // state, so it is asked again soon.
      if (s === 'success' && !askedAt.has(key)) {
        if (tries < RETRY_MS.length) next = setTimeout(() => { if (old(1000)) ask() }, RETRY_MS[tries++])
        return
      }
      if (answer) tries = 0
      if (answer || s !== 'error') return
      if (tries >= RETRY_MS.length) { again.value = true; return mark(true) }
      if (again.value) return
      again.value = true
      next = setTimeout(() => { if (old(1000)) ask(); again.value = false }, RETRY_MS[tries++])
    }, { immediate: true, flush: 'sync' })

    if (opts.watch) watch(opts.watch, () => { refresh() })
    onMounted(() => {
      if (res.data.value !== undefined && res.data.value !== null && old(opts.keep ?? 2000)) ask()
      window.addEventListener('focus', look)
      document.addEventListener('visibilitychange', look)
      window.addEventListener('online', look)
      // Neither an answer nor an error: the server may take a minute and a half to give up, the layout says it before.
      slow = setTimeout(() => { if (status.value === 'pending' && res.data.value == null) mark(true) }, 20_000)
      const poll = opts.poll ?? 0
      if (poll) timer = setInterval(() => { if (document.visibilityState === 'visible' && old(poll * 0.8)) ask() }, poll)
    })
    onBeforeUnmount(() => {
      window.removeEventListener('focus', look)
      document.removeEventListener('visibilitychange', look)
      window.removeEventListener('online', look)
      clearInterval(timer)
      clearTimeout(next)
      clearTimeout(slow)
      mark(false)
    })
  }

  // "Not asked yet" and "no answer yet" are the same thing to a reader. The server only knows the first, the browser
  // starts with the second. Told apart, a page arrives with "nothing here" on it and turns into a spinner a moment later.
  const status = computed(() => (res.status.value === 'idle' || again.value ? 'pending' : res.status.value))
  return { ...res, status, refresh }
}

/** The session in this tab ends, or another one begins: nothing of the last customer stays in memory. */
export function forgetCustomer() {
  askedAt.clear()
  clearNuxtData([...keys])
  useState<string[]>('panel_missing', () => []).value = []
  useState('start-email', () => '').value = '' // typed on a public page before signing up (pages/register.vue)
  forgetReseller()
}
