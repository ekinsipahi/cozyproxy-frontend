/**
 * The company that operates the service. Only a browser with a session gets the
 * answer, and the name stands in no script, because the public pages do not name
 * the company (owner decision). Shown in the panels and on payment receipts.
 */
const OPERATOR = {
  name: 'Sterr Technologies OÜ',
  registry: 'Registry code 17591465',
  address: 'Tornimäe tn 5, 10145 Tallinn, Estonia',
}

export default defineEventHandler((event) => {
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'private, no-store')
  if (!getCookie(event, 'pal_access') && !getCookie(event, 'pal_refresh')) {
    throw createError({ statusCode: 404, statusMessage: 'Not Found' })
  }
  return OPERATOR
})
