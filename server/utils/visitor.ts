/**
 * Who is asking? The backend counts sign-ins, payments and mistakes per address, so nobody may be able to pick his own.
 *
 *  - On Render every request comes through Cloudflare, which writes cf-connecting-ip itself.
 *  - On Netlify the shop can also be opened past Cloudflare, under Netlify's name, and there anybody could send that
 *    header. Netlify names whoever connected to it (x-nf-client-connection-ip); only when that is Cloudflare,
 *    Cloudflare's word counts.
 */
import { BlockList, isIP } from 'node:net'

// https://www.cloudflare.com/ips-v4 and /ips-v6, 28 December 2026
const CLOUDFLARE = new BlockList()
for (const range of ('173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 '
  + '190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 162.158.0.0/15 104.16.0.0/13 104.24.0.0/14 '
  + '172.64.0.0/13 131.0.72.0/22 2400:cb00::/32 2606:4700::/32 2803:f800::/32 2405:b500::/32 2405:8100::/32 '
  + '2a06:98c0::/29 2c0f:f248::/32').split(' ')) {
  const [net, bits] = range.split('/')
  CLOUDFLARE.addSubnet(net!, Number(bits), net!.includes(':') ? 'ipv6' : 'ipv4')
}

const address = (value: unknown) => {
  const text = String(value ?? '').trim().replace(/^::ffff:(?=\d+\.)/i, '')
  return isIP(text) ? text : ''
}

/** The visitor's address, or '' when nobody trustworthy names one. `peer` is the other end of the connection. */
export function visitorOf(headers: Record<string, unknown>, onNetlify: boolean, peer?: string): string {
  const cloudflare = address(headers['cf-connecting-ip'])
  if (!onNetlify) return cloudflare || address(peer)
  const netlify = address(headers['x-nf-client-connection-ip'])
  return cloudflare && netlify && CLOUDFLARE.check(netlify, isIP(netlify) === 6 ? 'ipv6' : 'ipv4') ? cloudflare : netlify
}
