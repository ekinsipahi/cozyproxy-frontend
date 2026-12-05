import type { NitroFetchOptions } from 'nitropack'
import { API } from '~/config/api'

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
  const config = useRuntimeConfig()
  // useState is updated synchronously on login; cookie is the reload fallback.
  const token = useState<string | null>('ps_token')
  const accessCookie = useCookie<string | null>('ps_access', { maxAge: 60 * 60 })
  const refreshCookie = useCookie<string | null>('ps_refresh', { maxAge: 60 * 60 * 24 * 30 })
  // Shared with the auth store: clearing it on a dead refresh token is what
  // flips isAuthenticated to false (it also counts a cached user as signed in).
  const user = useState<any>('auth_user')

  async function refreshAccess(): Promise<string | null> {
    if (!refreshCookie.value) return null
    try {
      const data = await $fetch<{ access?: string }>(API.auth.refresh, {
        baseURL: config.public.apiBase,
        method: 'POST',
        body: { refresh: refreshCookie.value },
      })
      const access = data?.access ?? null
      if (access) {
        token.value = access
        accessCookie.value = access
      }
      return access
    } catch {
      // The refresh token itself is expired/invalid — genuinely signed out.
      token.value = null
      accessCookie.value = null
      refreshCookie.value = null
      user.value = null // otherwise the cached user kept the session 'alive' → every call 401s with no redirect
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
    const bearer = token.value ?? accessCookie.value
    if (bearer) {
      headers.Authorization = `Bearer ${bearer}`
    }
    try {
      return await $fetch<T>(path, {
        baseURL: config.public.apiBase,
        ...opts,
        headers,
      })
    } catch (e: any) {
      const status = e?.response?.status ?? e?.statusCode
      const canRetry = status === 401 && !retried && path !== API.auth.refresh && !!refreshCookie.value
      if (!canRetry) throw e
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
