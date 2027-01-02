import { defineStore } from 'pinia'
import { API } from '~/config/api'

interface User {
  id: string
  email: string
  display_name: string
  locale: string
  email_verified: boolean
}

export const useAuthStore = defineStore('auth', () => {
  // Cookies persist auth across reloads/SSR...
  // The access cookie is short-lived by design; useApi silently swaps it for a
  // fresh one via the refresh cookie, so the refresh cookie's life IS the session
  // length (30 days — matches SIMPLE_JWT.REFRESH_TOKEN_LIFETIME on the backend).
  const accessCookie = useCookie<string | null>('pal_access', { maxAge: 60 * 60 })
  const refreshCookie = useCookie<string | null>('pal_refresh', { maxAge: 60 * 60 * 24 * 30 })
  // ...but useState is the *synchronous* source of truth (cookie writes are
  // async, which otherwise makes the token unavailable right after login).
  const token = useState<string | null>('pal_token', () => accessCookie.value ?? null)
  const user = useState<User | null>('auth_user', () => null)

  // Holding a refresh token still counts as signed in: the access token expires
  // every hour and useApi silently renews it. Judging this on the access token
  // alone made the route middleware bounce people to /login an hour after login,
  // before a single request (and therefore any refresh) could happen. If the
  // refresh token turns out to be dead, fetchMe() clears it and this flips false.
  const isAuthenticated = computed(() => !!token.value || !!user.value || !!refreshCookie.value)
  // True while the person is signing out on purpose (a "Log out" button). The
  // panel layouts' session guard (useSessionGuard) then leaves the navigation
  // to that button, and only steps in when a session ends by itself.
  const leaving = useState<boolean>('auth_leaving', () => false)
  // Which session this is: an answer to a question of the one before is dropped (see composables/useApi.ts).
  const session = useState<number>('auth_session', () => 0)

  /** The key this tab is signed in with. */
  let mine = refreshCookie.value

  function setTokens(access: string | null, refresh: string | null) {
    mine = refresh
    forgetCustomer() // another session begins, or this one ends (composables/useCachedData.ts)
    session.value++
    if (access) leaving.value = false
    token.value = access
    accessCookie.value = access
    refreshCookie.value = refresh
  }

  async function login(email: string, password: string, turnstileToken?: string) {
    const api = useApi()
    const data = await api.post<any>(API.auth.login, { email, password, turnstile_token: turnstileToken })
    setTokens(data.access ?? data.access_token ?? null, data.refresh ?? data.refresh_token ?? null)
    fetchMe() // not waited for: whoever is signed in does not stand at the form until the name is in
  }

  // `offer` / `attribution`: set when the visitor arrived through an ad landing
  // page (see composables/useOffer.ts). The API grants the offer to a brand-new
  // account only, and answers with the code it granted (`offer`, '' if none).
  async function register(payload: { email: string; password: string; display_name?: string; locale?: string; marketing_opt_in?: boolean; ref?: string; turnstile_token?: string; offer?: string; attribution?: Record<string, string> }) {
    const api = useApi()
    const data = await api.post<any>(API.auth.register, payload)
    setTokens(data.access ?? data.access_token ?? null, data.refresh ?? data.refresh_token ?? null)
    if (data.user) user.value = data.user
    return data
  }

  async function googleLogin(accessToken: string, extra: { offer?: string; attribution?: Record<string, string> } = {}) {
    const api = useApi()
    const data = await api.post<any>(API.auth.google, { access_token: accessToken, ...extra })
    setTokens(data.access ?? data.access_token ?? null, data.refresh ?? data.refresh_token ?? null)
    if (data.user) user.value = data.user
    fetchMe() // Google's answer holds the e-mail only: name and number come from here
    return data
  }

  async function requestPasswordReset(email: string, turnstileToken?: string) {
    const api = useApi()
    return api.post<{ detail: string }>(API.auth.passwordReset, { email, turnstile_token: turnstileToken })
  }

  async function confirmPasswordReset(uid: string, token: string, newPassword: string) {
    const api = useApi()
    return api.post<{ detail: string }>(API.auth.passwordResetConfirm, {
      uid, token, new_password: newPassword,
    })
  }

  async function fetchMe() {
    // A missing access token isn't a logged-out session: it expires hourly while
    // the refresh token lives for 30 days. Still make the call when we hold a
    // refresh token — useApi turns the 401 into a refresh + replay. Bailing out
    // here on `!token` is what made a reload look like a sign-out.
    if (!token.value && !refreshCookie.value) return
    const api = useApi()
    const mine = session.value
    try {
      const me = await api.get<User>(API.auth.me, { retry: 1, retryDelay: 1500 }) // asked once a visit: one more try
      if (session.value === mine) user.value = me
    } catch (e: any) {
      // Only a real auth failure ends the session. useApi has already tried the
      // refresh by this point, so a 401/403 here means the refresh token is dead.
      // A network blip or a 5xx must never sign someone out.
      const status = e?.response?.status ?? e?.statusCode
      if ((status === 401 || status === 403) && session.value === mine) logout({ ended: true })
    }
  }

  // `ended`: the session ended by itself (dead or revoked token), as opposed to
  // the person pressing a "Log out" button.
  function logout(opts: { ended?: boolean } = {}) {
    leaving.value = opts?.ended !== true
    setTokens(null, null)
    user.value = null
  }

  // Signed out in another tab: the cookies are gone for this one too, so what it still holds in memory goes as well.
  // The browser's own list has the last word. Without cookieStore (Safari before 18.4, Firefox before 140) Nuxt also
  // reports the cookie as empty for a moment while somebody signs in, and that must not throw them out again.
  if (import.meta.client) {
    watch(refreshCookie, (key) => {
      // Another key than ours: while this tab slept, somebody else signed in in the next one. Start over as them.
      if (key && mine && key !== mine) return location.reload()
      if (key) mine = key
      else if (isAuthenticated.value && !document.cookie.includes('pal_refresh=')) logout({ ended: true })
    })
    // A tab that slept can have missed the news: it looks for itself when somebody opens it again.
    document.addEventListener('visibilitychange', () => {
      const key = document.cookie.split('; ').find(c => c.startsWith('pal_refresh='))?.split('=')[1]
      if (document.visibilityState === 'visible' && key && mine && decodeURIComponent(key) !== mine) location.reload()
    })
  }

  return {
    user, isAuthenticated, login, register, googleLogin,
    requestPasswordReset, confirmPasswordReset, fetchMe, logout,
  }
})
