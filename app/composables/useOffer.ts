/**
 * Ad landing pages: remember which sign-up offer a visitor arrived on and how
 * they got here (campaign tags, the ad platform's click id), so the sign-up —
 * minutes or days later, by email or through Google — can carry it to the API.
 * The backend grants the offer to a brand-new account and keeps the rest as
 * "where this account came from" (see accounts/attribution.py).
 *
 * Client-only, kept in localStorage for 30 days. The LAST ad visit wins: a new
 * visit that carries campaign tags or an offer replaces what was stored; a plain
 * visit never erases it. Storage can be blocked (private mode), so every access
 * is guarded and the site works the same without it.
 *
 * A click id measures advertising, and the note at the foot of the window asks about
 * Google Analytics only (useVisitCount.ts). So click ids are kept and sent only for
 * visits that need no question and were not opted out. The offer works either way.
 */
import { SITE } from '~/data/site'

const KEY = `${SITE.slug}-offer`
const TTL_MS = 30 * 24 * 60 * 60 * 1000

const TEXT_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const
const CLICK_KEYS = ['gclid', 'gbraid', 'wbraid', 'msclkid', 'twclid'] as const
const CLICK_ID = /^[A-Za-z0-9_.-]{6,200}$/
const OFFER_CODE = /^[a-z0-9][a-z0-9-]{0,39}$/

export type Attribution = Partial<Record<
  typeof TEXT_KEYS[number] | typeof CLICK_KEYS[number] | 'landing' | 'referrer', string
>>
interface Stored { offer: string; attribution: Attribution; at: number }

function one(value: unknown): string {
  const v = Array.isArray(value) ? value[0] : value
  return typeof v === 'string' ? v.trim() : ''
}

/** A well-formed offer code from a query value, or ''. */
export function cleanOfferCode(value: unknown): string {
  const v = one(value).toLowerCase()
  return OFFER_CODE.test(v) ? v : ''
}

/** Campaign tags + click ids found in a query string, each in its safe shape. */
export function attributionFromQuery(query: Record<string, unknown>): Attribution {
  const out: Attribution = {}
  for (const key of TEXT_KEYS) {
    const v = one(query[key]).slice(0, 100)
    if (v) out[key] = v
  }
  for (const key of CLICK_KEYS) {
    const v = one(query[key])
    if (CLICK_ID.test(v)) out[key] = v
  }
  return out
}

// utm_medium values that only our own ad links carry.
const PAID_MEDIUM = /^(paid|cpc|ppc|ads?|sponsored|paid[-_ ]?social)$/

/**
 * Which offer an ad visit belongs to when the link names none. A click id is
 * proof of an ad click: Google's mean Google Ads, X's means X Ads. A source tag
 * alone is not proof — ChatGPT stamps utm_source=chatgpt.com on every link in
 * its answers, so an ordinary referral would be handed the ad offer. A source
 * tag therefore counts only together with a paid medium (utm_medium=paid, cpc…),
 * which we put on our own ad links. Anything else is the page's own default.
 * One code per channel keeps each channel's customers apart.
 */
export function offerForVisit(attribution: Attribution, fallback: string): string {
  const source = (attribution.utm_source || '').toLowerCase()
  const paid = PAID_MEDIUM.test((attribution.utm_medium || '').toLowerCase())
  if (attribution.gclid || attribution.gbraid || attribution.wbraid) return 'google-250'
  if (attribution.twclid || (paid && /^(x|twitter|x\.com|t\.co)$/.test(source))) return 'x-250'
  if (paid && /chatgpt|openai/.test(source)) return 'chatgpt-250'
  return fallback
}

function read(): Stored | null {
  if (!import.meta.client) return null
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Stored
    if (!data || typeof data.at !== 'number' || Date.now() - data.at > TTL_MS) {
      window.localStorage.removeItem(KEY)
      return null
    }
    return { offer: cleanOfferCode(data.offer), attribution: data.attribution || {}, at: data.at }
  } catch {
    return null
  }
}

function write(data: Stored) {
  if (!import.meta.client) return
  try { window.localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage blocked: fine */ }
}

export function useOffer() {
  const { counted, asks } = useVisitCount()
  function withoutClickIds(from: Attribution): Attribution {
    if (counted.value && !asks.value) return from
    return Object.fromEntries(Object.entries(from).filter(([key]) => !(CLICK_KEYS as readonly string[]).includes(key)))
  }

  /**
   * Record this page view. `offer` is set only by an offer landing page; any
   * other page records just the campaign tags, and only when the URL has some.
   */
  function capture(query: Record<string, unknown>, opts: { offer?: string; landing?: string } = {}) {
    if (!import.meta.client) return
    const fromUrl = attributionFromQuery(query)
    const tagged = Object.keys(fromUrl).length > 0
    if (!opts.offer && !tagged) return
    const prev = read()
    const attribution: Attribution = tagged ? fromUrl : { ...(prev?.attribution || {}) }
    if (opts.landing && /^\/[A-Za-z0-9/_.-]{0,120}$/.test(opts.landing)) attribution.landing = opts.landing
    else if (!tagged && prev?.attribution?.landing) attribution.landing = prev.attribution.landing
    try {
      const host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : ''
      if (host && host !== window.location.hostname && /^[a-z0-9.-]{1,100}$/.test(host)) attribution.referrer = host
    } catch { /* unparsable referrer: skip */ }
    write({ offer: opts.offer || prev?.offer || '', attribution: withoutClickIds(attribution), at: Date.now() })
  }

  /** What a sign-up request should carry: `{ offer?, attribution? }`. */
  function payload(queryOffer?: unknown): { offer?: string; attribution?: Attribution } {
    const stored = read()
    const offer = stored?.offer || cleanOfferCode(queryOffer)
    const out: { offer?: string; attribution?: Attribution } = {}
    if (offer) out.offer = offer
    const attribution = withoutClickIds(stored?.attribution || {})
    if (Object.keys(attribution).length) out.attribution = attribution
    return out
  }

  /** The offer code this browser is holding, or ''. */
  function current(queryOffer?: unknown): string {
    return read()?.offer || cleanOfferCode(queryOffer)
  }

  /** Forget everything — call once the account exists. */
  function clear() {
    if (!import.meta.client) return
    try { window.localStorage.removeItem(KEY) } catch { /* nothing to clear */ }
  }

  return { capture, payload, current, clear }
}
