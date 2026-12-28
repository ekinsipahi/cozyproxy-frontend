/**
 * The address this request came from, for the letter on the home page and the checks in the
 * guides. It goes back to the visitor it belongs to and nowhere else: nothing is stored or
 * logged here, and no cache may keep the answer.
 *
 *  - The address and the country: Cloudflare stands in front of Render and names both
 *    (cf-connecting-ip, cf-ipcountry). Without it, on a computer at home, the connection itself
 *    is read. Without Cloudflare in front, Netlify names them (x-nf-client-connection-ip, x-nf-geo). Somebody who writes such a header himself fools only himself: nothing else reads
 *    this answer.
 *  - City, region and time zone: Cloudflare adds them when it is told to, under its own names
 *    (cf-ipcity …) or under ours (x-visitor-city …). LAUNCH.md, step 1, says how, and why there
 *    are two ways. Without them the letter shows the country alone.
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
  const ip = (String(h['cf-connecting-ip'] || h['x-nf-client-connection-ip'] || '').trim() || String(h['x-forwarded-for'] || '').split(',')[0]!.trim()
    || event.node.req.socket?.remoteAddress || '').replace(/^::ffff:/i, '')
  // Behind Cloudflare Netlify would describe Cloudflare's place, so there only Cloudflare's own word counts
  let near: { country?: { code?: string }, subdivision?: { name?: string }, city?: string, timezone?: string } = {}
  if (!h['cf-connecting-ip'] && h['x-nf-geo']) {
    try { near = JSON.parse(Buffer.from(String(h['x-nf-geo']), 'base64').toString('utf8')) || {} }
    catch { /* no place this time: the address alone is shown */ }
  }
  const code = word(near.country?.code || h['cf-ipcountry'], 2).toUpperCase()
  const region = word(near.subdivision?.name || utf8(h['x-visitor-region'] || h['cf-region']))
  const city = word(near.city || utf8(h['x-visitor-city'] || h['cf-ipcity']))
  const zone = word(near.timezone || h['x-visitor-zone'] || h['cf-timezone'])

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
