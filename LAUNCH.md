# ProxyPal: from the bought domain to the open shop

For the lead and the owner. Written on 25 December 2026, when the site was finished and had never been online; the
pages for buying and for the kinds of proxy came on 26 December.
The steps stand in the order in which they need each other. "Backend" is the repository `proxysterr-backend`,
one service on Render for all shops; file names and lines are those of its commit `8c4ebbb`.

What the site is: fifteen public pages in English, sign-up and sign-in, the shared dashboard and the reseller panel.
The guides are `/`, `/proxy-settings` and `/change-ip-address`; buying is `/buy-proxy` and `/pricing`; the kinds of
proxy are `/residential-proxy`, `/mobile-proxy`, `/datacenter-proxy`, `/rotating-proxy` and `/socks5-proxy`; then
`/contact` and four pages under `/legal/`.

## 0. Two things to know first

1. **Render, and only Render.** The shop is a Node server that Render builds and starts by the file `render.yaml`. Every
   push to `main` goes online by itself, there is no other way in.
2. **The domain.** On 25 December proxypal.com belonged to somebody else and showed a parking page.

## 1. Domain and DNS

1. Buy proxypal.com and add it to Cloudflare, as with the other shops.
2. Records (each one first as "DNS only", grey cloud, until Render shows its certificate, then orange):

| Name | Type | Goes to | When |
|---|---|---|---|
| `api` | CNAME | `proxysterr-backend.onrender.com` | after step 2 |
| `@` | CNAME (Cloudflare flattens it) | the `….onrender.com` name of the shop's service | after step 4 |
| `www` | CNAME | the same | after step 4 |

   No AAAA records: Render has no IPv6 addresses.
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
| `config/settings.py` line 47, `_PROD_HOSTS` | add `api.proxypal.com` | the API answers "400" under its new name |
| `config/settings.py` line 429, `_STOREFRONT_ORIGINS` | add `proxypal.com`, `www.proxypal.com` | the browser may not talk to the API: no prices, no sign-up |
| `apps/payments/services.py` line 814, `_ALLOWED_REDIRECT_HOSTS` | add `proxypal.com` | after paying, the customer lands in another shop |
| `apps/accounts/branding.py` | `PROXYPAL = "proxypal"`, a pair in `CHOICES`, `"proxypal.com"` in `_DOMAINS`, an entry in `_brands()` (name ProxyPal, accent `#D57455`, site from `PROXYPAL_FRONTEND_URL` with `https://proxypal.com` as default, `_sender("ProxyPal")`, a tagline) | every customer is filed under the retired first shop, and alerts name the wrong one |
| `apps/accounts/migrations/` | the migration for the new choice of `User.brand` (`makemigrations accounts`, it will be 0012) | the next deploy complains |
| `apps/accounts/test_new_storefronts.py` | proxypal.com in the lists of known origins | nothing, but it stays untested |

`_STOREFRONT_ORIGINS` and `_ALLOWED_REDIRECT_HOSTS` may only name domains we own, so this commit waits for the purchase.
On Render, add the custom domain `api.proxypal.com` to the service.

**Texts in which a ProxyPal customer still reads the name of another shop.** Not needed for the site to work, but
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
`bash seo-audits/denemeler/sira.sh bash seo-audits/render-denemesi.sh proxypal`.

## 4. Render

1. New > Blueprint > the repository. Everything stands in `render.yaml`; Render asks for one value, the public key of
   step 5. After a few minutes the shop is open under the `….onrender.com` name of the service.
2. Settings > Custom Domains: `proxypal.com` is there, and Render has added `www`, which leads to it. Set the two records
   of step 1, then Verify.
3. When proxypal.com shows the shop: "Render Subdomain" in the same place, Disabled. Until then every page under
   Render's name says "noindex", so that Google sees one shop and not two.
4. **Sleep.** With `plan: free` the shop falls asleep after 15 minutes without a visitor, and the next one waits about a
   minute. That is fine for looking around, not for customers and not for Googlebot. Before step 9 write
   `plan: 0.5c-512mb` into `render.yaml` and push ($7 a month in December 2026).
5. The variables. The first three are in `render.yaml` and are changed there. The others are typed in under Environment
   when they exist, and then "Save, rebuild, and deploy": some of them become part of the scripts.

| Name | On the first day | If it is empty |
|---|---|---|
| `NUXT_PUBLIC_SITE_URL` | in `render.yaml` | the built-in https://proxypal.com is used, which is right |
| `NUXT_PUBLIC_API_BASE` | in `render.yaml`, the address from step 1 with `/api` at the end | the built-in https://api.proxypal.com/api is used |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | yes, step 5 | nobody can sign up or log in with a password |
| `NUXT_PUBLIC_GOOGLE_CLIENT_ID` | when step 6 is done | there is no Google button |
| `NUXT_PUBLIC_SUPPORT_EMAIL`, `NUXT_PUBLIC_ABUSE_EMAIL` | when there is a mailbox | the pages name the ticket in the dashboard |
| `NUXT_PUBLIC_GA_ID` | later, step 9 | nothing is counted and nobody is asked |
| `NUXT_PUBLIC_GADS_ID`, `NUXT_PUBLIC_GADS_PURCHASE` | no | no Google Ads |
| `NUXT_PUBLIC_X_PIXEL_ID` | no | no X pixel |
| `CRAWL_KEY` | only if the collector in step 7 has one | reports go without a key |

## 5. Turnstile (needed on the first day)

The backend holds one secret for all shops (`TURNSTILE_SECRET_KEY`), so the site has to use the widget this secret
belongs to: add `proxypal.com` and `www.proxypal.com` to its hostnames and put its public key into the variable above.
The key is not in the HTML of any page; the sign-in forms ask `/api/signin` for it. A widget of its own needs a small
change in the backend: one secret per shop.

## 6. Google sign-in

The shops share no ids (owner, 23 December), so ProxyPal gets a Google Cloud project of its own; its name is what the
customer reads in Google's window.

1. OAuth client of the type "Web application", JavaScript origins `https://proxypal.com` and `https://www.proxypal.com`.
2. Its id goes to the service of the shop (`NUXT_PUBLIC_GOOGLE_CLIENT_ID`) and to the service of the backend
   (`GOOGLE_ALLOWED_CLIENT_IDS`). The variable there replaces the built-in list, so write the id that is used today next to the new one, with a comma between.

## 7. Crawl log

The site reports visits of Googlebot, Bing and the AI crawlers to the page that collects them for all sites. That side
does not know ProxyPal yet: `apps/crawl/views.py` (`SENDERS`), `apps/crawl/report.py` (`SITEMAPS`) and
`apps/crawl/models.py` (`SITES`, with a migration) in the repository `sterr-agency`. Until then the reports are refused
and nothing else happens.

## 8. After the release: fifteen minutes of checks

1. `curl -sI https://proxypal.com/` says 200; `/robots.txt`, `/sitemap.xml`, `/sitemap-pages.xml` (fifteen addresses) and
   `/llms.txt` open; `/hu` and `/quickstart` say 404; `www` leads to the bare domain.
2. `curl -sI -A crawl-log-test https://proxypal.com/ | grep -i x-crawl-log` prints a line that starts with 200.
3. The grey letter on the home page shows your own address, with city and time zone. On a phone without Wi-Fi it shows
   another one. `curl -s -D - -o /dev/null https://proxypal.com/api/whoami` says `no-store`
   (`curl -I` asks with HEAD, which this address does not answer).
4. Sign up with a test address. In the admin the account carries the brand "ProxyPal".
5. Start a card top-up and leave it: the browser comes back to proxypal.com/dashboard/balance. Look at the payment page
   while you are there. `/pricing` and `/residential-proxy` say that it shows PayPal in some countries. If it never does
   for this shop, those sentences have to go (search `app/pages` for "PayPal").
6. Ask for a new password and look at the mail and its link.
7. Open a line with the six steps of `/buy-proxy` in hand: do all buttons have the names that stand there? Then follow
   the Windows or iPhone guide word by word, and watch the letter change its country.

## 9. Search engines and counting

1. Search Console: a "Domain" property (one TXT record in Cloudflare). Hand in `https://proxypal.com/sitemap.xml`, then
   request indexing, the pages people buy on first: `/buy-proxy`, `/residential-proxy`, `/rotating-proxy`,
   `/datacenter-proxy`, `/mobile-proxy`, `/socks5-proxy`, `/pricing`, then `/`, `/proxy-settings` and
   `/change-ip-address`. Google takes about ten a day.
2. Bing Webmaster Tools: import the property from Search Console. Then tell Bing about the pages once:
   `python3 seo-audits/indexnow.py proxypal --gonder`. The key file is in `public/`, and the script already knows the shop.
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
2. May the host name customers copy be a name of ProxyPal's own (for example `gw.proxypal.com`)? Today it belongs to
   another shop.
3. May the texts of step 2 (card checkout, dashboard chat) say ProxyPal?
4. Does ProxyPal get its own Google project, Turnstile widget and Analytics property on the first day, or later?
