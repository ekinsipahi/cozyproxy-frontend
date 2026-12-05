/**
 * Remember how a visitor arrived when the FIRST page they open carries campaign
 * tags or an ad click id (?utm_source=…, ?gclid=…) — whichever page that is.
 * The sign-up sends it along, so a paid visit that landed on the homepage or a
 * product page is still told apart later. See composables/useOffer.ts.
 *
 * A visit that an ad platform's click id identifies also carries that
 * channel's sign-up offer, on any page: an ad's sitelinks go to ordinary pages
 * (/pricing, /locations…), and someone who clicked "$0.99/GB on your first
 * $250" must get it wherever they landed. A visit with no click id gets no
 * offer here — only the /welcome pages hand out the generic one
 * (pages/welcome/[product].vue). The backend still decides: a closed offer is
 * simply not granted.
 */
export default defineNuxtPlugin(() => {
  const route = useRoute()
  const { capture } = useOffer()
  const query = route.query as Record<string, unknown>
  const offer = cleanOfferCode(query.offer) || offerForVisit(attributionFromQuery(query), '')
  capture(query, { offer: offer || undefined, landing: route.path })
})
