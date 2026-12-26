/** Hooks the crawl log (server/utils/crawl-log.ts) into the server. Requests of people are not touched. */
import { TEST_AGENT, hitOf, isCrawl, report } from '../utils/crawl-log'

export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('request', (event) => {
    const { req, res } = event.node
    if (!isCrawl(req)) return
    const started = Date.now()
    const asked = req.url || '/'
    if (String(req.headers['user-agent']).includes(TEST_AGENT)) event.context.crawlTest = () => report(hitOf(req, res, asked, Date.now() - started))
    else res.once('finish', () => { void report(hitOf(req, res, asked, Date.now() - started)) })
  })
  // Only the test agent waits: it wants to read the answer
  nitro.hooks.hook('beforeResponse', async (event) => {
    if (event.context.crawlTest) event.node.res.setHeader('x-crawl-log', await event.context.crawlTest())
  })
})
