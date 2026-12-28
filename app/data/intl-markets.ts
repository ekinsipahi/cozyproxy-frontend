/**
 * The languages of CozyProxy's native pages and the few interface words a
 * native page needs around its copy: Hungarian, Uzbek (Latin), Bengali,
 * Bulgarian, Azerbaijani and Serbian (Latin). Which of them are on the site is
 * decided in launched-markets.ts, not here. Kept apart from the pages themselves (intl.ts and intl-pages/):
 * the footer and the page view import this file, so a visitor's browser never
 * downloads the text of every page in every language. Bengali text uses the
 * visitor's system font (the site's own faces cover Latin and Cyrillic).
 * Imports are relative so server routes can read this file.
 */
import type { PoolSlug } from './site'

export interface IntlUi {
  /** heading over the closing sign-up form */
  start: string
  /** the sign-up button */
  cta: string
  /** label of the email field */
  email: string
  /** one line under the form; {crypto} and {card} become the smallest top-ups */
  note: string
  /** heading over the questions */
  faqTitle: string
  /** "from {price} per GB"; {price} becomes e.g. $0.99 */
  priceFrom: string
  /** heading of the block that links the market's other pages */
  more: string
  /** the "your IP right now" box */
  ipTitle: string
  ipCountry: string
  ipNote: string
  ipWait: string
  ipFail: string
}
export interface IntlMarket {
  code: string          // URL segment, e.g. 'hu'
  /** slug of the page this language starts from (its buying page): the footer's language list links it */
  home: string
  name: string          // English name
  nativeName: string    // the language's own name for itself
  dir: 'ltr' | 'rtl'
  hreflang: string
  ui: IntlUi
}
export interface IntlSection { h2: string; html: string }
export interface IntlFaq { q: string; a: string }
export interface IntlPage {
  market: string
  slug: string
  /** pages of the same group in other markets are its language alternates; unique within a market */
  group: string
  /** short link text in the block of related pages (the h1 when absent) */
  nav?: string
  /** whose "from" price the page shows: the group when it is a pool, else datacenter (the lowest) */
  pool?: PoolSlug
  /** the searches this page is written for, main keyword first. Not rendered: the checkers read it */
  keywords?: string[]
  /** a live box under the lead */
  tool?: 'my-ip'
  title: string
  description: string
  h1: string
  lead: string
  sections: IntlSection[]
  faqs: IntlFaq[]
}

export const INTL_MARKETS: IntlMarket[] = [
  {
    code: 'hu', home: 'proxy-vasarlas', name: 'Hungarian', nativeName: 'Magyar', dir: 'ltr', hreflang: 'hu',
    ui: {
      start: 'Kezdje el most',
      cta: 'Kezdés',
      email: 'Az Ön e-mail-címe',
      note: 'Csak egy e-mail-cím kell. Kriptóval már {crypto}, kártyával {card} összegtől.',
      faqTitle: 'Kérdések és válaszok',
      priceFrom: 'Már {price}/GB ártól',
      more: 'További magyar oldalak',
      ipTitle: 'Az Ön jelenlegi IP-címe',
      ipCountry: 'Ország',
      ipNote: 'Ezt a címet látják most a weboldalak. Ha proxyn keresztül nyitja meg ezt az oldalt, itt a proxy kimenő IP-címe jelenik meg.',
      ipWait: 'Ellenőrzés…',
      ipFail: 'Az IP-címet nem sikerült kiolvasni. Töltse újra az oldalt.',
    },
  },
  {
    code: 'uz', home: 'proksi-sotib-olish', name: 'Uzbek', nativeName: 'Oʻzbekcha', dir: 'ltr', hreflang: 'uz',
    ui: {
      start: 'Hozir boshlang',
      cta: 'Boshlash',
      email: 'E-pochta manzilingiz',
      note: 'Faqat e-pochta kerak. Kripto bilan {crypto} dan, karta bilan {card} dan.',
      faqTitle: 'Savol va javoblar',
      priceFrom: '1 GB {price} dan',
      more: 'Oʻzbek tilidagi boshqa sahifalar',
      ipTitle: 'Hozirgi IP manzilingiz',
      ipCountry: 'Davlat',
      ipNote: 'Saytlar hozir shu manzilni koʻrmoqda. Bu sahifani proksi orqali ochsangiz, bu yerda proksining chiqish IP manzili koʻrinadi.',
      ipWait: 'Tekshirilmoqda…',
      ipFail: 'IP manzilni oʻqib boʻlmadi. Sahifani qayta yuklang.',
    },
  },
  {
    code: 'bn', home: 'proxy-kinun', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr', hreflang: 'bn',
    ui: {
      start: 'এখনই শুরু করুন',
      cta: 'শুরু করুন',
      email: 'আপনার ইমেইল ঠিকানা',
      note: 'শুধু একটি ইমেইল লাগে। ক্রিপ্টোতে {crypto} থেকে, কার্ডে {card} থেকে।',
      faqTitle: 'প্রশ্ন ও উত্তর',
      priceFrom: 'প্রতি GB {price} থেকে',
      more: 'বাংলায় আরও পাতা',
      ipTitle: 'আপনার এখনকার আইপি অ্যাড্রেস',
      ipCountry: 'দেশ',
      ipNote: 'ওয়েবসাইটগুলো এখন এই ঠিকানাটিই দেখছে। প্রক্সি চালু করে এই পাতাটি খুললে এখানে প্রক্সির আইপি দেখাবে।',
      ipWait: 'দেখা হচ্ছে…',
      ipFail: 'আইপি অ্যাড্রেস পড়া যায়নি। পাতাটি আবার লোড করুন।',
    },
  },
  {
    code: 'bg', home: 'kupi-proksi', name: 'Bulgarian', nativeName: 'Български', dir: 'ltr', hreflang: 'bg',
    ui: {
      start: 'Започнете сега',
      cta: 'Започнете',
      email: 'Вашият имейл',
      note: 'Нужен е само имейл. С крипто от {crypto}, с карта от {card}.',
      faqTitle: 'Въпроси и отговори',
      priceFrom: 'От {price} на GB',
      more: 'Други страници на български',
      ipTitle: 'Вашият IP адрес в момента',
      ipCountry: 'Държава',
      ipNote: 'Това е адресът, който сайтовете виждат сега. Ако отворите страницата през прокси, тук ще се покаже изходният IP адрес на проксито.',
      ipWait: 'Проверяваме…',
      ipFail: 'IP адресът не можа да бъде прочетен. Презаредете страницата.',
    },
  },
  {
    code: 'az', home: 'proksi-almaq', name: 'Azerbaijani', nativeName: 'Azərbaycanca', dir: 'ltr', hreflang: 'az',
    ui: {
      start: 'İndi başlayın',
      cta: 'Başlayın',
      email: 'E-poçt ünvanınız',
      note: 'Yalnız e-poçt kifayətdir. Kripto ilə {crypto}, kartla {card} məbləğindən.',
      faqTitle: 'Suallar və cavablar',
      priceFrom: '1 GB üçün {price} qiymətindən',
      more: 'Azərbaycan dilində digər səhifələr',
      ipTitle: 'Hazırkı IP ünvanınız',
      ipCountry: 'Ölkə',
      ipNote: 'Saytlar hazırda bu ünvanı görür. Bu səhifəni proksi ilə açsanız, burada proksinin çıxış IP ünvanı görünəcək.',
      ipWait: 'Yoxlanılır…',
      ipFail: 'IP ünvanı oxunmadı. Səhifəni yeniləyin.',
    },
  },
  {
    code: 'sr', home: 'kupi-proxy', name: 'Serbian', nativeName: 'Srpski', dir: 'ltr', hreflang: 'sr-Latn',
    ui: {
      start: 'Počnite odmah',
      cta: 'Počnite',
      email: 'Vaša e-pošta',
      note: 'Dovoljna je e-pošta. Kriptom od {crypto}, karticom od {card}.',
      faqTitle: 'Pitanja i odgovori',
      priceFrom: 'Od {price} po GB',
      more: 'Ostale stranice na srpskom',
      ipTitle: 'Vaša trenutna IP adresa',
      ipCountry: 'Država',
      ipNote: 'Ovo je adresa koju sajtovi sada vide. Ako ovu stranicu otvorite preko proxyja, ovde će pisati izlazna IP adresa proxyja.',
      ipWait: 'Proveravamo…',
      ipFail: 'IP adresa nije pročitana. Učitajte stranicu ponovo.',
    },
  },
]

/** English page each group maps to (x-default); a group without one has no English twin. */
export const GROUP_EN: Record<string, string> = {
  'home': '/',
  'setup': '/proxy-settings',
  'change-ip': '/change-ip-address',
}

export function findMarket(code: string): IntlMarket | undefined {
  return INTL_MARKETS.find(m => m.code === code)
}
