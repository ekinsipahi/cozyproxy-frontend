/**
 * Remember how a visitor arrived when the first page they open carries campaign tags
 * or an ad click id (?utm_source=…, ?gclid=…), whichever page that is. The sign-up
 * sends it along. What is kept, and for whom, is decided in composables/useOffer.ts.
 *
 * A visit that an ad platform's click id identifies also carries that channel's
 * sign-up offer. The backend decides: an offer that is closed is simply not granted.
 */
export default defineNuxtPlugin(() => {
  const route = useRoute()
  const { capture } = useOffer()
  const query = route.query as Record<string, unknown>
  const offer = cleanOfferCode(query.offer) || offerForVisit(attributionFromQuery(query), '')
  capture(query, { offer: offer || undefined, landing: route.path })
})
