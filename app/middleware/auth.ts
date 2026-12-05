export default defineNuxtRouteMiddleware((to) => {
  const auth = useAuthStore()
  const localePath = useLocalePath()
  if (!auth.isAuthenticated) {
    // Keep the intended destination so login can send the user back (login.vue
    // sanitises ?next= to internal paths only) instead of always landing on /dashboard.
    return navigateTo({ path: localePath('/login'), query: { next: to.fullPath } })
  }
})
