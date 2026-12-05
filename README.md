# ProxyPal — frontend (Nuxt 4)

Public site and customer dashboard for ProxyPal: rotating residential, mobile
and datacenter proxies billed per GB, on the shared backend (the same API as
the owner's other storefronts). ProxyPal is the developer's storefront: the
public pages are one dark console that shows the proxy line and the code that
uses it.

State (2026-12-05): skeleton. The home page, the header and footer, the error
page, the brand tokens, fonts, logo and share image are ProxyPal's own; the
sign-in pages and the dashboard are the shared ones, re-skinned through the
tokens. Still to write: pricing, quickstart/docs, legal pages (under /legal/),
the three pool pages, native-language pages for bn, sr, az, bg, uz, hu
(app/data/intl.ts; plan in seo-audits/new-sites/DIL-TAKVIMI-2.md). The backend
does not know the `proxypal` storefront yet (branding, CORS, redirect hosts).

No page, path or sentence may be shared with another storefront.
