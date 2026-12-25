/**
 * Does Google Analytics count this visit, and do we have to ask first?
 *
 * In Europe (the EU and its neighbours, the UK) the law wants a yes before anything
 * is stored or sent, so nobody there is counted until the note at the foot of the
 * window is answered. Every page is one cached copy for the whole world, so the server
 * cannot tell who is where: the browser's own time zone does. No time zone means we ask.
 * Everywhere else a visit counts until the visitor says no.
 * Tested in tests/visit-count.test.mjs, used by composables/useVisitCount.ts.
 */

/** Months an answer is kept before we ask again. */
const KEEP_MONTHS = 6

/** European places whose time zone carries the name of another continent or an ocean. */
const EUROPE_ELSEWHERE = /^(Atlantic\/(Reykjavik|Faroe|Faeroe|Jan_Mayen|Azores|Madeira|Canary)|Africa\/Ceuta|Asia\/(Nicosia|Famagusta)|Indian\/(Reunion|Mayotte)|America\/(Martinique|Guadeloupe|Cayenne|Marigot))$/
const OUTSIDE = /^(Africa|America|Antarctica|Asia|Atlantic|Australia|Indian|Pacific)\/./

export const mustAsk = (zone?: string | null) => !zone || !OUTSIDE.test(zone) || EUROPE_ELSEWHERE.test(zone)

/** true = count me, false = leave me out, undefined = not answered (or too long ago). */
export function keptAnswer(raw: string | null, now = new Date()): boolean | undefined {
  try {
    const { count, on } = JSON.parse(raw || '{}') as { count?: unknown; on?: unknown }
    if (typeof count !== 'boolean' || typeof on !== 'string') return undefined
    const until = new Date(on)
    until.setMonth(until.getMonth() + KEEP_MONTHS)
    return until > now ? count : undefined       // a date nobody can read is never later than now
  } catch {
    return undefined
  }
}

export const answerToKeep = (count: boolean, now = new Date()) => JSON.stringify({ count, on: now.toISOString() })
