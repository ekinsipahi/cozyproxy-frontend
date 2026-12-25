/**
 * Which of the native-language folders are on the site: none at launch, the shop opens in
 * English only (owner's decision, December 2026). The folders are written and stay in
 * app/data/intl-pages: hu, uz, bn, bg, az, sr.
 *
 * To switch one on, add its code here, for example ['hu'], and build. Everything else reads
 * this list: the pages are served and cached, stand in the sitemap, are named in hreflang on
 * both sides and are offered in the footer. Before that, read the folder's texts once more:
 * they are from 6 December 2026 and have not been checked against later product facts.
 * tests/pages.test.mjs checks both states.
 */
export const LAUNCHED_MARKETS: string[] = []
