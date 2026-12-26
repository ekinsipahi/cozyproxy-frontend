/**
 * What search engines may read about one kind of proxy: its name, one sentence, and the lowest
 * price of a gigabyte. Used by the five pages that sell one kind. Only the "from" price stands
 * here, as everywhere on the public pages.
 */
import { SITE } from './site'

export interface KindOffer { origin: string; path: string; name: string; description: string; from: number }

export const kindOffer = (o: KindOffer) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  'name': o.name,
  'description': o.description,
  'image': `${o.origin}/og.png`,
  'brand': { '@type': 'Brand', 'name': SITE.name },
  'offers': {
    '@type': 'AggregateOffer',
    'priceCurrency': 'USD',
    'lowPrice': o.from.toFixed(2),
    'availability': 'https://schema.org/InStock',
    'url': `${o.origin}${o.path}`,
  },
})
