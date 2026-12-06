/**
 * Figures and number wording shared by the Hungarian pages. Prices and limits
 * come from data/site.ts and pool sizes from data/geo.ts, so a change there
 * reaches every page. Prices keep the site's own form ("$0.99"). Never "$1":
 * the figures come from the ladder's lowest step. Imports are relative so
 * server routes can read this file.
 */
import { COUNTRIES } from '../geo'
import { FACTS, LADDERS, usd, type PoolSlug } from '../site'

const floorOf = (p: PoolSlug) => LADDERS[p][LADDERS[p].length - 1]![1]
/** lowest price per GB of each pool: residential, mobile, datacenter */
export const R = usd(floorOf('residential'))
export const M = usd(floorOf('mobile'))
export const D = usd(floorOf('datacenter'))
/** smallest crypto top-up, smallest card top-up */
export const C = `$${FACTS.minCrypto}`
export const K = `$${FACTS.minCard}`
/** longest sticky session, in minutes */
export const S = FACTS.stickyMaxMinutes
/** extra credit on the first top-up */
export const B = `${FACTS.firstTopUpBonusPct}%`

const one = (x: number) => String(Math.floor(x * 10) / 10).replace('.', ',')
/** pool size of a country by ISO code: "több mint 3,4 millió" · "több mint 890 ezer"; '' when it is not published */
export function over(code: string): string {
  const n = COUNTRIES.find(c => c.code === code.toUpperCase())?.ips || 0
  if (!n) return ''
  if (n >= 1e6) return `több mint ${one(n / 1e6)} millió`
  if (n >= 1e5) return `több mint ${Math.floor(n / 1e4) * 10} ezer`
  return `több mint ${Math.floor(n / 1e3)} ezer`
}

/** A facts block: label and value per row. */
export function facts(rows: Array<[string, string]>): string {
  return `<ul>\n${rows.map(([k, v]) => `<li><strong>${k}</strong>: ${v}</li>`).join('\n')}\n</ul>`
}
