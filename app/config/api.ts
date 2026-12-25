/**
 * Single source of truth for backend API paths.
 *
 * The base URL is set once at build time (NUXT_PUBLIC_API_BASE → `vite.define`
 * in nuxt.config). It is not in runtimeConfig.public on purpose: Nuxt prints
 * that object into the HTML of every page.
 * Every endpoint path lives here — if the Django routes change, edit ONLY this
 * file, never the pages/stores.
 */
declare const __API_BASE__: string
export const API_BASE: string = __API_BASE__

export const API = {
  auth: {
    register: '/auth/register/',
    login: '/auth/login/',
    refresh: '/auth/refresh/',
    me: '/auth/me/',
    google: '/auth/google/',
    referral: '/auth/referral/',
    passwordReset: '/auth/password/reset/',
    passwordResetConfirm: '/auth/password/reset/confirm/',
  },
  billing: {
    proxyTypes: '/billing/proxy-types/',
    plans: '/billing/plans/',
    quote: '/billing/quote/',
    wallet: '/billing/wallet/',
    transactions: '/billing/transactions/',
    orders: '/billing/orders/',
    purchase: '/billing/purchase/',
    subscriptions: '/billing/subscriptions/',
    subscribe: '/billing/subscribe/',
    // Public: what a sign-up offer gives (offer landing pages, /welcome/*).
    offer: (code: string) => `/billing/offers/${encodeURIComponent(code)}/`,
    // Top-ups this browser has not reported to analytics yet (GET) / mark them (POST).
    conversions: '/billing/conversions/',
  },
  payments: {
    topup: '/payments/topup/',
    paddleTopup: '/payments/paddle/topup/',
    stripeTopup: '/payments/stripe/topup/',
    stripeConfirm: '/payments/stripe/confirm/',
    history: '/payments/history/',
    // A receipt per payment that reached the wallet (Dashboard → Invoices).
    receipts: '/payments/receipts/',
  },
  proxies: {
    summary: '/proxies/summary/',
    availableTypes: '/proxies/available-types/',
    accounts: '/proxies/accounts/',
    detail: (id: string) => `/proxies/accounts/${id}/`,
    sync: (id: string) => `/proxies/accounts/${id}/sync/`,
    proxyList: (id: string) => `/proxies/accounts/${id}/proxy-list/`,
    usage: (id: string) => `/proxies/accounts/${id}/usage/`,
    test: (id: string) => `/proxies/accounts/${id}/test/`,
    // A line still being set up: ask the backend to try the network again now.
    retry: (id: string) => `/proxies/accounts/${id}/retry/`,
    enable: '/proxies/enable/',
    countries: '/proxies/countries/',
    regions: '/proxies/regions/',
    cities: '/proxies/cities/',
    lists: '/proxies/lists/',
    listDetail: (id: string) => `/proxies/lists/${id}/`,
    listDelete: (id: string) => `/proxies/lists/${id}/`,
  },
  support: {
    tickets: '/support/tickets/',
    ticket: (id: string) => `/support/tickets/${id}/`,
  },
  assistant: {
    chat: '/assistant/',
  },
  // Developer-API key management (dashboard, JWT auth). The v1 endpoints the keys
  // unlock (/api/v1/*) are called by the customer's own code, not the dashboard —
  // they're only documented on the API page.
  apiKeys: {
    list: '/keys/',
    revoke: (id: string | number) => `/keys/${id}/`,
  },
  // Reseller panel (JWT auth). The programmatic /reseller/v1/* API is called by
  // the reseller's own code, documented on the reseller API page — not here.
  reseller: {
    summary: '/reseller/panel/summary',
    apply: '/reseller/panel/apply',
    subusers: '/reseller/panel/subusers',
    subuser: (id: string) => `/reseller/panel/subusers/${id}`,
    addGb: (id: string) => `/reseller/panel/subusers/${id}/add-gb`,
    removeGb: (id: string) => `/reseller/panel/subusers/${id}/remove-gb`,
    sync: (id: string) => `/reseller/panel/subusers/${id}/sync`,
    usage: '/reseller/panel/usage',
    transactions: '/reseller/panel/transactions',
    apiKey: '/reseller/panel/api-key',
  },
} as const
