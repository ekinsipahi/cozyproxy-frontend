// The way of an API call: browser → /api/… on this site → the backend. A played backend shows what goes along and
// what stays here, and that no answer and no built file gives away where the backend lives.
//   node tests/relay.test.mjs      (Node 22.18 or newer, no packages)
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

const listen = server => new Promise(done => server.listen(0, '127.0.0.1', () => done(server.address().port)))
const read = async (stream) => { const parts = []; for await (const part of stream) parts.push(part); return Buffer.concat(parts) }

// ── The backend ──
let got, plays = (req, res) => { res.setHeader('content-type', 'application/json'); res.end('{"ok":true}') }
const backend = http.createServer(async (req, res) => { got = { method: req.method, url: req.url, headers: req.headers, body: String(await read(req)) }; plays(req, res) })
const home = `http://127.0.0.1:${await listen(backend)}`
const builtFor = process.env.BACKEND_API // where this copy really asks, before the stand-in takes over
process.env.BACKEND_API = `${home}/api`
process.env.NUXT_PUBLIC_SITE_URL = 'https://this-shop.example'
delete process.env.RELAY_KEY

// ── The site, with what Nitro hands to the file ──
let onNetlify = false
Object.assign(globalThis, {
  defineEventHandler: handler => handler, useRuntimeConfig: () => ({ onNetlify, backendApi: '', public: { siteUrl: 'https://this-shop.example' } }),
  getRequestHeaders: event => event.node.req.headers,
  getHeader: (event, name) => event.node.req.headers[name], setHeader: (event, name, value) => event.node.res.setHeader(name, value),
  setResponseStatus: (event, status) => { event.node.res.statusCode = status }, readRawBody: event => read(event.node.req),
})
const { default: relay } = await import('../server/api/[...path].ts')
const site = await listen(http.createServer(async (req, res) => {
  const out = await relay({ node: { req, res }, path: req.url, method: req.method })
  res.end(Buffer.isBuffer(out) || out === null ? out ?? '' : JSON.stringify(out))
}))
async function ask(path, { method = 'GET', headers = {}, body } = {}) {
  got = null
  const res = await new Promise((done, failed) => http.request({ port: site, path, method, headers }, done).on('error', failed).end(body))
  return { status: res.statusCode, headers: res.headers, text: String(await read(res)) }
}

// ── What goes along ──
let r = await ask('/api/auth/login/?next=%2Fa&x=1', {
  method: 'POST', body: '{"a":"ü"}',
  headers: { 'content-type': 'application/json', authorization: 'Bearer t', cookie: 'secret=1', 'cf-connecting-ip': '203.0.113.9', 'x-visitor-ip': '1.1.1.1', 'x-relay-key': 'guess', origin: 'https://somebody.example' },
})
assert.equal(r.status, 200)
assert.equal(r.text, '{"ok":true}')
assert.deepEqual([got.method, got.url, got.body], ['POST', '/api/auth/login/?next=%2Fa&x=1', '{"a":"ü"}'])
assert.equal(got.headers.authorization, 'Bearer t')
assert.equal(got.headers.origin, 'https://this-shop.example', 'the backend picks the shop by this')
for (const name of ['cookie', 'cf-connecting-ip', 'x-visitor-ip', 'x-relay-key']) assert.equal(got.headers[name], undefined, `${name} is not passed on without the key`)
process.env.RELAY_KEY = 'k'
await ask('/api/billing/proxy-types/', { headers: { 'cf-connecting-ip': '203.0.113.9', 'x-visitor-ip': '1.1.1.1' } })
assert.deepEqual([got.headers['x-relay-key'], got.headers['x-visitor-ip']], ['k', '203.0.113.9'], 'the address Cloudflare names, never one the visitor claims')

// ── Settings that arrive as 'https\://…' or with a slash at the end mean the same address ──
const [straight, own] = [process.env.BACKEND_API, process.env.NUXT_PUBLIC_SITE_URL]
process.env.BACKEND_API = ` ${straight.replaceAll(':', '\\:')}/`
process.env.NUXT_PUBLIC_SITE_URL = '"https\\://this-shop.example/"'
assert.equal((await ask('/api/auth/me/')).status, 200)
assert.deepEqual([got.url, got.headers.origin], ['/api/auth/me/', 'https://this-shop.example'])
process.env.BACKEND_API = straight
process.env.NUXT_PUBLIC_SITE_URL = own

onNetlify = true
const named = async headers => { await ask('/api/billing/proxy-types/', { headers }); return got.headers['x-visitor-ip'] }
assert.equal(await named({ 'x-nf-client-connection-ip': '172.70.1.2', 'cf-connecting-ip': '203.0.113.9' }), '203.0.113.9', 'behind Cloudflare')
assert.equal(await named({ 'x-nf-client-connection-ip': '2606:4700:10::1', 'cf-connecting-ip': '2001:db8::9' }), '2001:db8::9')
assert.equal(await named({ 'x-nf-client-connection-ip': '198.51.100.7', 'cf-connecting-ip': '203.0.113.9' }), '198.51.100.7', 'past Cloudflare nobody picks his own address')
assert.equal(await named({ 'x-nf-client-connection-ip': '198.51.100.7' }), '198.51.100.7')
assert.equal(await named({ 'cf-connecting-ip': '203.0.113.9' }), undefined)
onNetlify = false

// ── What does not get through ──
for (const path of ['/api/', '/api/admin/', '/api/../admin/login/', '/api/%2e%2e/admin/', '/admin/', '//somewhere.example/api/auth/login/x', '/api/tools/ip/', '/api/payments/stripe/webhook/', '/api/payments/nowpayments/ipn/']) {
  r = await ask(path)
  if (path.startsWith('//')) assert.ok(!got || got.url.startsWith('/api/auth/'), path) // the host in it is ignored
  else assert.deepEqual([r.status, got], [404, null], path)
}
r = await ask('/api/support/tickets/', { method: 'POST', body: 'x'.repeat(1_000_001) })
assert.deepEqual([r.status, got], [413, null])

// ── What comes back ──
const port = home.split(':').pop()
const silent = (answer) => assert.ok(!JSON.stringify([answer.headers, answer.text]).includes(port), 'the answer names the backend')
plays = (req, res) => { res.writeHead(429, { 'content-type': 'application/json', 'retry-after': '30', 'set-cookie': 'a=1', server: 'x', 'access-control-allow-origin': home, link: `<${home}>` }); res.end('{"detail":"slow"}') }
r = await ask('/api/auth/login/')
assert.deepEqual([r.status, r.headers['retry-after'], r.text], [429, '30', '{"detail":"slow"}'])
for (const name of ['set-cookie', 'server', 'link', 'access-control-allow-origin']) assert.equal(r.headers[name], undefined, name)
assert.deepEqual([r.headers['cache-control'], r.headers['x-robots-tag']], ['no-store', 'noindex'])
plays = (req, res) => { res.writeHead(301, { location: `${home}/api/auth/me/?a=1` }); res.end() }
r = await ask('/api/auth/me')
assert.deepEqual([r.status, r.headers.location], [301, '/api/auth/me/?a=1'])
silent(r)
plays = (req, res) => { res.writeHead(204); res.end() }
assert.equal((await ask('/api/keys/1/', { method: 'DELETE' })).status, 204)
const { error } = console; let logged = ''
console.error = (...parts) => { logged = parts.join(' ') }
backend.closeAllConnections(); await new Promise(done => backend.close(done))
r = await ask('/api/auth/me/')
console.error = error
assert.equal(r.status, 502)
assert.match(logged, /\[api\] GET \/api\/auth\/me\//)
silent(r)

// ── Nothing a visitor can load says where the backend lives ──
const walk = dir => fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true, recursive: true }).filter(f => f.isFile()).map(f => `${f.parentPath}/${f.name}`) : []
const servedFiles = [...walk('public'), ...walk('.output/public'), ...walk('dist')].filter(file => /\.(js|css|json|html|txt|xml|svg|webmanifest|map)$/.test(file))
const domain = builtFor && new URL(builtFor).hostname.replace(/^.*?([^.]+\.[^.]+)$/, '$1')
if (domain && domain !== 'localhost') for (const file of servedFiles) assert.ok(!fs.readFileSync(file, 'utf8').includes(domain), `${file} says where the backend lives`)
assert.deepEqual([...walk('.output/public'), ...walk('dist')].filter(file => file.endsWith('.map')), [], 'source maps are served')

console.log(`relay: what goes along, what stays, what comes back; ${servedFiles.length} files a visitor can load`)
process.exit(0)
