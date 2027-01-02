// https://nuxt.com/docs/api/configuration/nuxt-config

import { cleanAddress } from './app/data/address'
import { LAUNCHED_MARKETS } from './app/data/launched-markets'
import { PUBLIC_PAGES } from './app/data/pages'
import { SITE } from './app/data/site'

// The server keeps a finished public page in its memory and gives everybody that copy. After an
// hour the next visitor still gets it at once, and a new one is made behind the scenes, so nobody
// waits for a page to be put together or for the backend. Only the pages named in
// app/data/pages.ts are kept, plus the native-language folders that are switched on
// (app/data/launched-markets.ts). Sign-in, sign-up and the panels never are.
// No public page reads a query, a cookie or the account while it is rendered, so one copy is right
// for everybody. server/plugins/own-server.ts finds it under the plain address, without
// ?utm_source=..., ?ref=... and the rest, and app/plugins/shared-copy.server.ts keeps them out of
// the copy itself. A new release starts with an empty memory.
// On Netlify its own cache does that job, under the address without the query (Netlify-Vary).
const ON_NETLIFY = !!process.env.NETLIFY
type PublicRule = { swr?: number, isr?: number, headers?: Record<string, string> }
const CACHED: PublicRule = ON_NETLIFY ? { isr: 3600, headers: { 'Netlify-Vary': 'query=offer' } } : { swr: 3600 } // fresh for 1h, then renewed in the background
function publicRules(): Record<string, PublicRule> {
  const rules: Record<string, PublicRule> = {}
  for (const { path } of PUBLIC_PAGES) rules[path] = CACHED
  for (const code of LAUNCHED_MARKETS) rules[`/${code}/**`] = CACHED
  // A font that changes gets a new name, so a browser may keep the file it has. (The files in
  // /_nuxt/ come with this header by themselves.)
  rules['/fonts/**'] = { headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } }
  // Reached from the password mail with a one-time token in the address, which must not travel
  // on as "came from" when a link is opened from there.
  rules['/reset-password'] = { headers: { 'Referrer-Policy': 'strict-origin' } }
  return rules
}

// Sent with every response, with pages and with files: one server gives out both.
//  - Come back by https only, and take a file for what we say it is.
//  - No other site may put ours in a frame (clickjacking). Frames WE embed
//    (Turnstile, Google sign-in) are not affected.
//  - The referrer rule is today's browser default, pinned.
//  - The site never asks for camera, microphone or location: nothing uses
//    them (the city on the home page comes from the IP address, not from the device).
// Deliberately NOT a script/style policy: Google sign-in, Turnstile, optional
// analytics and the inline JSON-LD would each need allow-listing, and one miss
// breaks login or checkout.
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "frame-ancestors 'self'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

export default defineNuxtConfig({
  // Route rules merge: a page matched by '/**' and by its own rule gets both.
  routeRules: { '/**': { headers: SECURITY_HEADERS }, ...publicRules() },

  hooks: {
    // While no native-language folder is switched on, /<language>/<page> is no route at all and
    // the code of those pages is not built.
    'pages:extend'(pages) {
      if (LAUNCHED_MARKETS.length) return
      const native = pages.findIndex(page => page.file?.includes('[market]'))
      if (native >= 0) pages.splice(native, 1)
    },
  },

  // A Node server on Render (render.yaml), or a function on Netlify (netlify.toml).
  nitro: { preset: ON_NETLIFY ? 'netlify' : 'node-server' },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
  ],

  // The flags (flag-icons) are not here: their stylesheet is seven times the size of everything
  // else and only the panels show them. LangSwitcher and CountrySelect load it when they appear.
  css: ['~/assets/css/main.css'],

  colorMode: {
    classSuffix: '',          // adds `dark` / `light` class (not `dark-mode`)
    preference: 'dark',       // the public pages are always dark; the switch is in the panels
    fallback: 'dark',
    storageKey: `${SITE.slug}-theme`,
  },

  runtimeConfig: {
    // Server only. A function on Netlify does not see the values of netlify.toml while it runs, so they are kept from the
    // build (server/api/[...path].ts, server/utils/visitor.ts).
    onNetlify: ON_NETLIFY,
    backendApi: cleanAddress(process.env.BACKEND_API),
    // Server only: the sign-in forms ask /api/signin for these two.
    // Turnstile is Cloudflare's bot check on register, login and password reset;
    // empty = widget hidden and the forms work as before (the backend gate is
    // also off until its secret is set).
    signin: {
      googleClientId: process.env.NUXT_PUBLIC_GOOGLE_CLIENT_ID || '',
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || '',
    },
    public: {
      // Canonical public origin for absolute SEO URLs (og:image, JSON-LD,
      // hreflang). Read it via useSiteURL() — never from the request: SWR-cached
      // renders strip the Host header and would bake "http://localhost" into
      // the cached HTML.
      siteUrl: cleanAddress(process.env.NUXT_PUBLIC_SITE_URL || SITE.url),
      // Where support can be written to. Empty = the public pages and the legal
      // pages point at the ticket system in the dashboard instead of printing
      // an address nobody reads. NUXT_PUBLIC_SUPPORT_EMAIL / NUXT_PUBLIC_ABUSE_EMAIL.
      supportEmail: process.env.NUXT_PUBLIC_SUPPORT_EMAIL || '',
      abuseEmail: process.env.NUXT_PUBLIC_ABUSE_EMAIL || '',
      // Google Analytics 4 measurement id. OFF by default: nothing is loaded
      // until NUXT_PUBLIC_GA_ID is set (plugins/gtag.client.ts).
      gaId: process.env.NUXT_PUBLIC_GA_ID || '',
      // Optional Google Ads tag ("AW-XXXXXXXXXX") and native purchase conversion
      // ("AW-XXXXXXXXXX/label"). Empty = conversions come from the linked GA4
      // property only (see plugins/gtag.client.ts, composables/useConversions.ts).
      gadsId: process.env.NUXT_PUBLIC_GADS_ID || '',
      gadsPurchase: process.env.NUXT_PUBLIC_GADS_PURCHASE || '',
      // X (Twitter) Ads pixel id — its base code goes in the <head> of public
      // pages (plugins/xpixel.client.ts). Conversions are sent by the backend, not from
      // the browser. NUXT_PUBLIC_X_PIXEL_ID=off switches the pixel off.
      xPixelId: process.env.NUXT_PUBLIC_X_PIXEL_ID || 'off',
    },
  },

  i18n: {
    // 27 UI languages (dashboard + site chrome). Strategy is no_prefix and the
    // server ALWAYS renders English: everybody gets the same copy of a public
    // page, so a server-picked locale would leak one visitor's language into
    // the HTML that Googlebot gets. The visitor's language is
    // restored client-side (plugins/locale.client.ts). Search-facing localized
    // copy lives at addresses of its own: /<market>/<slug> (app/data/intl.ts).
    strategy: 'no_prefix',
    defaultLocale: 'en',
    vueI18n: './i18n.config.ts',
    // Canonical origin: never fall back to localhost (a build without the env
    // var would ship localhost canonicals).
    baseUrl: cleanAddress(process.env.NUXT_PUBLIC_SITE_URL || SITE.url),
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json', dir: 'ltr' },
      { code: 'tr', language: 'tr-TR', name: 'Türkçe', file: 'tr.json', dir: 'ltr' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json', dir: 'ltr' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json', dir: 'ltr' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json', dir: 'ltr' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json', dir: 'ltr' },
      { code: 'it', language: 'it-IT', name: 'Italiano', file: 'it.json', dir: 'ltr' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json', dir: 'ltr' },
      { code: 'zh', language: 'zh-CN', name: '简体中文', file: 'zh.json', dir: 'ltr' },
      { code: 'zh-TW', language: 'zh-TW', name: '繁體中文', file: 'zh-TW.json', dir: 'ltr' },
      { code: 'ja', language: 'ja-JP', name: '日本語', file: 'ja.json', dir: 'ltr' },
      { code: 'hi', language: 'hi-IN', name: 'हिन्दी', file: 'hi.json', dir: 'ltr' },
      { code: 'ar', language: 'ar-SA', name: 'العربية', file: 'ar.json', dir: 'rtl' },
      { code: 'uk', language: 'uk-UA', name: 'Українська', file: 'uk.json', dir: 'ltr' },
      { code: 'fa', language: 'fa-IR', name: 'فارسی', file: 'fa.json', dir: 'rtl' },
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia', file: 'id.json', dir: 'ltr' },
      { code: 'vi', language: 'vi-VN', name: 'Tiếng Việt', file: 'vi.json', dir: 'ltr' },
      { code: 'ko', language: 'ko-KR', name: '한국어', file: 'ko.json', dir: 'ltr' },
      { code: 'pl', language: 'pl-PL', name: 'Polski', file: 'pl.json', dir: 'ltr' },
      { code: 'nl', language: 'nl-NL', name: 'Nederlands', file: 'nl.json', dir: 'ltr' },
      { code: 'th', language: 'th-TH', name: 'ไทย', file: 'th.json', dir: 'ltr' },
      { code: 'cs', language: 'cs-CZ', name: 'Čeština', file: 'cs.json', dir: 'ltr' },
      { code: 'ro', language: 'ro-RO', name: 'Română', file: 'ro.json', dir: 'ltr' },
      { code: 'sv', language: 'sv-SE', name: 'Svenska', file: 'sv.json', dir: 'ltr' },
      { code: 'el', language: 'el-GR', name: 'Ελληνικά', file: 'el.json', dir: 'ltr' },
      { code: 'he', language: 'he-IL', name: 'עברית', file: 'he.json', dir: 'rtl' },
      { code: 'ms', language: 'ms-MY', name: 'Bahasa Melayu', file: 'ms.json', dir: 'ltr' },
    ],
    detectBrowserLanguage: false,
  },

  // Disable the app manifest: it's the source of the recurring dev-mode
  // "Failed to resolve import #app-manifest" error on this WSL/Vite setup,
  // and we don't rely on client-side route rules / payload revalidation.
  experimental: {
    appManifest: false,
    // Nuxt loads a page ahead as soon as a link to it comes into view. One scroll to the end of the home page then
    // asked for the data of 14 other pages, each of them from the server. A page is now loaded ahead when somebody
    // is about to open it: pointer over the link, finger on it, keyboard on it.
    defaults: { nuxtLink: { prefetchOn: { visibility: false, interaction: true } } },
  },

  vite: {
    optimizeDeps: {
      include: ['@vue/devtools-core', '@vue/devtools-kit'],
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0D1117' },
      ],
      link: [
        // The text face is on every first screen (one variable file for all weights).
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/plex-sans-latin.woff2', crossorigin: '' },
        // PNG icons first; .ico kept last as a fallback for legacy clients.
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/favicon-192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-180.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },
})
