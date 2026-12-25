/**
 * The address this request came from, for the letter on the home page and the checks in the
 * guides. It goes back to the visitor it belongs to and nowhere else: nothing is stored or
 * logged here, and no cache may keep the answer.
 *
 *  - The address: Cloudflare names it when the domain runs through it (cf-connecting-ip),
 *    otherwise Netlify does (x-nf-client-connection-ip). Somebody who writes such a header
 *    himself fools only himself: nothing else reads this answer.
 *  - The place: Netlify describes whoever connected to Netlify (x-nf-geo, JSON in base64).
 *    Behind Cloudflare that would be Cloudflare, so there only Cloudflare's own word counts:
 *    the country always, the city, region and time zone when "Add visitor location headers"
 *    is switched on (Rules > Settings > Managed Transforms).
 */
const word = (value: unknown, max = 60) => String(value ?? '').replace(/[\u0000-\u001F\u007F<>]/g, '').trim().slice(0, max)

/** Header values arrive as latin1; names like "São Paulo" were written in UTF-8. */
function utf8(value: unknown): string {
  const raw = String(value ?? '')
  const text = Buffer.from(raw, 'latin1').toString('utf8')
  return text.includes('\uFFFD') ? raw : text
}

export default defineEventHandler((event) => {
  const h = getRequestHeaders(event)
  const cloudflare = String(h['cf-connecting-ip'] || '').trim()
  const ip = (cloudflare || String(h['x-nf-client-connection-ip'] || '').trim()
    || String(h['x-forwarded-for'] || '').split(',')[0]!.trim() || event.node.req.socket?.remoteAddress || '')
    .replace(/^::ffff:/i, '')

  let code = '', region = '', city = '', zone = ''
  if (cloudflare) {
    code = word(h['cf-ipcountry'], 2)
    region = word(utf8(h['cf-region']))
    city = word(utf8(h['cf-ipcity']))
    zone = word(h['cf-timezone'])
  } else if (h['x-nf-geo']) {
    try {
      const geo = JSON.parse(Buffer.from(String(h['x-nf-geo']), 'base64').toString('utf8'))
      code = word(geo?.country?.code, 2)
      region = word(geo?.subdivision?.name)
      city = word(geo?.city)
      zone = word(geo?.timezone)
    } catch { /* no place this time: the address alone is shown */ }
  }

  setHeader(event, 'Cache-Control', 'private, no-store')
  setHeader(event, 'X-Robots-Tag', 'noindex')
  const version = /^\d{1,3}(\.\d{1,3}){3}$/.test(ip) ? 4 : /^[0-9a-f:.]{2,45}$/i.test(ip) && ip.includes(':') ? 6 : 0
  return {
    ip: version ? ip : '',
    version,
    country: /^[A-Z]{2}$/.test(code) && code !== 'XX' ? code : '',
    region,
    city,
    zone: /^[A-Za-z_]+(\/[A-Za-z0-9_+-]+)+$/.test(zone) ? zone : '',
  }
})
