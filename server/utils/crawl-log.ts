/**
 * Which pages do Googlebot, Bing and the AI assistants look at? Every look goes as one line to the
 * address in CRAWL_REPORT_URL, if there is one. What people do is never written down.
 *
 *  - Nobody waits for it: the line leaves when the crawler already has its page.
 *  - If the other side is slow or gone, some lines are lost, and that is all that happens.
 *  - The line carries the crawler's address, because only the address tells the real Googlebot from
 *    somebody who calls himself Googlebot. The other side looks and does not keep it.
 *
 * To see whether it works: curl -sI -A crawl-log-test https://cozyproxy.com/ | grep -i x-crawl-log
 */
import type { IncomingMessage, ServerResponse } from 'node:http'

const SHOP = 'cozyproxy'
export const TEST_AGENT = 'crawl-log-test' // gets the answer of the other side in a header; nothing is kept

const CRAWLER = /[Gg]ooglebot|GoogleOther|Google-|-Google|[Bb]ingbot|BingPreview|adidxbot|msnbot|OAI-SearchBot|ChatGPT-User|GPTBot|PerplexityBot|Perplexity-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|meta-external|Applebot|Amazonbot|Bytespider|CCBot|YandexBot|YandexMobileBot|YandexImages|YandexRenderResourcesBot|DuckDuckBot|DuckAssistBot|Baiduspider|PetalBot|SeznamBot|crawl-log-test/
// Files are not pages, and neither is what a page's own script asks for (/api/whoami)
const NOT_A_PAGE = /^\/(?:_nuxt|__nuxt|api|fonts)|\.(?:js|css|png|jpe?g|webp|svg|ico|woff2)$/
// Links out of a mail (new password) and the panels: what stands behind the "?" there belongs to one
// person. Mail programs open such links too, and Outlook does it as "BingPreview", so it is cut off.
const PRIVATE = /^(?:\/[a-z]{2}(?:-[A-Z]{2})?)?\/(?:reset-password|dashboard|reseller)(?:\/|$)/

/** A crawler, looking at a page? (To make the 404 page the server visits itself. Nobody is connected then.) */
export function isCrawl(req: IncomingMessage): boolean {
  return (req.method === 'GET' || req.method === 'HEAD') && !!req.socket?.remoteAddress
    && CRAWLER.test(req.headers['user-agent'] || '') && !NOT_A_PAGE.test((req.url || '/').split('?')[0]!)
}

/** One line. `asked`: the address the crawler asked for. `ms`: how long it took until it had the answer. */
export function hitOf(req: IncomingMessage, res: ServerResponse, asked: string, ms: number) {
  const cut = asked.indexOf('?')
  const path = cut < 0 ? asked : asked.slice(0, cut)
  const host = String(req.headers.host || '').split(':')[0]!.toLowerCase()
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0]!.trim()
  return {
    // under another name (www., onrender.com) it is not the page itself
    p: ((host === `${SHOP}.com` ? '' : `//${host}`) + path + (cut < 0 || PRIVATE.test(path) ? '' : asked.slice(cut))).slice(0, 300),
    s: res.statusCode,
    ua: String(req.headers['user-agent'] || '').slice(0, 400),
    ip: String(req.headers['cf-connecting-ip'] || '').trim() || forwarded || String(req.socket?.remoteAddress || '').replace(/^::ffff:/i, ''),
    ms,
    c: String(res.getHeader('content-type') || ''),
    x: /noindex/i.test(String(res.getHeader('x-robots-tag') || '')),
    t: Date.now() / 1000,
  }
}

let waiting = 0

/** Sends the line. Never throws; gives back the answer, for the test agent. */
export async function report(hit: ReturnType<typeof hitOf>): Promise<string> {
  const to = process.env.CRAWL_REPORT_URL
  if (!to) return 'off'
  if (waiting >= 50) return 'left out, too many lines are waiting'
  waiting++
  try {
    const headers: Record<string, string> = { 'content-type': 'application/json' }
    if (process.env.CRAWL_KEY) headers['x-crawl-key'] = process.env.CRAWL_KEY // empty unless the other side wants one
    const answer = await fetch(to, {
      method: 'POST', headers, body: JSON.stringify({ site: SHOP, hits: [hit] }), signal: AbortSignal.timeout(8000),
    })
    return `${answer.status} ${(await answer.text()).replace(/[^\x20-\x7e]/g, '').slice(0, 200)}`
  } catch (error) {
    return `failed ${(error as Error)?.name || ''}`
  } finally {
    waiting--
  }
}
