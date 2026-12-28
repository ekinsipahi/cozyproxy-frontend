# CozyProxy: from the bought domain to the open shop

For the lead and the owner. Written on 25 December 2026, when the site was finished and had never been online; the
pages for buying and for the kinds of proxy came on 26 December.
The steps stand in the order in which they need each other. "Backend" is the repository `proxysterr-backend`,
one service on Render for all shops; file names and lines are those of its commit `8c4ebbb`.

What the site is: fifteen public pages in English, sign-up and sign-in, the shared dashboard and the reseller panel.
The guides are `/`, `/proxy-settings` and `/change-ip-address`; buying is `/buy-proxy` and `/pricing`; the kinds of
proxy are `/residential-proxy`, `/mobile-proxy`, `/datacenter-proxy`, `/rotating-proxy` and `/socks5-proxy`; then
`/contact` and four pages under `/legal/`.

## 0. Two things to know first

1. **Render or Netlify.** On Render the shop is a Node server (`render.yaml`), on Netlify a function (`netlify.toml`). Every
   push to `main` goes online by itself. The steps are written for Render; Netlify's way stands at the end of step 4.
2. **The domain.** Until 28 December the shop was called ProxyPal; that domain belonged to somebody else, so it became CozyProxy (cozyproxy.com, bought by the owner).

## 1. Domain and DNS

1. Buy cozyproxy.com and add it to Cloudflare, as with the other shops.
2. Records (each one first as "DNS only", grey cloud, until Render shows its certificate, then orange):

| Name | Type | Goes to | When |
|---|---|---|---|
| `@` | CNAME (Cloudflare flattens it) | the `….onrender.com` name of the shop's service | after step 4 |
| `www` | CNAME | the same | after step 4 |

   No AAAA records: Render has no IPv6 addresses. No record `api` either: a browser only calls `cozyproxy.com/api/…`, and
   the shop's server hands the call on (`server/api/[...path].ts`) to the address in `BACKEND_API`. That address stands in
   no page, script, header or error message, and `npm test` checks it (decided by the owner on 28 December).
3. Cloudflare, SSL/TLS: "Full".
4. **City and time zone in the letter.** The country comes by itself. For the rest switch on Rules > Settings > Managed
   Transforms > **Add visitor location headers**, and look at the letter after the release. Render has a Cloudflare of
   its own in front, and nobody has tried yet whether these headers get past it. If the city stays away, make one rule
   under Rules > Transform Rules > Modify Request Header, for all requests, "Set dynamic", with three names of our own:
   `x-visitor-city` = `ip.src.city`, `x-visitor-region` = `ip.src.region`, `x-visitor-zone` = `ip.src.timezone.name`.
   Without all this the letter shows the country alone, and nothing is broken.
5. Security > Settings, filter "Bot traffic": the three policies for AI crawlers and agents stay on "Allow", as they are
   on a new domain. Somebody who asks an assistant how to change an IP address should find us.

## 2. Backend: one commit, released before the site

| File | Change | What happens without it |
|---|---|---|
| `config/middleware.py`, and `SHOP_RELAY_KEY` on Render | believe `X-Visitor-IP` when `X-Relay-Key` is right | the limits per visitor count the whole shop as one person, and shut all customers out together |
| `config/settings.py` line 429, `_STOREFRONT_ORIGINS` | add `cozyproxy.com`, `www.cozyproxy.com` | the shop is missing in the list of those that belong here |
| `apps/payments/services.py` line 814, `_ALLOWED_REDIRECT_HOSTS` | add `cozyproxy.com` | after paying, the customer lands in another shop |
| `apps/accounts/branding.py` | `COZYPROXY = "cozyproxy"`, a pair in `CHOICES`, `"cozyproxy.com"` in `_DOMAINS`, an entry in `_brands()` (name CozyProxy, accent `#D57455`, site from `COZYPROXY_FRONTEND_URL` with `https://cozyproxy.com` as default, `_sender("CozyProxy")`, a tagline) | every customer is filed under the retired first shop, and alerts name the wrong one |
| `apps/accounts/migrations/` | the migration for the new choice of `User.brand` (`makemigrations accounts`, it will be 0012) | the next deploy complains |
| `apps/accounts/test_new_storefronts.py` | cozyproxy.com in the lists of known origins | nothing, but it stays untested |

`_STOREFRONT_ORIGINS` and `_ALLOWED_REDIRECT_HOSTS` may only name domains we own, so this commit waits for the purchase.

**Texts in which a CozyProxy customer still reads the name of another shop.** Not needed for the site to work, but
visible on the first day:

- card checkout: "Proxysterr wallet top-up" (`apps/payments/services.py` lines 764 and 863; line 310, crypto, already
  uses the name of the brand);
- the chat in the dashboard introduces itself as Proxysterr and sells in its words (`apps/assistant/services.py`, the
  prompt from line 239 on);
- the proxy host a customer copies comes from one map for all shops (`PROXY_HOST_ALIASES`, line 555 of the settings);
- customer mail goes out as IPsterr, and the link for a new password opens ipsterr.com (`EMAIL_BRAND`, line 581;
  `apps/accounts/views.py` line 293). This one is decided: the owner left it so on 23 December.

## 3. Repository

A new private repository, then `git remote add origin …` and `git push -u origin main`. One push with everything in it.
Before that, the trial has to end with "exit 0". It builds the shop with Render's own commands and Node version, starts
it with the memory of the small instance and walks all pages:
`bash seo-audits/denemeler/sira.sh bash seo-audits/render-denemesi.sh cozyproxy`.

## 4. Render

1. New > Blueprint > the repository. Everything stands in `render.yaml`; Render asks for two values: `RELAY_KEY`,
   the same text as `SHOP_RELAY_KEY` at the backend, and the public key of step 5. After a few minutes the shop is open under the `….onrender.com` name of the service.
2. Settings > Custom Domains: `cozyproxy.com` is there, and Render has added `www`, which leads to it. Set the two records
   of step 1, then Verify.
3. When cozyproxy.com shows the shop: "Render Subdomain" in the same place, Disabled. Until then every page under
   Render's name says "noindex", so that Google sees one shop and not two.
4. **Sleep.** With `plan: free` the shop falls asleep after 15 minutes without a visitor, and the next one waits about a
   minute. That is fine for looking around, not for customers and not for Googlebot. Before step 9 write
   `plan: 0.5c-512mb` into `render.yaml` and push ($7 a month in December 2026).
5. The variables. The first two are in `render.yaml` and are changed there, the next two it asks for. The others are typed in under Environment
   when they exist, and then "Save, rebuild, and deploy": some of them become part of the scripts.

| Name | On the first day | If it is empty |
|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | in `render.yaml` | the built-in https://cozyproxy.com is used, which is right |
| `BACKEND_API` | in `render.yaml` | no prices and no sign-up: the server looks for a backend on its own machine |
| `RELAY_KEY` | yes | see the first line of step 2 |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | yes, step 5 | nobody can sign up or log in with a password |
| `NUXT_PUBLIC_GOOGLE_CLIENT_ID` | when step 6 is done | there is no Google button |
| `NUXT_PUBLIC_SUPPORT_EMAIL`, `NUXT_PUBLIC_ABUSE_EMAIL` | when there is a mailbox | the pages name the ticket in the dashboard |
| `NUXT_PUBLIC_GA_ID` | later, step 9 | nothing is counted and nobody is asked |
| `NUXT_PUBLIC_GADS_ID`, `NUXT_PUBLIC_GADS_PURCHASE` | no | no Google Ads |
| `NUXT_PUBLIC_X_PIXEL_ID` | no | no X pixel |
| `CRAWL_KEY` | only if the collector in step 7 has one | reports go without a key |

### Netlify instead of Render

1. Add new project > Import from GitHub > this repository. Build command `npm run build` and publish folder `dist` come from
   `netlify.toml`, and so do `NUXT_PUBLIC_SITE_URL` and `BACKEND_API`. If the form shows a base directory, it stays empty.
2. Environment variables: `RELAY_KEY` and `NUXT_PUBLIC_TURNSTILE_SITE_KEY`, for all scopes. The second one is public: do not
   tick "secret" for it, or Netlify stops the build when it finds it. After a change: Trigger deploy.
3. Domain management > Add a domain > `cozyproxy.com`, then in Cloudflare `@` and `www` as CNAME to the `….netlify.app` name.
4. Every deploy costs credits, and so do the calls to `/api`, which run through the function.

## 5. Turnstile (needed on the first day)

The backend holds one secret for all shops (`TURNSTILE_SECRET_KEY`), so the site has to use the widget this secret
belongs to: add `cozyproxy.com` and `www.cozyproxy.com` to its hostnames and put its public key into the variable above.
The key is not in the HTML of any page; the sign-in forms ask `/api/signin` for it. A widget of its own needs a small
change in the backend: one secret per shop.

## 6. Google sign-in

The shops share no ids (owner, 23 December), so CozyProxy gets a Google Cloud project of its own; its name is what the
customer reads in Google's window.

1. OAuth client of the type "Web application", JavaScript origins `https://cozyproxy.com` and `https://www.cozyproxy.com`.
2. Its id goes to the service of the shop (`NUXT_PUBLIC_GOOGLE_CLIENT_ID`) and to the service of the backend
   (`GOOGLE_ALLOWED_CLIENT_IDS`). The variable there replaces the built-in list, so write the id that is used today next to the new one, with a comma between.

## 7. Crawl log

The site reports visits of Googlebot, Bing and the AI crawlers to the page that collects them for all sites. That side
does not know CozyProxy yet: `apps/crawl/views.py` (`SENDERS`), `apps/crawl/report.py` (`SITEMAPS`) and
`apps/crawl/models.py` (`SITES`, with a migration) in the repository `sterr-agency`. Until then the reports are refused
and nothing else happens.

## 8. After the release: fifteen minutes of checks

1. `curl -sI https://cozyproxy.com/` says 200; `/robots.txt`, `/sitemap.xml`, `/sitemap-pages.xml` (fifteen addresses) and
   `/llms.txt` open; `/hu` and `/quickstart` say 404; `www` leads to the bare domain.
2. `curl -sI -A crawl-log-test https://cozyproxy.com/ | grep -i x-crawl-log` prints a line that starts with 200.
3. The grey letter on the home page shows your own address, with city and time zone. On a phone without Wi-Fi it shows
   another one. `curl -s -D - -o /dev/null https://cozyproxy.com/api/whoami` says `no-store`
   (`curl -I` asks with HEAD, which this address does not answer).
4. Sign up with a test address. In the admin the account carries the brand "CozyProxy".
5. Start a card top-up and leave it: the browser comes back to cozyproxy.com/dashboard/balance. Look at the payment page
   while you are there. `/pricing` and `/residential-proxy` say that it shows PayPal in some countries. If it never does
   for this shop, those sentences have to go (search `app/pages` for "PayPal").
6. Ask for a new password and look at the mail and its link.
7. Open a line with the six steps of `/buy-proxy` in hand: do all buttons have the names that stand there? Then follow
   the Windows or iPhone guide word by word, and watch the letter change its country.

## 9. Search engines and counting

1. Search Console: a "Domain" property (one TXT record in Cloudflare). Hand in `https://cozyproxy.com/sitemap.xml`, then
   request indexing, the pages people buy on first: `/buy-proxy`, `/residential-proxy`, `/rotating-proxy`,
   `/datacenter-proxy`, `/mobile-proxy`, `/socks5-proxy`, `/pricing`, then `/`, `/proxy-settings` and
   `/change-ip-address`. Google takes about ten a day.
2. Bing Webmaster Tools: import the property from Search Console. Then tell Bing about the pages once:
   `python3 seo-audits/indexnow.py cozyproxy --gonder`. The key file is in `public/`, and the script already knows the shop.
3. Google Analytics: a property of its own, not a stream inside another shop's property. In the web data stream, under
   Enhanced measurement, Page views, advanced settings, switch off "Page changes based on browser history events": the
   site reports every change of page itself, and Google would count each of them a second time. With the id in
   `NUXT_PUBLIC_GA_ID` three things appear by themselves: the question before counting in European time zones, the link
   "Counting of visits" in the footer, and the paragraph about it on the privacy page.

## What stays off until somebody switches it on

- **Native languages.** Hungarian, Uzbek, Bengali, Bulgarian, Azerbaijani and Serbian are written
  (`app/data/intl-pages`) but no address answers. One line in `app/data/launched-markets.ts` switches a language on.
  **Before that, a native speaker has to read every text of that language.** The pages are from 6 December, and no
  review of them is on record. What a machine makes of such words could be seen in the dashboard, which offers 27
  languages from the first day (`i18n/locales`, texts under `builder`): "Sticky" (one address for a while) was
  "Klebrig" (gluey) in German, "Collant" in French, "Липкий" in Russian and "لزجة" (slimy) in Arabic, and "Rotating"
  was "is spinning" in Hindi and Japanese. These labels were corrected on 25 December in eleven languages. No native
  speaker has read the corrections either.
- Google Analytics, Google Ads, the X pixel, a printed mail address.
- Offers for new customers appear only for visitors who come through a paid advert (`app/composables/useOffer.ts`); the
  codes behind them are the ones all shops share.

## Questions only the owner can answer

1. Which mailbox may stand on the contact page and in the legal pages for support and for abuse? Today somebody
   without an account has no way to write to us.
2. May the host name customers copy be a name of CozyProxy's own (for example `gw.cozyproxy.com`)? Today it belongs to
   another shop.
3. May the texts of step 2 (card checkout, dashboard chat) say CozyProxy?
4. Does CozyProxy get its own Google project, Turnstile widget and Analytics property on the first day, or later?
