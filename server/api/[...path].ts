/**
 * The shop's API, at this site's own address. The browser only ever knows
 * /api/… here; this file hands the call on to the backend and the answer back.
 * Where the backend lives stands in BACKEND_API, which only this server reads:
 * it is in no page, no script and no header (tests/relay.test.mjs).
 *
 * The backend counts sign-ins, payments and mistakes per visitor. It would see
 * this server's address for everybody, so the visitor's own goes along
 * (X-Visitor-IP). It believes that only together with the key both sides hold
 * (RELAY_KEY); without the key nothing is sent.
 */
import { cleanAddress } from '../../app/data/address'
import { visitorOf } from '../utils/visitor'

const AREAS = ['auth', 'billing', 'payments', 'proxies', 'support', 'assistant', 'keys', 'reseller', 'v1']
const UP = ['accept', 'accept-language', 'authorization', 'content-type', 'idempotency-key', 'user-agent', 'x-api-key']
const DOWN = ['content-type', 'content-disposition', 'content-language', 'retry-after', 'www-authenticate', 'allow']
const MAX_BODY = 1_000_000 // the largest thing a customer sends is a support message

export default defineEventHandler(async (event) => {
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'no-store')
  const refuse = (status: number, detail: string) => {
    setResponseStatus(event, status)
    return { detail }
  }

  const config = useRuntimeConfig(event)
  const backend = new URL(cleanAddress(process.env.BACKEND_API || config.backendApi) || 'http://localhost:8000/api')
  // The address is read the way fetch will read it, so "/api/../admin" is already "/admin" here.
  const asked = new URL(event.path, 'http://here')
  const [, api, area, ...rest] = asked.pathname.split('/')
  // Payment companies report to the backend itself, never through a shop.
  if (api !== 'api' || !AREAS.includes(area || '') || rest.some(part => /webhook|ipn/i.test(part))) return refuse(404, 'Not found.')

  const headers: Record<string, string> = {}
  for (const name of UP) {
    const value = getHeader(event, name)
    if (value) headers[name] = String(value)
  }
  // Which shop is asking: the backend picks name, prices and the way back after a payment by it.
  headers.origin = cleanAddress(process.env.NUXT_PUBLIC_SITE_URL || config.public.siteUrl)
  const visitor = visitorOf(getRequestHeaders(event), config.onNetlify, event.node.req.socket?.remoteAddress)
  if (process.env.RELAY_KEY && visitor) {
    headers['x-relay-key'] = process.env.RELAY_KEY
    headers['x-visitor-ip'] = visitor
  }

  let body: Buffer | undefined
  if (!['GET', 'HEAD', 'OPTIONS'].includes(event.method)) {
    if (Number(getHeader(event, 'content-length') || 0) > MAX_BODY) return refuse(413, 'That is too much for one request.')
    body = await readRawBody(event, false)
    if (body && body.length > MAX_BODY) return refuse(413, 'That is too much for one request.')
  }

  let answer: Response, said: Buffer
  try {
    answer = await fetch(backend.origin + backend.pathname + asked.pathname.slice('/api'.length) + asked.search, {
      method: event.method, headers, body, redirect: 'manual', signal: AbortSignal.timeout(config.onNetlify ? 50_000 : 95_000), // before the host itself gives up,
    })
    said = Buffer.from(await answer.arrayBuffer())
  } catch (error) {
    // The reason goes to the server's log. It carries the backend's address, so the visitor does not get it.
    console.error('[api]', event.method, asked.pathname, (error as Error)?.name, (error as { cause?: Error })?.cause?.message || '')
    return refuse(502, 'The shop cannot be reached right now. Please try again in a minute.')
  }
  // The backend speaks JSON. An error page comes from whatever stands in front of it while it is away, and prints its address.
  if (answer.status >= 400 && !/json/i.test(answer.headers.get('content-type') || '')) {
    console.error('[api]', event.method, asked.pathname, answer.status, 'and a page instead of an answer')
    if (answer.status !== 404) return refuse(answer.status < 500 ? 502 : answer.status, 'The shop cannot be reached right now. Please try again in a minute.')
    setResponseStatus(event, 404)
    return { error: 'not_found' }
  }

  setResponseStatus(event, answer.status)
  for (const name of DOWN) {
    const value = answer.headers.get(name)
    if (value) setHeader(event, name, value)
  }
  const onward = answer.headers.get('location')
  if (onward) {
    const to = new URL(onward, backend)
    setHeader(event, 'Location', to.origin === backend.origin ? to.pathname.replace(backend.pathname, '/api') + to.search : onward)
  }
  return answer.status === 204 || answer.status === 304 ? null : said
})
