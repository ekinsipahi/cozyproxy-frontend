/**
 * The price list for the pages the server writes.
 *
 * The server asks for it at most once in ten minutes and keeps the answer; pages written at the same time share one
 * question. A page waits a second and a half for it and no longer, and after a failure nothing is asked for a minute.
 * Without an answer the ladders in data/site.ts stand in, which say the same.
 *
 * It is asked without the visitor's sign-in: the answer is kept for everybody, so it has to be the public list.
 */
const WAIT = 1500
const FRESH = 10 * 60_000
const PAUSE = 60_000

let kept: unknown[] = []
let until = 0
let asking: Promise<void> | undefined

export async function keptPriceList<T>(ask: () => Promise<unknown>): Promise<T[]> {
  if (Date.now() >= until) {
    asking ||= ask()
      .then((list) => {
        // an address that answers with something else, a parking page for one, counts as no answer
        if (!Array.isArray(list) || !list.length) throw new Error('no price list')
        kept = list
        until = Date.now() + FRESH
      })
      .catch(() => { until = Date.now() + PAUSE })
      .finally(() => { asking = undefined })
    // The call runs inside this server and cannot be stopped half way: the page goes on without it, and an answer
    // that comes late is there for the next one.
    const late = await Promise.race([asking.then(() => false), new Promise<boolean>(done => setTimeout(done, WAIT, true))])
    if (late && Date.now() >= until) until = Date.now() + PAUSE
  }
  return kept as T[]
}
