/**
 * Gate for the /reseller panel. Mirrors middleware/auth.ts, then layers the
 * reseller approval check on top:
 *   - not signed in            → /login
 *   - approved reseller        → allowed through
 *   - applied but pending/none → sent to /reseller/apply (the only open page)
 * The apply page asks for the status itself.
 *
 * The first page of a visit is not held up here. The server has sent it without
 * knowing the reseller, so their figures would not match what it sent, and every
 * button would stay dead until the answer is in. layouts/reseller.vue asks as
 * soon as the page stands, and sends away who does not belong here.
 */
export default defineNuxtRouteMiddleware(async (to) => {
  const auth = useAuthStore()
  const localePath = useLocalePath()
  if (!auth.isAuthenticated) {
    return navigateTo(localePath('/login'))
  }
  // Client-only: the summary needs the JWT which useApi reads from the cookie.
  if (import.meta.server || useNuxtApp().isHydrating) return
  if (to.path.replace(/\/$/, '').endsWith('/reseller/apply')) return

  // A click waits a moment for the answer, not for as long as a slow API takes. With none yet they are let through, and
  // layouts/reseller.vue sends away who does not belong here as soon as it is known.
  const summary = await Promise.race([useResellerStatus().load(), new Promise<null>(done => setTimeout(done, 1500, null))])
  if (summary && !summary.approved) return navigateTo(localePath('/reseller/apply'))
})
