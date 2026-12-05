/**
 * Sends the visitor to the sign-in page when their session ends while a panel
 * is open (signed out on another device, password changed, token expired).
 *
 * Without it the page stayed up and kept polling: every refresh answered 401,
 * nothing on screen updated, and the visitor had no hint they were signed out.
 * The page they were on is kept in ?next= so signing in brings them back.
 *
 * A deliberate sign-out (a "Log out" button calling auth.logout()) is left
 * alone: that click goes where the button says. The auth store marks it.
 */
export function useSessionGuard() {
  if (!import.meta.client) return
  const auth = useAuthStore()
  const route = useRoute()
  const localePath = useLocalePath()
  const leaving = useState<boolean>('auth_leaving', () => false)

  watch(() => auth.isAuthenticated, (signedIn) => {
    if (signedIn || leaving.value) return
    navigateTo({ path: localePath('/login'), query: { next: route.fullPath } })
  })
}
