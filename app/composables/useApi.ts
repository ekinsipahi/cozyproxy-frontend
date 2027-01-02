import type { NitroFetchOptions } from 'nitropack'
import { API, API_BASE } from '~/config/api'

// One in-flight refresh shared by every 401 that lands at once, so a burst of
// parallel calls doesn't fire N refreshes. Client-only: on the server this module
// state would be shared across concurrent users' SSR requests.
let refreshing: Promise<string | null> | null = null

/**
 * Thin wrapper around $fetch that targets the Django API and attaches the
 * JWT access token from the cookie. Use for all backend calls.
 *
 * On a 401 it trades the refresh token for a new access token and replays the
 * call once. Without that the session dies at the access token's TTL (an hour)
 * even though the refresh token is still good for weeks — which is what used to
 * kick people out mid-session.
 */
export function useApi() {
  const auth = useAuthStore()
  // useState is updated synchronously on login; cookie is the reload fallback.
  const token = useState<string | null>('pal_token')
  const accessCookie = useCookie<string | null>('pal_access', { maxAge: 60 * 60 })
  const refreshCookie = useCookie<string | null>('pal_refresh', { maxAge: 60 * 60 * 24 * 30 })
  // Counts up with every sign-in and sign-out (stores/auth.ts). What was asked in one session has no say in the next:
  // a late answer would sign somebody in again who has just left, or give the next customer the key of the last one.
  const session = useState<number>('auth_session', () => 0)

  async function refreshAccess(): Promise<string | null> {
    if (!refreshCookie.value) return null
    const mine = session.value
    try {
      const data = await $fetch<{ access?: string }>(API.auth.refresh, {
        baseURL: API_BASE,
        method: 'POST',
        body: { refresh: refreshCookie.value },
      })
      if (session.value !== mine) return null
      const access = data?.access ?? null
      if (access) {
        token.value = access
        accessCookie.value = access
      }
      return access
    } catch (e: any) {
      if (session.value !== mine) return null
      // Only an answer that says "this key is no longer good" ends the session. A server that does not answer, or answers
      // with an error of its own, is a reason to try again later: the caller gets that error and nobody is signed out.
      if (![400, 401, 403].includes(e?.response?.status ?? e?.statusCode)) throw e
      // The refresh token itself is expired or invalid: genuinely signed out. The store does it: the cookies here belong
      // to the page that asked. Once that page is gone they write nothing any more, and nobody was led to the sign-in.
      auth.logout({ ended: true })
      return null
    }
  }

  function getRefreshed(): Promise<string | null> {
    if (!import.meta.client) return refreshAccess()
    if (!refreshing) refreshing = refreshAccess().finally(() => { refreshing = null })
    return refreshing
  }

  async function request<T>(
    path: string,
    opts: NitroFetchOptions<string> = {},
    retried = false,
  ): Promise<T> {
    const headers: Record<string, string> = { ...(opts.headers as any) }
    const mine = session.value
    const bearer = token.value ?? accessCookie.value
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`
    }
    try {
      return await $fetch<T>(path, {
        baseURL: API_BASE,
        retry: 0, // $fetch would ask a server that is out of breath a second time at once; useCachedData waits in between
        ...opts,
        headers,
      })
    } catch (e: any) {
      const status = e?.response?.status ?? e?.statusCode
      const refused = status === 401 && !retried && path !== API.auth.refresh && session.value === mine
      // Refused, and nothing to renew the key with: the session is over (the cookies were cleared, or never kept).
      if (refused && bearer && !refreshCookie.value) auth.logout({ ended: true })
      if (!refused || !refreshCookie.value) throw e
      const access = await getRefreshed()
      if (!access) throw e
      return request<T>(path, opts, true)
    }
  }

  return {
    get: <T>(path: string, opts: NitroFetchOptions<string> = {}) =>
      request<T>(path, { ...opts, method: 'GET' }),
    post: <T>(path: string, body?: any, opts: NitroFetchOptions<string> = {}) =>
      request<T>(path, { ...opts, method: 'POST', body }),
    patch: <T>(path: string, body?: any, opts: NitroFetchOptions<string> = {}) =>
      request<T>(path, { ...opts, method: 'PATCH', body }),
    del: <T>(path: string, opts: NitroFetchOptions<string> = {}) =>
      request<T>(path, { ...opts, method: 'DELETE' }),
  }
}
