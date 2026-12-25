/**
 * Report confirmed top-ups to analytics (and, when configured, Google Ads) —
 * once each, from wherever the customer next opens the panel. (X Ads is told by
 * the backend instead — apps/accounts/x_ads.py — so it needs nothing here.)
 *
 * The backend keeps the list of top-ups not reported yet (/billing/conversions/),
 * so nothing depends on the customer coming back through the payment page: a
 * crypto payment confirmed ten minutes after they closed the tab is reported on
 * their next visit, and a top-up is never reported twice, whichever page or
 * device does it. Before this the `purchase` event fired only on the return from
 * the payment page, and only if the payment had already been credited by then.
 *
 * A top-up is marked reported only when the Google tag is really on the page.
 * With an ad blocker the tag never loads; marking then would lose the sale for
 * good, so it stays pending for a browser that can report it. A visit that is not
 * counted (useVisitCount.ts) reports nothing either.
 */
import { API } from '~/config/api'

interface Pending { id: string; value: string; currency: string; first: boolean }
interface ConversionList { offer: string; pending: Pending[] }

// One run at a time per tab; a call that arrives mid-run queues exactly one more,
// so a top-up credited while the first run was reading is still picked up.
let running: Promise<void> | null = null
let again = false

function tagLoaded(): boolean {
  const w = window as any
  // gtag.js defines these when it has actually loaded; our own stub
  // (window.gtag / dataLayer in plugins/gtag.client.ts) exists even when the
  // library was blocked, so it proves nothing.
  return !!(w.google_tag_manager || w.google_tag_data)
}

async function waitForTag(ms = 6000): Promise<boolean> {
  const until = Date.now() + ms
  while (Date.now() < until) {
    if (tagLoaded()) return true
    await new Promise(resolve => setTimeout(resolve, 250))
  }
  return tagLoaded()
}

export function useConversions() {
  const api = useApi()
  const { track } = useGtag()
  const config = useRuntimeConfig()
  const { counted, asks } = useVisitCount()

  async function once() {
    if (!counted.value) return
    const data = await api.get<ConversionList>(API.billing.conversions)
    const pending = (data?.pending || []).filter(c => c && c.id && Number(c.value) > 0)
    if (!pending.length) return
    if (!(await waitForTag())) return
    const adsPurchase = String(config.public.gadsPurchase || '')
    const sent: string[] = []
    for (const c of pending) {
      const value = Number(c.value)
      const currency = c.currency || 'USD'
      const common = { transaction_id: c.id, currency, value }
      track('purchase', { ...common, items: [{ item_name: 'wallet_topup' }], offer: data.offer || undefined })
      // A customer's first top-up ever: the "new paying customer" signal.
      if (c.first) track('first_topup', { ...common, offer: data.offer || undefined })
      // Optional native Google Ads conversion (NUXT_PUBLIC_GADS_PURCHASE =
      // "AW-XXXX/label"); the GA4 `purchase` above is what is imported by default.
      // Only for visits that did not have to be asked: the note is about Analytics alone.
      if (adsPurchase && !asks.value) track('conversion', { ...common, send_to: adsPurchase })
      sent.push(c.id)
    }
    if (!sent.length) return
    // Give the tag a moment to send before marking. If the page closes in
    // between, the top-up stays pending and is sent again next time — the
    // transaction id makes Google count it once.
    await new Promise(resolve => setTimeout(resolve, 1500))
    await api.post(API.billing.conversions, { ids: sent })
  }

  /** Report whatever is pending. Safe to call often; never throws. */
  function report(): Promise<void> {
    if (!import.meta.client) return Promise.resolve()
    if (running) { again = true; return running }
    running = (async () => {
      do {
        again = false
        try { await once() } catch { /* analytics must never break the panel */ }
      } while (again)
    })().finally(() => { running = null })
    return running
  }

  return { report }
}
