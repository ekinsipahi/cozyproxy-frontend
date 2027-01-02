/**
 * /llms.txt: the shop on one page of plain text, for AI assistants that look for this address.
 * Prices, facts and pages come from the lists the site itself is made from.
 */
import { cleanAddress } from '../../app/data/address'
import { PUBLIC_PAGES } from '../../app/data/pages'
import { FACTS, LADDERS, PAY_WITH, SITE, usd, type PoolSlug } from '../../app/data/site'

export default defineEventHandler((event) => {
  const base = cleanAddress(process.env.NUXT_PUBLIC_SITE_URL || SITE.url)
  const from = (pool: PoolSlug) => usd(Math.min(...LADDERS[pool].map(([, price]) => price)))
  const coins = PAY_WITH.filter(c => c.slug !== 'card').map(c => c.name).join(', ')
  setHeader(event, 'Content-Type', 'text/plain; charset=UTF-8')
  return [
    `# ${SITE.name}`,
    '',
    `> Proxies for people who have never used one. A website reads the address of the proxy, in the country the customer picked, instead of the customer’s own. ${FACTS.countries} countries, paid by the gigabyte.`,
    '',
    '## Three kinds of address',
    '',
    `- Home (residential): addresses of private internet connections, from ${from('residential')} per GB. Country, and a city in many places. Can stay the same for ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes while that home is online.`,
    `- Phone (mobile): addresses of 4G and 5G networks, from ${from('mobile')} per GB. Country, and a city in many places. Moves on after about a minute.`,
    `- Server (data center): addresses of hosting companies, from ${from('datacenter')} per GB. Country only. Stays for about ten minutes.`,
    '- Each of the three can take a new address for every new connection (rotating) or keep one for a while (sticky), at the same price. Every line speaks HTTP, HTTPS and SOCKS5.',
    '',
    '## How to buy one',
    '',
    '- Open an account, add credit under Balance, press Create proxy and choose Residential, Mobile or Datacenter, choose the country, then copy host, port, username and password into the proxy page of the device.',
    '- First purchase: a home address suits most pages, a phone address suits social pages and search results, a server address is the cheapest and enough where a page does not mind a server.',
    '- The login is the customer’s own. The addresses are shared with other customers.',
    '',
    '## How it is paid',
    '',
    '- One prepaid balance for all three. No subscription, and credit does not expire.',
    `- Smallest top-up: $${FACTS.minCrypto} with crypto (${coins}), $${FACTS.minCard} by card. The first one counts for ${FACTS.firstTopUpBonusPct}% more.`,
    '- The price per GB falls with the biggest single top-up. The prices above are the lowest ones.',
    '- Every open proxy sets the credit for about one gigabyte of its kind aside. It is not spent, and deleting the proxy gives back what it has not used.',
    '',
    '## Good to know',
    '',
    '- An email address opens the account. No ID, no phone number.',
    '- Works where a device or program accepts an HTTP, HTTPS or SOCKS5 proxy with a username and a password. That leaves out Chromebooks, PlayStation, Xbox and WhatsApp.',
    '- A proxy changes the IP address a website sees. Cookies, logins, the language and the clock of the device stay as they are.',
    '- Not sold here: an address that is one customer’s for good, flat rates, VPN apps.',
    '',
    '## Pages',
    '',
    ...PUBLIC_PAGES.map(p => `- [${p.label}](${base}${p.path}): ${p.line}`),
    '',
  ].join('\n')
})
