/**
 * Native-language pages (pSEO schema), to be rendered at /<market>/<slug>.
 * ProxyPal carries the languages none of the owner's other storefronts has
 * (seo-audits/new-sites/DIL-TAKVIMI-2.md, 2026-12-02): Bengali, Serbian
 * (Latin), Azerbaijani, Bulgarian, Uzbek (Latin) and Hungarian. The markets
 * are set; INTL_PAGES stays empty until each language's keyword research is
 * done. Copy is written natively for this site and never copied from another
 * of his sites. Bengali text falls back to the visitor's system font until a
 * Bengali face is added (the site's own faces cover Latin and Cyrillic).
 */
export interface IntlMarket {
  code: string          // URL segment, e.g. 'ru'
  name: string          // English name, e.g. 'Russian'
  nativeName: string    // e.g. 'Русский'
  dir: 'ltr' | 'rtl'
  hreflang: string      // e.g. 'ru'
  ui: { start: string; note: string; faqTitle: string }  // the few interface words on a native page
}
export interface IntlPage {
  market: string
  slug: string
  group: string         // pages that are translations of each other share a group
  title: string
  description: string
  h1: string
  lead: string
  sections: Array<{ h2: string; html: string }>
  faqs: Array<{ q: string; a: string }>
}

export const INTL_MARKETS: IntlMarket[] = [
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr', hreflang: 'bn', ui: { start: 'শুরু করুন', note: 'শুধু একটি ইমেইল আর ৫ ডলারের ক্রিপ্টো', faqTitle: 'প্রশ্ন ও উত্তর' } },
  { code: 'sr', name: 'Serbian', nativeName: 'Srpski', dir: 'ltr', hreflang: 'sr-Latn', ui: { start: 'Počnite odmah', note: 'Dovoljni su e-pošta i 5 dolara u kriptu', faqTitle: 'Pitanja i odgovori' } },
  { code: 'az', name: 'Azerbaijani', nativeName: 'Azərbaycanca', dir: 'ltr', hreflang: 'az', ui: { start: 'İndi başlayın', note: 'Bir e-poçt və 5 dollarlıq kripto kifayətdir', faqTitle: 'Suallar və cavablar' } },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', dir: 'ltr', hreflang: 'bg', ui: { start: 'Започнете сега', note: 'Нужни са само имейл и 5 долара в крипто', faqTitle: 'Въпроси и отговори' } },
  { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbekcha', dir: 'ltr', hreflang: 'uz', ui: { start: 'Hozir boshlang', note: 'Bitta e-pochta va 5 dollarlik kripto kifoya', faqTitle: 'Savol va javoblar' } },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', dir: 'ltr', hreflang: 'hu', ui: { start: 'Kezdje el most', note: 'Elég egy e-mail-cím és 5 dollárnyi kripto', faqTitle: 'Kérdések és válaszok' } },
]
export const INTL_PAGES: IntlPage[] = []

/** English page each group maps to (x-default); a group without one has no English twin. */
export const GROUP_EN: Record<string, string> = {}

export function findMarket(code: string): IntlMarket | undefined {
  return INTL_MARKETS.find(m => m.code === code)
}
export function findIntlPage(market: string, slug: string): IntlPage | undefined {
  return INTL_PAGES.find(p => p.market === market && p.slug === slug)
}
export function alternatesOf(group: string): IntlPage[] {
  return INTL_PAGES.filter(p => p.group === group)
}
