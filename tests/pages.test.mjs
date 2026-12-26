// The public pages of the site, held against the one list they are meant to come from (app/data/pages.ts):
// page files, cache rules, sitemap, robots.txt, titles, links between the pages, the way to the kinds of proxy
// and to buying one, and the languages that are written but not switched on (app/data/launched-markets.ts).
//   node tests/pages.test.mjs      (Node 22.18 or newer, no packages)
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { registerHooks } from 'node:module'

// The data files name each other without ".ts", as Nuxt allows. Node has to be told.
registerHooks({
  resolve(specifier, context, nextResolve) {
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      if (error.code !== 'ERR_MODULE_NOT_FOUND' || !/^\.{1,2}\//.test(specifier)) throw error
      return nextResolve(`${specifier}.ts`, context)
    }
  },
})
// What Nuxt and its server hand to these files
Object.assign(globalThis, { defineNuxtConfig: config => config, defineEventHandler: handler => handler, setHeader: (event, name, value) => { event[name] = value } })
delete process.env.NUXT_PUBLIC_SITE_URL

const { PUBLIC_PAGES } = await import('../app/data/pages.ts')
const { LAUNCHED_MARKETS } = await import('../app/data/launched-markets.ts')
const { GROUP_EN, INTL_MARKETS, INTL_PAGES, alternatesOf } = await import('../app/data/intl.ts')
const { DEVICE_GUIDES } = await import('../app/data/device-guides.ts')
const { FACTS, LADDERS, PAY_WITH, SITE } = await import('../app/data/site.ts')

const sorted = list => [...list].sort()
const serve = async (route) => { const event = {}; const body = await (await import(`../server/routes/${route}.ts`)).default(event); return { body, type: event['Content-Type'] } }
/** the Nuxt configuration as it is built with the languages that are switched on at this moment */
let reads = 0
const config = async () => (await import(`../nuxt.config.ts?read=${++reads}`)).default
/** a source file without its comments */
const code = file => fs.readFileSync(file, 'utf8').replace(/(^|\s)\/\/.*$/gm, '$1').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, '')
const filesIn = folder => fs.readdirSync(folder, { recursive: true }).map(name => `${folder}/${name.replaceAll('\\', '/')}`).filter(name => /\.(vue|ts|js|css|json|txt)$/.test(name))

const base = SITE.url
const ACCOUNT = ['/login', '/register', '/forgot-password', '/reset-password']
const paths = PUBLIC_PAGES.map(p => p.path)

// ── One page, one address, one file ──
const fileOf = path => `app/pages${path === '/' ? '/index' : path}.vue`
const pageFiles = filesIn('app/pages').filter(name => !/\/(dashboard|reseller|\[market\])\//.test(name))
assert.equal(new Set(paths).size, paths.length, 'an address stands in the list twice')
assert.deepEqual(sorted(pageFiles), sorted([...paths, ...ACCOUNT].map(fileOf)), 'the page files and app/data/pages.ts do not match')
for (const p of PUBLIC_PAGES) {
  assert.match(p.changed, /^20\d\d-[01]\d-[0-3]\d$/, p.path)
  assert.ok(p.label && p.line, `${p.path} has no link text or no line`)
}

// ── Titles, descriptions, headings: each page has its own ──
const head = path => {
  const source = code(fileOf(path))
  const title = source.match(/const title = '([^']+)'/)?.[1]
  const description = source.match(/const description = (?:computed\(\(\) => )?['`](.+?)['`]\)?\n/)?.[1]
  const h1 = source.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? source.match(/<LawSheet[^>]* title="([^"]+)"/)?.[1]
  assert.equal((source.match(/<h1/g)?.length ?? 0) + (source.match(/<LawSheet/g)?.length ?? 0), 1, `${path}: one H1`)
  return { title, description, h1 }
}
const heads = paths.map(path => ({ path, ...head(path) }))
for (const field of ['title', 'description', 'h1']) {
  for (const h of heads) assert.ok(h[field], `${h.path} has no ${field}`)
  assert.equal(new Set(heads.map(h => h[field])).size, heads.length, `two pages share a ${field}`)
}
for (const h of heads) {
  assert.ok(h.title.length <= 70, `${h.path}: the title has ${h.title.length} characters`)
  assert.ok(h.description.length >= 70 && h.description.length <= 200, `${h.path}: the description has ${h.description.length} characters`)
}

// ── Open for Google: "noindex" stands in the sign-in pages and the error page only ──
const sources = filesIn('app')
assert.deepEqual(sorted(sources.filter(file => /noindex/i.test(code(file)))), sorted(['app/error.vue', ...ACCOUNT.map(fileOf)]))
assert.deepEqual(sources.filter(file => /googlebot/i.test(code(file))), [])

// ── Cache rules: every public page by name, nothing else ──
const today = await config()
const cached = Object.entries(today.routeRules).filter(([, rule]) => rule.swr)
assert.deepEqual(sorted(cached.map(([path]) => path)), sorted(paths))
for (const [path, rule] of cached) assert.deepEqual(rule, { swr: 3600, headers: { 'Netlify-Vary': 'query=offer' } }, path)
assert.deepEqual(Object.keys(today.routeRules['/**'].headers), ['X-Frame-Options', 'Content-Security-Policy', 'Referrer-Policy', 'Permissions-Policy'])
assert.equal(today.routeRules['/reset-password'].headers['Referrer-Policy'], 'strict-origin')
assert.ok(!/noindex/i.test(JSON.stringify(today.routeRules)))

// ── robots.txt, one sitemap address, one list behind it ──
const robots = await serve('robots.txt'), index = await serve('sitemap.xml')
assert.deepEqual(robots.body.trim().split('\n'), ['User-agent: *', 'Allow: /', 'Disallow: /dashboard', 'Disallow: /reseller', 'Disallow: /reset-password', 'Disallow: /forgot-password', '', `Sitemap: ${base}/sitemap.xml`])
assert.ok(!fs.existsSync('public/robots.txt') && !fs.existsSync('public/site.webmanifest'), 'a file in public/ would hide the route of the same name')
assert.deepEqual(index.body.match(/<loc>[^<]+<\/loc>/g), [`<loc>${base}/sitemap-pages.xml</loc>`])
assert.match(index.type, /xml/)
const readList = async () => {
  const { body, type } = await serve('sitemap-pages.xml')
  assert.match(type, /xml/)
  const entries = [...body.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>(.*)<\/url>/g)].map(([, loc, date, links]) => ({
    path: loc.slice(base.length), date, links: [...links.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(([, language, href]) => `${language} ${href.slice(base.length)}`),
  }))
  assert.equal(entries.length, body.match(/<url>/g).length, 'every entry was read')
  return entries
}
const list = await readList()
assert.deepEqual(list.map(({ path, date }) => [path, date]), PUBLIC_PAGES.map(({ path, changed }) => [path, changed]))
assert.deepEqual(list.flatMap(u => u.links), [], 'no other language is on the site, so no page names one')

// ── /llms.txt names the same pages ──
const llms = await serve('llms.txt')
for (const path of paths) assert.ok(llms.body.includes(`(${base}${path})`), `${path} is not in llms.txt`)

// ── Links: every one leads to a page of this site, every #place exists, every page is linked ──
const shown = sources.filter(file => file.endsWith('.vue') && !/\/(dashboard|reseller|\[market\])\/|layouts\/(dashboard|reseller)/.test(file))
const places = path => {
  const ids = [...code(fileOf(path)).matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id)
  return new Set(path === '/proxy-settings' ? [...ids, ...DEVICE_GUIDES.map(g => g.id)] : ids)
}
const linked = new Set()
for (const file of shown) {
  for (const [, target] of code(file).matchAll(/\bto(?:="|: '|=")(\/[^"'`]*)["']/g)) {
    const [path, place] = target.split('#')
    linked.add(path)
    if (/^\/(dashboard|reseller)(\/|$)/.test(path) || ACCOUNT.includes(path)) continue
    assert.ok(paths.includes(path), `${file} links to ${target}, which is not a page`)
    if (place) assert.ok(places(path).has(place), `${file} links to ${target}, and there is no such place on the page`)
  }
}
assert.ok(code('app/components/SiteFooter.vue').includes('PUBLIC_PAGES.filter'), 'the footer links every public page from this list')

// ── Buying: the menu and the home page lead to every kind of proxy, the guide names the buttons as the dashboard
// does, every coin has its line, and no page has a price of its own ──
const holds = (file, target) => new RegExp(`["']${target}["'#]`).test(code(file))
assert.ok(code('app/components/SiteHeader.vue').includes("p.column === 'kinds'"), 'the menu takes the kinds of proxy from the list')
for (const p of PUBLIC_PAGES.filter(p => p.column === 'kinds')) {
  assert.match(p.label, /^[^:]+: [^:]+$/, `${p.path}: the menu wants a link text like "its name: the same in everyday words"`)
  assert.ok(holds('app/pages/index.vue', p.path), `the home page does not lead to ${p.path}`)
}
for (const file of ['app/components/SiteHeader.vue', 'app/pages/index.vue', 'app/pages/pricing.vue']) assert.ok(holds(file, '/buy-proxy'), `${file} does not lead to the guide for buying`)
const wordsOf = part => (typeof part === 'string' ? [part] : Object.values(part).flatMap(wordsOf))
const onButtons = new Set(wordsOf(JSON.parse(fs.readFileSync('i18n/locales/en.json', 'utf8'))))
for (const button of ['Balance', 'Card', 'Crypto', 'Create proxy', 'Residential', 'Mobile', 'Datacenter', 'Country', 'City', 'Session mode', 'Rotating', 'Sticky', 'Test proxy settings', 'Host', 'Port', 'Username', 'Password']) {
  assert.ok(onButtons.has(button), `the dashboard does not say "${button}" any more: change the steps on /buy-proxy too`)
  assert.ok(code(fileOf('/buy-proxy')).includes(button), `the steps on /buy-proxy do not name "${button}"`)
}
for (const c of PAY_WITH) if (c.slug !== 'card') assert.match(code(fileOf('/pricing')), new RegExp(`\\b${c.slug}: '`), `/pricing says nothing about ${c.name}`)
for (const path of paths) assert.doesNotMatch(code(fileOf(path)), /\$\d+\.\d\d/, `${path} has a typed price: take it from usePricing()`)
// /pricing, /datacenter-proxy and /rotating-proxy say which kinds the first top-up opens next to each other. Every open
// proxy sets the credit for about one gigabyte aside, at the first step of its prices.
const aside = (...kinds) => kinds.reduce((sum, kind) => sum + LADDERS[kind][0][1], 0)
const withExtra = dollars => dollars * (100 + FACTS.firstTopUpBonusPct) / 100
const all = aside('residential', 'mobile', 'datacenter')
assert.ok(FACTS.minCrypto >= Math.max(...Object.keys(LADDERS).map(kind => aside(kind))), 'the smallest top-up no longer covers a gigabyte of every kind: see /pricing and step 3 on /buy-proxy')
assert.ok(withExtra(FACTS.minCrypto) >= aside('residential', 'datacenter') && withExtra(FACTS.minCrypto) < aside('residential', 'mobile') && withExtra(FACTS.minCard) >= all, 'the first top-up opens other kinds than the pages say: search app/pages for "next to each other"')

// ── What people type stays out of the address bar: no email behind a question mark, and no field with a
// name, which a form sent before the page is ready would write there (the password too) ──
assert.deepEqual(sources.filter(file => /query\.email|query:[^\n]*email|[?&]email=/i.test(code(file))), [])
assert.deepEqual(shown.filter(file => /<(input|textarea|select)\b[^>]*\sname=/.test(code(file))), [])

// ── Nobody else's address: the web addresses in the code belong to this site, to a standard or to a service in use ──
const KNOWN = [
  'proxypal.com', 'api.proxypal.com', 'schema.org', 'www.w3.org', 'www.sitemaps.org', 'nuxt.com',
  'accounts.google.com', 'www.googletagmanager.com', 'challenges.cloudflare.com', 'static.ads-twitter.com',
  'api.ipify.org', // in the test command a customer copies in the dashboard
]
const foreign = new Set()
for (const file of [...sources, ...filesIn('server'), ...filesIn('netlify'), ...filesIn('i18n'), 'nuxt.config.ts']) {
  for (const [, host] of code(file).replace(/(^|\s)\/\/.*$/gm, '$1').matchAll(/https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)) if (!KNOWN.includes(host)) foreign.add(`${host} in ${file}`)
}
// The crawl log sends its lines to one address, from the edge of the network. No page may carry it.
assert.deepEqual([...foreign].filter(where => !where.endsWith(' in netlify/edge-functions/crawl-log.js')), [], 'a web address nobody knows about')

// ── The languages that are written and not switched on ──
assert.deepEqual(LAUNCHED_MARKETS, [], 'English only at launch: switch a language on in launched-markets.ts and change this line')
const native = { file: '/app/pages/[market]/[slug].vue' }, home = { file: '/app/pages/index.vue' }
const pagesBuilt = (cfg) => { const pages = [native, home]; cfg.hooks['pages:extend'](pages); return pages }
assert.deepEqual(pagesBuilt(today), [home], 'the native pages are no route while no language is on')
assert.deepEqual(alternatesOf({ group: 'home' }), [])
for (const path of Object.values(GROUP_EN)) assert.ok(paths.includes(path), `GROUP_EN names ${path}, which is not a page`)

LAUNCHED_MARKETS.push('hu')
const after = await config()
assert.deepEqual(pagesBuilt(after), [native, home])
assert.deepEqual(after.routeRules['/hu/**'], { swr: 3600, headers: { 'Netlify-Vary': 'query=offer' } })
const both = await readList(), hungarian = INTL_PAGES.filter(p => p.market === 'hu')
assert.equal(both.length, paths.length + hungarian.length)
assert.ok(both.every(u => /^\/(?!uz|bn|bg|az|sr)/.test(u.path)), 'only the language that was switched on')
const links = Object.fromEntries(both.map(u => [u.path, u.links]))
const pairs = both.filter(u => u.links.length)
assert.ok(pairs.length >= 2, 'no page has a version in the other language')
for (const u of pairs) {
  const versions = u.links.map(link => link.split(' '))
  assert.ok(versions.some(([, path]) => path === u.path), `${u.path} does not name itself`)
  assert.equal(versions.find(([language]) => language === 'x-default')?.[1], versions.find(([language]) => language === 'en')?.[1])
  for (const [, path] of versions) assert.deepEqual(links[path], u.links, `${u.path} and ${path} name different sets`)
}
LAUNCHED_MARKETS.pop()

console.log(`pages: ${paths.length} public pages, ${linked.size} linked addresses; ${INTL_MARKETS.length} languages written, none switched on`)
