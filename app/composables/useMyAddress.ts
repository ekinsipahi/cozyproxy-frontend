/**
 * The visitor's own address, the way websites see it, for everything on a page that shows it.
 * Only the browser asks (/api/whoami): the page itself is one cached copy for everybody. It
 * asks once for the whole page, again when the tab comes back to the front, because that is
 * what people do after changing a setting, and whenever somebody presses "check again".
 * Nothing is kept: the earlier address stays in the memory of this tab to be shown beside the
 * new one, and is gone with the tab.
 */
export interface MyAddress {
  ip: string
  version: 0 | 4 | 6
  /** two letters, '' when unknown */
  country: string
  region: string
  city: string
  /** time zone of the address, not of the device */
  zone: string
}

const state = ref<'wait' | 'ok' | 'fail'>('wait')
const now = shallowRef<MyAddress | null>(null)
/** The address of this visit before it changed. */
const before = shallowRef<MyAddress | null>(null)
const asking = ref(false)
let asked = 0
let listening = false

async function ask() {
  if (asking.value) return
  asking.value = true
  asked = Date.now()
  try {
    const got = await $fetch<MyAddress>('/api/whoami', { cache: 'no-store', timeout: 8000 })
    if (!got?.ip) throw new Error('no address')
    if (now.value && now.value.ip !== got.ip) before.value = now.value
    now.value = got
    state.value = 'ok'
  } catch {
    // `now` stays: if the next answer is a new address, the earlier one can stand beside it.
    state.value = 'fail'
  } finally {
    asking.value = false
  }
}

function countryName(code?: string): string {
  if (!code) return ''
  try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) || code } catch { return code }
}

/** "Lyon, France", "France", or '' when the address gives nothing away. */
function placeOf(address: MyAddress | null): string {
  if (!address) return ''
  return [address.city || address.region, countryName(address.country)].filter(Boolean).join(', ')
}

export function useMyAddress() {
  onMounted(() => {
    if (state.value !== 'ok') ask()
    if (listening) return
    listening = true
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && Date.now() - asked > 4000) ask()
    })
  })
  return {
    state,
    asking,
    now,
    before,
    place: computed(() => placeOf(now.value)),
    placeBefore: computed(() => placeOf(before.value)),
    ask,
  }
}
