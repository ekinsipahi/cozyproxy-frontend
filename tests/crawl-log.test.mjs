// The crawl log (netlify/edge-functions/crawl-log.js): it reports a crawler's request, never changes the page,
// never makes the crawler wait and never breaks anything when the report cannot be sent.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import crawlLog, { config } from '../netlify/edge-functions/crawl-log.js'

const site = fs.readFileSync('netlify/edge-functions/crawl-log.js', 'utf8').match(/SITE = '(\w+)'/)[1]
const GOOGLE = 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'

// what Netlify would hand over from the settings of the site
const LINES_TO = 'https://reports.example/look/'
const typedIn = new Map([['CRAWL_REPORT_URL', LINES_TO]])
globalThis.Netlify = { env: { get: name => typedIn.get(name) } }

async function run({ agent = GOOGLE, headers = {}, url = `https://${site}.com/buy-proxies?a=1`, page, answer } = {}) {
  const calls = [], waiting = []
  globalThis.fetch = async (to, init) => { calls.push({ to, init }); return answer ? answer() : new Response('{"ok":true,"n":1}') }
  const origin = page || new Response('<html>', { headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'googlebot: noindex' } })
  const request = new Request(url, { headers: { 'user-agent': agent, ...headers } })
  const nexts = []
  const response = await crawlLog(request, { ip: '192.0.2.7', next: async options => { nexts.push(options); return origin }, waitUntil: promise => waiting.push(promise) })
  return { calls, waiting, origin, response, nexts, hit: calls[0] && JSON.parse(calls[0].init.body).hits[0], body: calls[0] && JSON.parse(calls[0].init.body) }
}

// A crawler gets the page itself, untouched; the report goes out behind it
let r = await run({ headers: { 'cf-connecting-ip': '66.249.66.1', 'x-forwarded-for': '192.0.2.9, 10.0.0.1' } })
assert.equal(r.response, r.origin, 'the page is returned as it came')
assert.deepEqual(r.nexts, [{ sendConditionalRequest: true }])
assert.equal(r.waiting.length, 1, 'the report runs after the answer')
assert.equal(r.calls[0].to, LINES_TO)
assert.equal(r.body.site, site)
assert.deepEqual({ ...r.hit, ms: 0, t: 0 }, { p: '/buy-proxies?a=1', s: 200, ua: GOOGLE, ip: '66.249.66.1', ms: 0, c: 'text/html; charset=utf-8', x: true, t: 0 })
assert.ok(Math.abs(r.hit.t - Date.now() / 1000) < 5)

// Where the IP comes from when Cloudflare does not name it
assert.equal((await run({ headers: { 'x-forwarded-for': '66.249.66.2, 10.0.0.1' } })).hit.ip, '66.249.66.2')
assert.equal((await run()).hit.ip, '192.0.2.7')

// Another name of the site is not the page itself
assert.equal((await run({ url: `https://www.${site}.com/buy-proxies` })).hit.p, `//www.${site}.com/buy-proxies`)

// Open page, redirect, 304
assert.equal((await run({ page: new Response('ok', { headers: { 'content-type': 'text/html' } }) })).hit.x, false)
r = await run({ page: new Response(null, { status: 301, headers: { location: '/isp-proxies' } }) })
assert.deepEqual([r.hit.s, r.response.status, r.response.headers.get('location')], [301, 301, '/isp-proxies'])
assert.equal((await run({ page: new Response(null, { status: 304 }) })).response.status, 304)

// The report cannot be sent: the page still comes, and nothing is thrown later
for (const answer of [() => { throw new TypeError('network') }, () => new Response('no', { status: 500 })]) {
  r = await run({ answer })
  assert.equal(r.response, r.origin)
  await Promise.all(r.waiting)
}

// The test agent is told how it went
r = await run({ agent: 'crawl-log-test' })
assert.equal(r.response.headers.get('x-crawl-log'), '200 {"ok":true,"n":1}')
assert.equal(await r.response.text(), '<html>')
assert.equal(r.waiting.length, 0)
assert.match((await run({ agent: 'crawl-log-test', answer: () => { throw new TypeError('x') } })).response.headers.get('x-crawl-log'), /^failed TypeError/)

// Nobody wants the lines: then none are written, and the page comes all the same
typedIn.clear()
r = await run({ agent: 'crawl-log-test' })
assert.equal(r.calls.length, 0)
assert.equal(r.response.headers.get('x-crawl-log'), 'off')
typedIn.set('CRAWL_REPORT_URL', LINES_TO)

// Tokens in private links stay here
for (const [path, sent] of [['/reset-password?uid=MQ&token=secret', '/reset-password'], ['/zh-TW/reset-password?token=secret', '/zh-TW/reset-password'],
  ['/dashboard/proxy/1?k=secret', '/dashboard/proxy/1'], ['/?utm_source=chatgpt.com', '/?utm_source=chatgpt.com']]) {
  assert.equal((await run({ url: `https://${site}.com${path}` })).hit.p, sent)
}

// A form sent by a crawler is not a look at a page: nothing is reported, and Netlify answers without this file
{
  let asked = 0
  globalThis.fetch = async () => { asked++; return new Response('') }
  const answer = await crawlLog(new Request(`https://${site}.com/`, { method: 'POST', headers: { 'user-agent': GOOGLE } }), { next: async () => { asked++ }, waitUntil: () => asked++ })
  assert.deepEqual([answer, asked], [undefined, 0])
}

// Netlify stops the whole release when a word in `config` is not on its list (its edge-bundler: validation/manifest/schema.js)
assert.ok([config.method ?? []].flat().every(method => ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'].includes(method)))
assert.equal(config.onError, 'bypass')
assert.equal(site, 'cozyproxy')
assert.ok(config.excludedPath.includes('/api/*'), 'the address check of the home page is not a look at a page')

// Who is logged: crawlers, not people
const pattern = new RegExp(config.header['user-agent'])
for (const agent of [GOOGLE, 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)', 'Googlebot-Image/1.0', 'GoogleOther', 'Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)',
  'AdsBot-Google (+http://www.google.com/adsbot.html)', 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)', 'Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)',
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot', 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot',
  'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_5) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1.1 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)',
  'Mozilla/5.0 (compatible; DuckDuckBot-Https/1.1; https://duckduckgo.com/duckduckbot)', 'crawl-log-test']) assert.ok(pattern.test(agent), agent)
for (const agent of ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36',
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/370.0.7 Mobile/15E148 Safari/604.1',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 YaBrowser/25.8.0 Yowser/2.5 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15 Ddg/18.5',
  'Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)', '']) assert.ok(!pattern.test(agent), agent || '(empty)')

console.log('crawl log: all checks passed')
