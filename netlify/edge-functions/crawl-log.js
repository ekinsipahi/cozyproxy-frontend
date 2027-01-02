// Which addresses do Googlebot, Bing and the AI assistants ask for? Each of their requests goes as a line to the
// address in CRAWL_REPORT_URL. As long as that is not set, nothing is sent.
//
// - An edge function and not a server middleware, because Netlify's cache answers most pages without the server.
// - It runs for crawlers only (config.header): a visitor's request never passes through it.
// - The crawler does not wait for the report, and if anything here fails, Netlify serves the page as if this file
//   did not exist (onError: 'bypass').
// - The IP goes along so that the other side can tell the real Googlebot from a fake one; it is not stored there.
//
// Check after a deploy: curl -sI -A crawl-log-test https://cozyproxy.com/ | grep -i x-crawl-log
// On Render the shop's own server does this (server/utils/crawl-log.ts).
// Tests: node tests/crawl-log.test.mjs
const SITE = 'cozyproxy'
const TEST_AGENT = 'crawl-log-test' // is told how the report went; nothing is stored

export default async function crawlLog(request, context) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return // no answer from here: Netlify goes on without this file
  const started = Date.now()
  // Passes If-None-Match on, so that crawlers keep getting the short 304 answer for unchanged pages
  const response = await context.next({ sendConditionalRequest: true })
  try {
    const agent = request.headers.get('user-agent') || ''
    const sent = report(hitOf(request, response, context, agent, Date.now() - started))
    if (agent.includes(TEST_AGENT)) {
      const told = new Response(response.body, response)
      told.headers.set('x-crawl-log', await sent)
      return told
    }
    context.waitUntil(sent)
  } catch {
    // the page matters, the log does not
  }
  return response
}

// A one-time link (new password) or the dashboard. Mail programs open such links under a crawler's name (Outlook:
// BingPreview), and what stands behind the "?" is somebody's token, so it is not sent.
const PRIVATE = /^(?:\/[a-z]{2}(?:-[A-Z]{2})?)?\/(?:reset-password|dashboard|reseller)(?:\/|$)/

function hitOf(request, response, context, agent, ms) {
  const url = new URL(request.url)
  const other = url.hostname === `${SITE}.com` ? '' : `//${url.hostname}` // www. or a Netlify preview is not the page itself
  const forwarded = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim()
  return {
    p: (other + url.pathname + (PRIVATE.test(url.pathname) ? '' : url.search)).slice(0, 300),
    s: response.status,
    ua: agent.slice(0, 400),
    ip: request.headers.get('cf-connecting-ip') || forwarded || context.ip || '',
    ms,
    c: response.headers.get('content-type') || '',
    x: /noindex/i.test(response.headers.get('x-robots-tag') || ''),
    t: Date.now() / 1000,
  }
}

// Never throws. Returns what the report page answered, for the test agent.
async function report(hit) {
  try {
    const to = globalThis.Netlify?.env?.get('CRAWL_REPORT_URL')
    if (!to) return 'off'
    const headers = { 'content-type': 'application/json' }
    const key = globalThis.Netlify?.env?.get('CRAWL_KEY') // empty unless the other side wants one
    if (key) headers['x-crawl-key'] = key
    const answer = await fetch(to, {
      method: 'POST', headers, body: JSON.stringify({ site: SITE, hits: [hit] }), signal: AbortSignal.timeout(8000),
    })
    return `${answer.status} ${(await answer.text()).replace(/[^\x20-\x7e]/g, '').slice(0, 200)}`
  } catch (error) {
    return `failed ${error?.name || ''}`
  }
}

export const config = {
  path: '/*',
  // Styles, code and pictures are left out: they would only multiply the calls. So is /api/*: the home page asks
  // there for the visitor's address, and that is no look at a page
  excludedPath: ['/_nuxt/*', '/api/*', '/*.js', '/*.css', '/*.png', '/*.jpg', '/*.jpeg', '/*.webp', '/*.svg', '/*.ico', '/*.woff2'],
  // No `method` here: Netlify's list has no HEAD, and one unknown word stops the whole release (2026-12-23, twice)
  header: {
    'user-agent':
      '^.*([Gg]ooglebot|GoogleOther|Google-|-Google|[Bb]ingbot|BingPreview|adidxbot|msnbot|OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|meta-external|Applebot|Amazonbot|Bytespider|CCBot|YandexBot|YandexMobileBot|YandexImages|YandexRenderResourcesBot|DuckDuckBot|DuckAssistBot|Baiduspider|PetalBot|SeznamBot|crawl-log-test).*$',
  },
  onError: 'bypass',
}
