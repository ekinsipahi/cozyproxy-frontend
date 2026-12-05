// https://nuxt.com/docs/api/configuration/nuxt-config

// Public pages are cached at the edge with stale-while-revalidate: the (Netlify
// Function) SSR output is served from cache and refreshed in the background, so
// crawlers and visitors never pay a cold function or backend round-trip. Only
// PUBLIC paths are listed, each one by name, so dashboard, reseller and auth
// pages are never matched and never cached.
const SWR = { swr: 3600 } // fresh for 1h, then revalidate in the background
type PublicRule = typeof SWR & { headers?: Record<string, string> }
function publicSwrRules(): Record<string, PublicRule> {
  const paths = [
    // Native-language pages (/<market>/<slug>), one rule per market in app/data/intl.ts.
    '/bn/**', '/sr/**', '/az/**', '/bg/**', '/uz/**', '/hu/**',
  ]
  const rules: Record<string, PublicRule> = {}
  for (const p of paths) rules[p] = SWR
  // The homepage (exact path only). Its server render reads no query, cookie or
  // account state, so one copy is right for every visitor; the cache key is
  // narrowed so a referral's ?utm_source=… or ?ref=… does not miss it.
  rules['/'] = { ...SWR, headers: { 'Netlify-Vary': 'query=offer' } }
  return rules
}

// Sent with every response: server-rendered pages get them from Nitro, static
// files from the Netlify _headers file Nitro writes at build. Netlify already
// adds HSTS and nosniff; these close what was missing.
//  - No other site may put ours in a frame (clickjacking). Frames WE embed
//    (Turnstile, Google sign-in) are not affected.
//  - The referrer rule is today's browser default, pinned.
//  - The site never asks for camera, microphone or location: nothing uses
//    them.
// Deliberately NOT a script/style policy: Google sign-in, Turnstile, optional
// analytics and the inline JSON-LD would each need allow-listing, and one miss
// breaks login or checkout.
const SECURITY_HEADERS = {
  'X-Frame-Options': 'SAMEORIGIN',
  'Content-Security-Policy': "frame-ancestors 'self'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

export default defineNuxtConfig({
  // Route rules merge: a page matched by '/**' and by its own rule gets both.
  routeRules: { '/**': { headers: SECURITY_HEADERS }, ...publicSwrRules() },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/color-mode',
  ],

  // Sentry is not used on this site (it crashed Netlify cold starts on the
  // sister site). The copied sentry.*.config.ts files, which pointed at the
  // sister site's project, were removed so errors can never be sent there.

  // flag-icons ships real SVG flags — emoji flags don't render on Windows at all.
  css: ['~/assets/css/main.css', 'flag-icons/css/flag-icons.min.css'],

  colorMode: {
    classSuffix: '',          // adds `dark` / `light` class (not `dark-mode`)
    preference: 'dark',       // default theme
    fallback: 'dark',
    storageKey: 'proxypal-theme',
  },

  runtimeConfig: {
    public: {
      // Django API base. Override with NUXT_PUBLIC_API_BASE in production.
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api',
      // Canonical public origin for absolute SEO URLs (og:image, JSON-LD,
      // hreflang). Read it via useSiteURL() — never from the request: SWR-cached
      // renders strip the Host header and would bake "http://localhost" into
      // the cached HTML.
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://proxypal.com',
      // Where support can be written to. Empty = the public pages and the legal
      // pages point at the ticket system in the dashboard instead of printing
      // an address nobody reads. NUXT_PUBLIC_SUPPORT_EMAIL / NUXT_PUBLIC_ABUSE_EMAIL.
      supportEmail: process.env.NUXT_PUBLIC_SUPPORT_EMAIL || '',
      abuseEmail: process.env.NUXT_PUBLIC_ABUSE_EMAIL || '',
      googleClientId: process.env.NUXT_PUBLIC_GOOGLE_CLIENT_ID || '',
      // Cloudflare Turnstile PUBLIC site key — the bot gate on register + login.
      // Empty = widget hidden and the forms work as before (backend gate is also
      // off until its secret is set). Set NUXT_PUBLIC_TURNSTILE_SITE_KEY to enable.
      turnstileSiteKey: process.env.NUXT_PUBLIC_TURNSTILE_SITE_KEY || '',
      // Google Analytics 4 measurement id. OFF by default: nothing is loaded
      // until NUXT_PUBLIC_GA_ID is set (plugins/gtag.client.ts).
      gaId: process.env.NUXT_PUBLIC_GA_ID || '',
      // Optional Google Ads tag ("AW-XXXXXXXXXX") and native purchase conversion
      // ("AW-XXXXXXXXXX/label"). Empty = conversions come from the linked GA4
      // property only (see plugins/gtag.client.ts, composables/useConversions.ts).
      gadsId: process.env.NUXT_PUBLIC_GADS_ID || '',
      gadsPurchase: process.env.NUXT_PUBLIC_GADS_PURCHASE || '',
      // X (Twitter) Ads pixel id — its base code goes in the <head> of public
      // pages (plugins/xpixel.ts). Conversions are sent by the backend, not from
      // the browser. NUXT_PUBLIC_X_PIXEL_ID=off switches the pixel off.
      xPixelId: process.env.NUXT_PUBLIC_X_PIXEL_ID || 'off',
    },
  },

  i18n: {
    // 27 UI languages (dashboard + site chrome). Strategy is no_prefix and the
    // server ALWAYS renders English: public pages are SWR-cached at the edge by
    // path only, so a server-picked locale would leak one visitor's language
    // into the cached HTML that Googlebot gets. The visitor's language is
    // restored client-side (plugins/locale.client.ts). Search-facing localized
    // copy lives on dedicated URLs instead: /<market>/<slug> (data/intlLandings).
    strategy: 'no_prefix',
    defaultLocale: 'en',
    vueI18n: './i18n.config.ts',
    // Canonical origin: never fall back to localhost (a build without the env
    // var would ship localhost canonicals).
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://proxypal.com',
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
        // The two text faces are preloaded: they are on every first screen.
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/martian-mono-latin.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/geist-latin.woff2', crossorigin: '' },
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
