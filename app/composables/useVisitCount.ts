/**
 * The visitor's answer to "may we count you?", in one place. plugins/gtag.client.ts
 * starts Google Analytics on a yes, components/CountNote.vue asks, and the footer and
 * the privacy page bring the note back. Who gets asked at all: data/visit-count.ts.
 */
import { answerToKeep, keptAnswer, mustAsk } from '~/data/visit-count'
import { SITE } from '~/data/site'

const STORE_KEY = `${SITE.slug}-count`

const visit = shallowReactive({
  asks: false,
  answer: undefined as boolean | undefined,
  /** The note is on the screen. */
  open: false,
  /** How often the visitor brought it back. */
  reopened: 0,
})
/** The Analytics id in use, for the listener below. */
let measuring = ''

if (import.meta.client) {
  let zone: string | undefined, raw: string | null = null
  try { zone = new Intl.DateTimeFormat().resolvedOptions().timeZone } catch { /* no zone: ask */ }
  try { raw = window.localStorage.getItem(STORE_KEY) } catch { /* no storage: ask */ }
  visit.asks = mustAsk(zone)
  visit.answer = keptAnswer(raw)
  // "Do not sell or share my data", set in the browser for every website, is a no.
  if (visit.answer === undefined && (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl) visit.answer = false
  visit.open = visit.asks && visit.answer === undefined
  // Two tabs, one answer. Nothing is reloaded here, so what is being typed in this tab stays.
  window.addEventListener('storage', (event) => {
    if (event.key !== STORE_KEY) return
    const yes = keptAnswer(event.newValue)
    if (yes === undefined) return
    switchAnalytics(yes)
    visit.answer = yes
    visit.open = false
  })
}

/** Analytics looks at this switch every time before it stores or sends anything. */
function switchAnalytics(on: boolean) {
  Object.assign(window, { [`ga-disable-${measuring}`]: !on })
  if (!on) removeCookies()
}

function removeCookies() {
  const parts = window.location.hostname.split('.')
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0] || ''
    if (!name.startsWith('_g')) continue
    document.cookie = `${name}=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT`
    for (let i = 0; i < parts.length - 1; i++) {
      document.cookie = `${name}=;path=/;domain=${parts.slice(i).join('.')};expires=Thu, 01 Jan 1970 00:00:00 GMT`
    }
  }
}

export function useVisitCount() {
  const gaId = String(useRuntimeConfig().public.gaId || '')
  if (import.meta.client) measuring = gaId
  const counted = computed(() => import.meta.client && (visit.answer ?? !visit.asks))

  function answer(yes: boolean) {
    const before = counted.value
    visit.answer = yes
    visit.open = false
    let kept = true
    try { window.localStorage.setItem(STORE_KEY, answerToKeep(yes)) } catch { kept = false }
    switchAnalytics(yes)
    // It was already running in this tab: load the page again without it.
    if (!yes && before && kept) window.location.reload()
  }

  return {
    counted,
    /** This visit is one of those that have to be asked first. */
    asks: computed(() => visit.asks),
    /** Without an Analytics id nobody is counted, so there is nothing to ask. */
    open: computed(() => !!gaId && visit.open),
    reopened: computed(() => visit.reopened),
    available: !!gaId,
    answer,
    reopen() { visit.open = true; visit.reopened++ },
  }
}
