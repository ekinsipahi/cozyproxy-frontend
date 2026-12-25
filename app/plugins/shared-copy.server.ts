/**
 * A public page is rendered once and that copy goes to everybody. Nuxt writes the address
 * it was rendered for into the copy, query included, and a browser that finds another
 * address there than its own changes to it. So the note is taken out: whoever happened to
 * open the page first with ?utm_source=… leaves nothing behind for the next visitor.
 */
export default defineNuxtPlugin((nuxtApp) => {
  delete nuxtApp.payload.path
})
