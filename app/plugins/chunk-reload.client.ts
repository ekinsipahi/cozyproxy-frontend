/**
 * Recover from post-deploy asset cache mismatches.
 *
 * After a new deploy, a client still holding the OLD HTML — served from the SWR
 * edge cache or the browser's back/forward cache — requests hashed chunk/CSS
 * filenames that no longer exist on the CDN. That surfaces as "Unable to preload
 * CSS/JS" or a failed dynamic import, and blanks the page. Reload once to pull
 * the fresh HTML + assets. A short time-guard prevents reload loops while still
 * allowing recovery from a later deploy in the same tab.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const KEY = 'chunkReloadAt'
  const recover = () => {
    try {
      const last = Number(sessionStorage.getItem(KEY) || 0)
      if (Date.now() - last < 10000) return   // reloaded <10s ago → don't loop
      sessionStorage.setItem(KEY, String(Date.now()))
    }
    catch { /* sessionStorage blocked → reload anyway */ }
    window.location.reload()
  }
  // Nuxt: a route's JS chunk failed to load during navigation.
  nuxtApp.hook('app:chunkError', recover)
  // Vite: a dynamic import / CSS preload failed (covers the initial load too).
  window.addEventListener('vite:preloadError', (e) => { e.preventDefault(); recover() })
})
