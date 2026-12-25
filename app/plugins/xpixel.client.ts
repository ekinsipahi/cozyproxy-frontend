/**
 * X (Twitter) Ads pixel. Off unless NUXT_PUBLIC_X_PIXEL_ID holds an id. It lets X Ads
 * recognise the visitors its own ads sent. Sign-ups and top-ups are not reported from
 * here: the backend does that (apps/accounts/x_ads.py).
 *
 * Never loaded on
 *   - /reset-password and /forgot-password: the reset link carries a one-time token in
 *     its address, and the pixel tells X the address of the page;
 *   - /dashboard and /reseller: a stranger's script has no business in an account;
 *   - visits that have to be asked first (composables/useVisitCount.ts): the note asks
 *     about Google Analytics and says nothing about X.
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
  const { counted, asks } = useVisitCount()
  if (asks.value || !counted.value || NO_PIXEL.test(useRoute().path)) return
  useHead({ script: [{ key: 'x-pixel-base', innerHTML: BASE_CODE.replace('__PIXEL_ID__', id) }] })
})
