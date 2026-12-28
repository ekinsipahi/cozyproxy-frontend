# CozyProxy

The website and the customer dashboard of cozyproxy.com. Nuxt 4, a Node server on Render: a push to
`main` goes online. The proxies,
accounts and payments live in a shared Django backend, which has a repository of its own.

The shop explains proxies to people who have never used one. Its picture is a letter: every website reads the sender's
address, and a proxy is a friend abroad who posts the letter for you.

It is not online yet. **What has to happen on the day of the domain stands in [LAUNCH.md](LAUNCH.md).**

## Where things are

| | |
|---|---|
| `app/data/pages.ts` | every public page, by hand. Feeds the cache rules, the sitemap, the menu, the footer and `/llms.txt` |
| `app/data/site.ts` | the facts and fallback prices a public page may state |
| `app/data/device-guides.ts` | the steps per device, each with the maker's own page and the day it was read |
| `app/data/launched-markets.ts` | which native-language folders are online: none |
| `app/pages`, `app/components` | the pages; `dashboard/` and `reseller/` are the signed-in part |
| `app/assets/css/post.css` | the look of the public pages (classes `pp-…`); `main.css` belongs to the signed-in part |
| `server/api/whoami.get.ts` | tells a visitor their own address. Stores and logs nothing |
| `server/routes` | robots.txt, sitemaps, llms.txt, web manifest |
| `server/plugins/own-server.ts` | one kept copy per page, Render's own name closed to Google, patient connections |
| `server/utils/crawl-log.ts` | reports the visits of search engines |
| `render.yaml`, `netlify.toml`, `.node-version` | how Render builds and starts the shop, and how Netlify does |

## Rules

- A fact on a page comes from `app/data/site.ts`. No number without a source, no promise about what a website will do.
- Public pages show the lowest price of each kind ("from"). The full table is in the dashboard.
- No sentence, picture or id is shared with another shop.
- Changed the text of a page? Move its date in `app/data/pages.ts` as well.
- A new page needs its file, a line in `app/data/pages.ts` and a link. `npm test` says what is missing. A page about
  one kind of proxy stands in the column `kinds` and needs a link on the home page too.
- `/buy-proxy` names the buttons of the dashboard. `npm test` fails when one of them gets another word.

## Commands

```sh
npm run dev            # needs the backend on localhost:8000
npm test               # pages, counting question, server and render.yaml (Node 22.18 or newer)
npm run test:builder   # the line builder of the dashboard (needs the packages installed)
npm run build
npm start              # what was built, the way Render starts it
```

The variables are explained in `.env.example`.
