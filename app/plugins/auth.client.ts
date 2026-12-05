/**
 * On app start (client), if a session cookie exists but the user object isn't
 * loaded yet, fetch it — so the navbar reflects the logged-in state after a
 * reload and protected pages have the user available.
 */
export default defineNuxtPlugin(async () => {
  const auth = useAuthStore()
  if (auth.isAuthenticated && !auth.user) {
    await auth.fetchMe()
  }
})
