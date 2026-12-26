/**
 * Three small jobs of a shop that answers from a server of its own (Render).
 *
 *  - One copy for everybody. The server keeps a finished page for an hour and finds it again by its
 *    address. With "?utm_source=…" or a slash at the end the same page would be kept again and again
 *    until the memory is full, so it is always looked up under the plain address. The copy itself
 *    says nothing about who came first (app/plugins/shared-copy.server.ts).
 *  - One name for search engines. Render also shows the shop under a name of its own
 *    (….onrender.com); pages opened there say "noindex". LAUNCH.md, step 4, switches that name off.
 *  - Patience. Render leaves its lines to us open for the next visitor, while Node hangs up after a
 *    few quiet seconds. Whoever comes in at that moment would see an error 502.
 */
import { subscribe, unsubscribe } from 'node:diagnostics_channel'
import type { Server } from 'node:http'

export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('request', (event) => {
    const { req, res } = event.node
    if (getRouteRules(event).cache) req.originalUrl = event.path.split('?')[0]!.replace(/(.)\/+$/, '$1')
    if (/\.onrender\.com(:\d+)?$/i.test(req.headers.host || '')) res.setHeader('X-Robots-Tag', 'noindex')
  })

  // The server does not exist yet when this file runs; its first visitor brings it along
  const firstVisitor = (message: unknown) => {
    const { server } = message as { server: Server }
    server.keepAliveTimeout = 120_000
    server.headersTimeout = 125_000
    unsubscribe('http.server.request.start', firstVisitor)
  }
  subscribe('http.server.request.start', firstVisitor)
})
