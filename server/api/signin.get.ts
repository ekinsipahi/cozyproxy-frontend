/**
 * The two public ids the sign-in forms need: Google sign-in and the bot check.
 * Only the forms ask for them (composables/useSignin.ts). In
 * runtimeConfig.public Nuxt would print them into the HTML of every page.
 */
export default defineEventHandler((event) => {
  const { signin } = useRuntimeConfig(event)
  setHeader(event, 'X-Robots-Tag', 'noindex')
  setHeader(event, 'Cache-Control', 'public, max-age=300')
  return {
    googleClientId: process.env.NUXT_PUBLIC_GOOGLE_CLIENT_ID || signin.googleClientId,
    turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || signin.turnstileSiteKey,
  }
})
