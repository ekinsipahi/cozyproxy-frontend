// What the shop's server does besides pages: the crawl log, one kept copy per page, the address and place of a
// visitor. And render.yaml, held against the files it speaks of.
//   node tests/server.test.mjs      (Node 22.18 or newer, no packages)
import assert from 'node:assert/strict'
import fs from 'node:fs'
import http from 'node:http'
import { registerHooks } from 'node:module'

// The server's files name each other without ".ts", as Nuxt allows. Node has to be told.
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
const { TEST_AGENT, isCrawl } = await import('../server/utils/crawl-log.ts')

const SHOP = 'cozyproxy'
const LINES_TO = 'https://reports.example/look/'
process.env.CRAWL_REPORT_URL = LINES_TO
const CACHED = new Set(['/', '/pricing'])
const GOOGLE = 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'

// What Nitro hands to these files
const pathOf = event => event.path.split('?')[0].replace(/(.)\/+$/, '$1')
Object.assign(globalThis, {
  defineNitroPlugin: plugin => plugin, defineEventHandler: handler => handler, getRouteRules: event => ({ cache: CACHED.has(pathOf(event)) }),
  getRequestHeaders: event => event.node.req.headers, setHeader: (event, name, value) => event.node.res.setHeader(name, value),
})
const { default: crawlLog } = await import('../server/plugins/crawl-log.ts')
const { default: ownServer } = await import('../server/plugins/own-server.ts')
const { default: whoami } = await import('../server/api/whoami.get.ts')

// A real server with the two plugins; `answer` plays the page
const hooks = { request: [], beforeResponse: [] }
for (const plugin of [crawlLog, ownServer]) plugin({ hooks: { hook: (name, run) => hooks[name].push(run) } })
let answer, last
const server = http.createServer(async (req, res) => {
  const event = { node: { req, res }, path: decodeURI(req.url), context: {} }
  req.originalUrl = req.url
  for (const run of hooks.request) await run(event)
  answer(event)
  for (const run of hooks.beforeResponse) await run(event)
  last = event
  res.end('page')
})
await new Promise(done => server.listen(0, '127.0.0.1', done))
const page = ({ node: { res } }) => res.setHeader('content-type', 'text/html; charset=utf-8')

// The collector: the reports land here instead of on the network
let reports = [], reply = () => new Response('{"ok":true,"n":1}')
globalThis.fetch = async (to, init) => { reports.push({ to, init, ...JSON.parse(init.body) }); return reply() }

async function ask(path, { agent = GOOGLE, method = 'GET', headers = {}, shows = page } = {}) {
  reports = []; answer = shows
  const response = await new Promise((done, failed) => http.request({ port: server.address().port, path, method, headers: { host: `${SHOP}.com`, 'user-agent': agent, ...headers } }, done).on('error', failed).end())
  response.resume()
  await new Promise(done => response.on('end', done))
  await new Promise(done => setTimeout(done, 15)) // the report leaves after the answer
  return { response, hit: reports[0]?.hits[0] }
}

// ── The crawl log ──
let r = await ask('/buy-proxy?a=1', { headers: { 'cf-connecting-ip': '66.249.66.1', 'x-forwarded-for': '192.0.2.9, 10.0.0.1' }, shows: (event) => { page(event); event.node.res.setHeader('X-Robots-Tag', 'googlebot: noindex') } })
assert.equal(reports.length, 1)
assert.equal(reports[0].to, LINES_TO)
assert.equal(reports[0].site, SHOP)
assert.deepEqual({ ...r.hit, ms: 0, t: 0 }, { p: '/buy-proxy?a=1', s: 200, ua: GOOGLE, ip: '66.249.66.1', ms: 0, c: 'text/html; charset=utf-8', x: true, t: 0 })
assert.ok(Math.abs(r.hit.t - Date.now() / 1000) < 5 && r.hit.ms >= 0)
assert.equal(r.response.headers['x-crawl-log'], undefined, 'a crawler is not told')

// Where the IP comes from when Cloudflare does not name it
assert.equal((await ask('/', { headers: { 'x-forwarded-for': '66.249.66.2, 10.0.0.1' } })).hit.ip, '66.249.66.2')
assert.equal((await ask('/')).hit.ip, '127.0.0.1')

// Another name of the shop is not the page itself; statuses arrive as they were sent; a page of the shared copy keeps its question mark in the report
assert.equal((await ask('/pricing', { headers: { host: `${SHOP}.onrender.com` } })).hit.p, `//${SHOP}.onrender.com/pricing`)
assert.equal((await ask('/old', { shows: ({ node: { res } }) => { res.statusCode = 301; res.setHeader('location', '/pricing') } })).hit.s, 301)
assert.equal((await ask('/nothing', { shows: ({ node: { res } }) => { res.statusCode = 404 } })).hit.s, 404)
assert.equal((await ask('/?utm_source=chatgpt.com')).hit.p, '/?utm_source=chatgpt.com')

// Tokens in private links stay here
for (const [path, sent] of [['/reset-password?uid=MQ&token=secret', '/reset-password'], ['/zh-TW/reset-password?token=secret', '/zh-TW/reset-password'],
  ['/dashboard/proxy/1?k=secret', '/dashboard/proxy/1'], ['/reseller?k=secret', '/reseller']]) assert.equal((await ask(path)).hit.p, sent)

// The collector is away or says no: the page still comes, and nothing is thrown later
for (const trouble of [() => { throw new TypeError('network') }, () => new Response('no', { status: 500 })]) {
  reply = trouble
  assert.equal((await ask('/')).response.statusCode, 200)
}
reply = () => new Response('{"ok":true,"n":1}')

// The test agent is told how it went, and nothing is sent a second time
r = await ask('/', { agent: TEST_AGENT })
assert.equal(r.response.headers['x-crawl-log'], '200 {"ok":true,"n":1}')
assert.equal(reports.length, 1)
reply = () => { throw new TypeError('x') }
assert.match((await ask('/', { agent: TEST_AGENT })).response.headers['x-crawl-log'], /^failed TypeError/)
reply = () => new Response('')

// No address for the reports: nobody is told anything, and the page comes as always
delete process.env.CRAWL_REPORT_URL
r = await ask('/', { agent: TEST_AGENT })
assert.deepEqual([reports.length, r.response.statusCode, r.response.headers['x-crawl-log']], [0, 200, 'off'])
process.env.CRAWL_REPORT_URL = LINES_TO

// Neither forms nor files nor calls of the scripts are a look at a page
for (const [path, method] of [['/', 'POST'], ['/_nuxt/entry.js', 'GET'], ['/og.png', 'GET'], ['/fonts/plex-sans-latin.woff2', 'GET'], ['/api/whoami', 'GET'], ['/__nuxt_error?url=/x', 'GET']]) {
  await ask(path, { method })
  assert.equal(reports.length, 0, `${method} ${path}`)
}
for (const path of ['/robots.txt', '/sitemap.xml', '/llms.txt', '/pricing']) assert.ok((await ask(path)).hit, path)
// The server asking itself for the 404 page: no connection, no visitor
assert.equal(isCrawl({ method: 'GET', url: '/x', socket: {}, headers: { 'user-agent': GOOGLE } }), false)

// Who is logged: crawlers, not people
const seen = agent => isCrawl({ method: 'GET', url: '/', socket: { remoteAddress: '192.0.2.1' }, headers: { 'user-agent': agent } })
for (const agent of [GOOGLE, 'Googlebot-Image/1.0', 'GoogleOther', 'Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)', 'AdsBot-Google (+http://www.google.com/adsbot.html)',
  'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)', 'Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)',
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot',
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)', 'Mozilla/5.0 (compatible; DuckDuckBot-Https/1.1; https://duckduckgo.com/duckduckbot)', TEST_AGENT]) assert.ok(seen(agent), agent)
for (const agent of ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/370.0.7 Mobile/15E148 Safari/604.1',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 YaBrowser/25.8.0 Yowser/2.5 Safari/537.36',
  'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)', 'Render/1.0', '']) assert.ok(!seen(agent), agent || '(empty)')

// ── One copy of a public page, whatever its address carries. Other pages keep theirs ──
for (const [path, kept] of [['/pricing?utm_source=x', '/pricing'], ['/pricing/', '/pricing'], ['/pricin%67/?a=1', '/pricing'], ['/?ref=abc', '/'], ['/register?plan=1', '/register?plan=1']]) {
  await ask(path, { agent: 'a person' })
  assert.equal(last.node.req.originalUrl, kept, path)
}

// ── Render's own name of the service stays out of the search engines, the domain never does ──
assert.equal((await ask('/', { headers: { host: `${SHOP}.onrender.com` } })).response.headers['x-robots-tag'], 'noindex')
for (const host of [`${SHOP}.com`, `www.${SHOP}.com`, 'onrender.com.example.org']) assert.equal((await ask('/', { headers: { host } })).response.headers['x-robots-tag'], undefined, host)

// ── Connections stay open longer than Render keeps them ──
assert.ok(server.keepAliveTimeout === 120_000 && server.headersTimeout > server.keepAliveTimeout)

// ── The visitor's address and the place it stands for ──
const who = (headers, remoteAddress = '::ffff:127.0.0.1') => { const sent = {}; return { ...whoami({ node: { req: { headers, socket: { remoteAddress } }, res: { setHeader: (name, value) => { sent[name] = value } } } }), sent } }
const latin = text => Buffer.from(text, 'utf8').toString('latin1') // how a name arrives in a header
const nowhere = { region: '', city: '', zone: '', sent: { 'X-Robots-Tag': 'noindex', 'Cache-Control': 'private, no-store' } }
assert.deepEqual(who({ 'cf-connecting-ip': '203.0.113.9', 'cf-ipcountry': 'fr', 'x-forwarded-for': '192.0.2.1, 10.0.0.1' }), { ip: '203.0.113.9', version: 4, country: 'FR', ...nowhere })
const place = { region: 'São Paulo', city: 'Guarujá', zone: 'America/Sao_Paulo' }
for (const names of [['cf-region', 'cf-ipcity', 'cf-timezone'], ['x-visitor-region', 'x-visitor-city', 'x-visitor-zone']]) {
  assert.deepEqual(who({ 'cf-connecting-ip': '2001:db8::7', 'cf-ipcountry': 'BR', ...Object.fromEntries(names.map((name, i) => [name, latin(Object.values(place)[i])])) }), { ip: '2001:db8::7', version: 6, country: 'BR', ...place, sent: nowhere.sent }, names[0])
}
assert.equal(who({ 'x-visitor-city': 'Lyon', 'cf-ipcity': 'Ashburn' }).city, 'Lyon', 'our own rule wins')
assert.deepEqual([who({ 'x-forwarded-for': '2001:db8::1, 10.0.0.1' }).ip, who({}).ip, who({ 'cf-connecting-ip': '<b>' }).ip], ['2001:db8::1', '127.0.0.1', ''])
assert.deepEqual([who({ 'cf-ipcity': '<script>x' }).city, who({ 'cf-timezone': 'here' }).zone], ['scriptx', ''])
for (const country of ['XX', 'T1', '', '<b>']) assert.equal(who({ 'cf-ipcountry': country }).country, '', country)

// ── render.yaml: what it starts, reads and asks for exists ──
const read = file => fs.readFileSync(file, 'utf8')
const render = read('render.yaml')
const line = name => render.match(new RegExp(`^    ${name}: ([^#\\n]+)`, 'm'))?.[1].trim()
const { scripts } = JSON.parse(read('package.json'))
assert.equal(line('buildCommand'), 'npm ci && npm run build')
assert.ok(scripts.build && scripts.start === line('startCommand'), 'package.json and render.yaml start the same thing')
assert.match(read('nuxt.config.ts'), /preset: ON_NETLIFY \? 'netlify' : 'node-server'/)
assert.equal(line('healthCheckPath'), '/robots.txt')
assert.match(read('.node-version'), /^24\.\d+\.\d+\n$/)
assert.match(render, new RegExp(`domains:[^\\n]*\\n      - ${SHOP}\\.com\\n`))
const asked = [...render.matchAll(/- key: (\w+)/g)].map(([, name]) => name).filter(name => name !== 'HOST')
const explained = [...read('.env.example').matchAll(/^(\w+)=/gm)].map(([, name]) => name)
assert.deepEqual(asked.filter(name => !explained.includes(name)), [], '.env.example explains every name in render.yaml')
// ── netlify.toml: the same shop on the other host ──
const toml = read('netlify.toml')
assert.ok(toml.includes('command = "npm run build"') && toml.includes('publish = "dist"'))
assert.equal(toml.match(/NUXT_PUBLIC_SITE_URL = "([^"]+)"/)?.[1], render.match(/key: NUXT_PUBLIC_SITE_URL\n\s+value: (\S+)/)?.[1], 'one address of the site on both hosts')
// Where the backend lives is typed in on the host. This repository does not say it.
assert.match(render, /key: BACKEND_API[^\n]*\n\s+sync: false/)
assert.ok(!/BACKEND_API = /.test(toml))
for (const name of asked) assert.ok(toml.includes(name), `netlify.toml does not speak of ${name}`)

server.closeAllConnections(); server.close()
console.log('server: crawl log, shared copies, visitor address and render.yaml, all checks passed')
