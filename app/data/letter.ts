/**
 * What stands on the envelope of the home page: six countries to try out and the three kinds of
 * address. The addresses are examples from the ranges reserved for documentation (RFC 5737), so
 * nobody's real address is ever printed there; the page says that they are examples.
 */
import type { PoolSlug } from './site'

const box = (x: number, y: number, w: number, h: number, fill: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const stripes = [0, 2, 4, 6, 8, 10, 12].map(i => box(0, +(i * 40 / 13).toFixed(2), 60, 3.08, '#B31942')).join('')
const stars = [0, 1, 2, 3].flatMap(y => [0, 1, 2, 3, 4].map(x => `<circle cx="${+(3.4 + x * 4.8).toFixed(1)}" cy="${+(3.2 + y * 5).toFixed(1)}" r="1.15" fill="#fff"/>`)).join('')

export interface LetterCountry {
  code: string
  name: string
  /** the name inside a sentence */
  the: string
  city: string
  /** last number of the example addresses */
  last: number
  /** the flag on the stamp, viewBox 0 0 60 40 */
  flag: string
}

export const LETTER_COUNTRIES: LetterCountry[] = [
  { code: 'DE', name: 'Germany', the: 'Germany', city: 'Berlin', last: 24, flag: box(0, 0, 60, 14, '#111') + box(0, 13.3, 60, 14, '#D00') + box(0, 26.6, 60, 14, '#FFCE00') },
  { code: 'US', name: 'United States', the: 'the United States', city: 'Chicago', last: 61, flag: box(0, 0, 60, 40, '#fff') + stripes + box(0, 0, 26, 21.54, '#0A3161') + stars },
  { code: 'GB', name: 'United Kingdom', the: 'the United Kingdom', city: 'Leeds', last: 108, flag: box(0, 0, 60, 40, '#012169') + '<path d="M0 0 60 40M60 0 0 40" stroke="#fff" stroke-width="8"/><path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#C8102E" stroke-width="7.5"/>' },
  { code: 'JP', name: 'Japan', the: 'Japan', city: 'Osaka', last: 143, flag: box(0, 0, 60, 40, '#fff') + '<circle cx="30" cy="20" r="12" fill="#BC002D"/>' },
  { code: 'BR', name: 'Brazil', the: 'Brazil', city: 'Recife', last: 187, flag: box(0, 0, 60, 40, '#009739') + '<path d="M30 4 55 20 30 36 5 20z" fill="#FEDD00"/><circle cx="30" cy="20" r="8.6" fill="#012169"/><path d="M22 18.5q9-2 16 4" stroke="#fff" stroke-width="1.8" fill="none"/>' },
  { code: 'IN', name: 'India', the: 'India', city: 'Pune', last: 219, flag: box(0, 0, 60, 14, '#FF9933') + box(0, 13.3, 60, 14, '#fff') + box(0, 26.6, 60, 14, '#138808') + '<circle cx="30" cy="20" r="5" fill="none" stroke="#000080" stroke-width="1.6"/><circle cx="30" cy="20" r="1.4" fill="#000080"/>' },
]

export interface LetterKind {
  slug: PoolSlug
  /** the button */
  name: string
  /** the line under the address */
  line: string
  net: string
  /** a city can be chosen (home and phone addresses) */
  city: boolean
}

export const LETTER_KINDS: LetterKind[] = [
  { slug: 'residential', name: 'Home internet', line: 'a home internet line', net: '198.51.100', city: true },
  { slug: 'mobile', name: 'Phone', line: 'a phone on a mobile network', net: '203.0.113', city: true },
  { slug: 'datacenter', name: 'Server', line: 'a server in a data center', net: '192.0.2', city: false },
]
