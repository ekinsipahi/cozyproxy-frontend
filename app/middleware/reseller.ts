/**
 * Gate for the /reseller panel. Mirrors middleware/auth.ts, then layers the
 * reseller approval check on top:
 *   - not signed in            → /login
 *   - approved reseller        → allowed through
 *   - applied but pending/none → sent to /reseller/apply (the only open page)
 * The apply page opts out of the approval check so applicants can reach it.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  const localePath = useLocalePath()
  if (!auth.isAuthenticated) {
    return navigateTo(localePath('/login'))
  }
  // Client-only: the summary needs the JWT which useApi reads from the cookie.
  if (import.meta.server) return

  const { load } = useResellerStatus()
  const summary = await load()

  const isApplyPage = to.path.replace(/\/$/, '').endsWith('/reseller/apply')
  if (summary?.approved) return
  if (!isApplyPage) {
    return navigateTo(localePath('/reseller/apply'))
  }
})
