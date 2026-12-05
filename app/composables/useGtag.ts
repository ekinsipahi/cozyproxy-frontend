/**
 * Fire Google Analytics 4 events from anywhere. No-op on the server or before
 * gtag has loaded. Use the standard GA4 event names where possible so the
 * built-in funnel/monetization reports light up automatically.
 *
 *   const { track } = useGtag()
 *   track('purchase', { transaction_id, currency: 'USD', value })
 */
export function useGtag() {
  function track(event: string, params: Record<string, any> = {}) {
    if (import.meta.client && typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', event, params)
    }
  }
  return { track }
}
