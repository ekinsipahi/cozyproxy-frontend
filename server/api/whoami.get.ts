/**
 * The address this request came from, for the "your IP right now" box on the
 * IP lookup and proxy check pages. Nothing is stored or logged here, and the
 * answer is never cached: it is the caller's own address, read from the
 * headers the host adds (Netlify: x-nf-client-connection-ip, x-nf-geo).
 */
export default defineEventHandler((event) => {
  const h = getRequestHeaders(event)
  const ip = String(h['x-nf-client-connection-ip'] || String(h['x-forwarded-for'] || '').split(',')[0] || event.node.req.socket?.remoteAddress || '')
    .trim().replace(/^::ffff:/, '')
  let country = ''
  const raw = String(h['x-nf-geo'] || '')
  if (raw) {
    for (const text of [() => Buffer.from(raw, 'base64').toString('utf8'), () => raw]) {
      try {
        const geo = JSON.parse(text())
        country = String(geo?.country?.code || '').toUpperCase().slice(0, 2)
        if (country) break
      }
      catch { /* not this encoding */ }
    }
  }
  if (!country) country = String(h['x-country'] || '').toUpperCase().slice(0, 2)
  setHeader(event, 'Cache-Control', 'no-store')
  return { ip: /^[0-9a-fA-F:.]{3,45}$/.test(ip) ? ip : '', country: /^[A-Z]{2}$/.test(country) ? country : '' }
})
