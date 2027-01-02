/**
 * A session cookie is there but the person behind it is not loaded yet: fetch them, so the panel can show their name and
 * address. Only once the page stands. The server sends it without a name, so a name that is known any earlier does not
 * match what the server sent, and waiting for the answer here would keep every button of the panel dead until it is in.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const auth = useAuthStore()
  nuxtApp.hooks.hookOnce('app:suspense:resolve', () => {
    if (auth.isAuthenticated && !auth.user) auth.fetchMe()
  })
})
