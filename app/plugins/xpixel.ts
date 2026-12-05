/**
 * X (Twitter) Ads pixel — X's base code, in the <head> of every PUBLIC page
 * (rendered on the server, so it is in the HTML an ad visitor receives). It lets
 * X Ads recognise the visitors its ads sent and build audiences from them.
 *
 * Conversions are NOT sent from here: a sign-up and a top-up are reported to X
 * by the backend (apps/accounts/x_ads.py), so nothing depends on this script.
 *
 * Deliberately not loaded on:
 *   - /reset-password, /forgot-password — the reset link carries a one-time
 *     token in its URL, and the pixel reports the page URL to X;
 *   - /dashboard and /reseller (the signed-in panels) — a third-party script
 *     has no business inside a customer's account, and no conversion needs it.
 * The pixel id is public (it is in the page source). Set NUXT_PUBLIC_X_PIXEL_ID
 * to change it, or to an empty-looking value such as "off" to switch it off.
 */
const NO_PIXEL = /^\/(?:dashboard|reseller|reset-password|forgot-password)(?:\/|$)/

// X's snippet as issued (Events Manager → Install with code), id filled in below.
const BASE_CODE = `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
twq('config','__PIXEL_ID__');`

export default defineNuxtPlugin(() => {
  const id = String(useRuntimeConfig().public.xPixelId || '')
  // Letters and digits only: the id is written into an inline script.
  if (!/^[a-z0-9]{5,12}$/i.test(id) || id.toLowerCase() === 'off') return
  if (NO_PIXEL.test(useRoute().path)) return
  useHead({
    script: [{ key: 'x-pixel-base', innerHTML: BASE_CODE.replace('__PIXEL_ID__', id), tagPosition: 'head' }],
  })
})
