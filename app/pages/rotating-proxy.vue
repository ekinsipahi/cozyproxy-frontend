<script setup lang="ts">
/**
 * Addresses that change by themselves, whatever kind they are. Searches that belong to this page:
 * rotating proxy / proxies / IP proxy in general (buy, cheap, best, unlimited), sticky proxy,
 * backconnect proxy, non-rotating proxies. Rotating home, phone and server addresses each have
 * their own page: here stands only what they have in common and which of them to take.
 */
import { kindOffer } from '~/data/kind-offer'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor } = usePricing()
const { origin } = useSiteURL()

const title = 'Buy rotating proxies that change your address for you | CozyProxy'
const description = computed(() => `What you get when you buy a rotating proxy: one login, no list, and a new address with every connection. Which kind to take, how long an address can stay, from ${usd(floor('datacenter'))} a GB.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
useJsonLd(() => kindOffer({ origin, path: '/rotating-proxy', name: 'Rotating proxy', description: 'One login whose address changes with every new connection: home, phone or server addresses, paid by the gigabyte.', from: floor('datacenter') }))

/** minutes on a scale of two hours */
const stay = [
  { kind: 'Home address', real: 'residential', wide: 100, text: `${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, you set the number. Less if that home goes offline first.` },
  { kind: 'Server address', real: 'datacenter', wide: 10 / 1.2, text: 'About ten minutes. The number cannot be set.' },
  { kind: 'Phone address', real: 'mobile', wide: 1 / 1.2, text: 'About one minute, even if you ask for more. The phone network takes it back.' },
]

const exits = ['198.51.100.24', '198.51.100.87', '198.51.100.141', '198.51.100.6', '198.51.100.203']

const cards = computed(() => [
  { to: '/datacenter-proxy', h3: 'Server addresses', price: usd(floor('datacenter')), text: 'The cheapest rotating proxies of the three. Fine for price lists, public data and your own website.', link: 'When a server is enough' },
  { to: '/residential-proxy', h3: 'Home addresses', price: usd(floor('residential')), text: 'Of the three, the best rotating proxies for shops, travel sites and news: the visitor looks like a household.', link: 'What a home address does' },
  { to: '/mobile-proxy', h3: 'Phone addresses', price: usd(floor('mobile')), text: 'For social pages and search results. They move on after a minute, whatever you set.', link: 'What a phone address does' },
])

const faq = computed<Question[]>(() => [
  { q: 'If I buy rotating proxy access, where can I watch the address change?', a: 'On our front page. The grey letter there shows the address you come from. Write it down, close the browser completely, open it again and compare: the number should be another one, the country the same.', more: { to: '/', text: 'To the grey letter' } },
  { q: 'Can I make the proxy rotate when I want?', a: 'Yes. On Rotating, closing the browser and opening it again is all it takes. On Sticky, a home or a phone address changes when you press Sticky once more in your dashboard and copy the details again. A server address moves on by itself after about ten minutes.' },
  { q: 'Best rotating proxy service: which numbers should I compare?', a: `Whether a page says rotating proxies or “best proxy rotation service”, ask for three numbers that any rotating IP proxy service can give you: the price of a gigabyte for the sum you want to pay, the longest time an address can stay, and the smallest sum to start with. Ours: from ${usd(floor('datacenter'))} with a server address, up to ${FACTS.stickyMaxMinutes} minutes with a home address, $${FACTS.minCrypto} with crypto or $${FACTS.minCard} by card.`, more: { to: '/buy-proxy#provider', text: 'What else to check' } },
  { q: 'HQ rotating proxies: what does HQ stand for?', a: 'High quality, and nobody measures it. Ask for things you can check instead: whose addresses they are, in which countries, and how long one can stay.' },
  { q: 'IPv4 rotating proxy or IPv6: which one do I get?', a: 'IPv4. That is the classic form of an address, four numbers with dots between them. We have no addresses of the newer, longer kind.' },
  { q: 'How many addresses does a rotating IP proxy have?', a: `There is no fixed number and no list. If you choose home addresses, there are ${FACTS.pool} of them behind your proxy. All customers share them, so an address can come round again one day.` },
  { q: 'Do I need all this for one new address?', a: 'No. If any other address will do, there are ways that cost nothing, and the quickest is to turn off the Wi-Fi of your phone. A rotating proxy is for people who need many addresses, or one in another country.', more: { to: '/change-ip-address', text: 'Every way to a new address' } },
])
</script>

<template>
  <div>
    <section class="pp-hero">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Rotating proxy" />
          <h1 class="pp-h1">Buy a rotating proxy that puts a new sender on every letter</h1>
          <p class="pp-lead">With a proxy, another computer opens web pages for you, and the website reads the address of that computer. A rotating IP proxy has a great many addresses (IPs, for short) and takes another one for every new connection. You get one login, set it up once, and the changing happens by itself.</p>
          <StartForm id="start-rotating" />
          <ul class="pp-facts">
            <li>from <b>{{ usd(floor('datacenter')) }}</b> a GB</li>
            <li><b>{{ FACTS.countries }}</b> countries</li>
          </ul>
        </div>
        <SenderStack />
      </div>
    </section>

    <section class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">A proxy rotating every request: is that what I get?</h2>
          <p class="pp-lead">Nearly. It takes a new address for every new connection, and a browser often sends several requests through one connection before it opens the next. In the picture of the letter: whatever goes into the same envelope has the same sender.</p>
        </div>
        <div class="pp-pair pp-trio">
          <div>
            <h3 class="pp-h3">While you read</h3>
            <p class="pp-soft">The text of a page may come through one address and its pictures through another. You will not notice, and for looking around it is just right.</p>
          </div>
          <div>
            <h3 class="pp-h3">While you log in</h3>
            <p class="pp-soft">A shop would see your login come from one place and your basket from the next. Switch to Sticky before you sign in anywhere.</p>
          </div>
          <div>
            <h3 class="pp-h3">In a program</h3>
            <p class="pp-soft">One that opens a new connection each time gets a new address each time. One that keeps its connection open keeps its address, too.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="stay" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Sticky proxy or rotating proxy: how long can an address stay?</h2>
          <p class="pp-lead">Sometimes the changing is in the way. Then you switch the same proxy to Sticky, and one address stays for a while. How long depends on whose address it is.</p>
        </div>
        <dl class="stay">
          <div v-for="s in stay" :key="s.kind">
            <dt>{{ s.kind }} <small>{{ s.real }}</small></dt>
            <dd><span class="track" aria-hidden="true"><i :style="{ width: `${s.wide}%` }" /></span>{{ s.text }}</dd>
          </div>
        </dl>
        <p class="scale" aria-hidden="true"><span>0</span><span>30</span><span>60</span><span>90</span><span>120 minutes</span></p>
        <p class="pp-soft mt-8">Other shops call this a sticky session proxy, and some ask before you pay: “Buy proxy: rotating or sticky?” Here you decide afterwards. Sticky proxies and rotating ones cost the same, and you can go back and forth as often as you like. Copy the four details again each time you do, because the choice is written into them.</p>
      </div>
    </section>

    <section id="backconnect" class="pp-band pp-coral">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Backconnect proxy: one door in, many doors out</h2>
          <p class="pp-lead">Backconnect proxy, backconnect rotating proxy, rotating IP: these are names for one idea. Your phone or computer always knocks at the same door, one host and one port. Behind it stand many proxies, rotating with every connection.</p>
        </div>
        <div class="doors" role="img" aria-label="Your device always sends to the same host and port. From there every request leaves with another address.">
          <p class="tag">Your phone or computer</p>
          <svg viewBox="0 0 54 24" fill="none" stroke="#0D1117" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h46M40 4l9 8-9 8" /></svg>
          <p class="tag door"><span>always the same</span><b>HOST:PORT</b></p>
          <ul><li v-for="e in exits" :key="e">{{ e }}</li></ul>
          <svg viewBox="0 0 54 24" fill="none" stroke="#0D1117" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h46M40 4l9 8-9 8" /></svg>
          <p class="tag">Any website</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">No list to load</h3>
            <p class="pp-soft">Some shops sell a file with a thousand addresses, and the next file when those stop working. Backconnect rotating proxies spare you both. A backconnect proxy service gives you four details once, host, port, username and password, and they stay the same while the addresses change. If a guide tells you to get a backconnect proxy, buy nothing extra: this is one.</p>
          </div>
          <div>
            <h3 class="pp-h3">No machine to run</h3>
            <p class="pp-soft">You do not have to buy rotating proxy servers or install a program. Where a shop writes “buy rotating proxy server”, it means the way in, not the machine. The rotating proxy server is our part of the work. Your part is one page in the settings of your device, and <NuxtLink to="/proxy-settings#devices" class="pp-link">we show you where it is</NuxtLink>.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="kinds" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Cheap rotating proxies: you pay for data, not for changes</h2>
          <p class="pp-lead">Are rotating proxies cheap? The changing itself costs nothing here: a thousand new addresses cost as much as none. What your balance pays for is the data that travels through them, and the price of a gigabyte depends on whose addresses they are.</p>
        </div>
        <div class="pp-pair pp-trio">
          <NuxtLink v-for="c in cards" :key="c.to" :to="c.to" class="pp-go">
            <h3 class="pp-h3">{{ c.h3 }}</h3>
            <span class="price">from <strong>{{ c.price }}</strong> a GB</span>
            <span>{{ c.text }}</span>
            <b>{{ c.link }}</b>
          </NuxtLink>
        </div>
        <h3 class="pp-h3 mt-14">Your first rotating proxy: buy little, and move up only if you must</h3>
        <p class="pp-lead mt-3">The best rotating proxy is the cheapest one that opens your page. So begin with a cheap rotating proxy, the server kind, and take a dearer one only when a page turns you away. All three draw on the same balance, and ${{ FACTS.minCrypto }} opens the server kind and the home kind next to each other. For a phone address after that, delete the home one first, or start with ${{ FACTS.minCard }}. <NuxtLink to="/pricing#first" class="pp-link">What the first top-up buys</NuxtLink></p>
      </div>
    </section>

    <section id="unlimited" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Rotating proxies, unlimited bandwidth: what is limited instead?</h2>
          <p class="pp-lead">“Buy rotating proxy, unlimited bandwidth” sounds simple. Bandwidth means how much data may pass, and moving data costs every shop money. When nobody counts it, something else has a limit: the speed, the connections at one time, the number of addresses, or a line in the terms called “fair use”.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Who should take an unlimited rotating proxy</h3>
            <p class="pp-soft">Somebody with one job that moves a great deal of data, day after day. Then unlimited rotating proxies can cost less than ours. Ask the rotating proxy provider for the speed and the number of connections in writing first.</p>
          </div>
          <div>
            <h3 class="pp-h3">Who pays less by the gigabyte</h3>
            <p class="pp-soft">Somebody who needs a proxy on some days and not on others. To find out, divide the monthly price of the plan by what a gigabyte costs here. If you use fewer gigabytes than that, counting is cheaper. If you cannot guess how much goes through rotating proxies, buy one gigabyte and see how many days it lasts. One gigabyte is <NuxtLink to="/pricing#gigabyte" class="pp-link">about 350 web pages</NuxtLink>.</p>
          </div>
        </div>
        <p class="pp-soft mt-8">We sell no unlimited bandwidth. Rotating proxies here are paid by the gigabyte, however often they change.</p>
      </div>
    </section>

    <section class="pp-band pp-dim">
      <div class="pp-in two">
        <div>
          <h2 class="pp-h2">How to buy rotating proxies: one line instead of a list</h2>
          <ol class="pp-list steps">
            <li><span>Open an account and add credit: ${{ FACTS.minCrypto }} is enough with crypto, ${{ FACTS.minCard }} by card.</span></li>
            <li><span>Choose the kind of address and a country, and leave the switch on Rotating.</span></li>
            <li><span>Copy the four details into your browser or program. That was all: the next connection already has a new address.</span></li>
          </ol>
        </div>
        <div>
          <h2 class="pp-h2">Non-rotating proxies: when nothing may change</h2>
          <p class="pp-soft mt-5">Some things want one and the same address for months, a company that lets only listed visitors in, for example. That takes a static address rented to one customer alone, and you will not find one here.</p>
          <p class="pp-soft mt-4">What comes closest here is a home address on Sticky: up to two hours, if that home stays online. If that is too short, another shop is the right one.</p>
        </div>
      </div>
    </section>

    <section id="questions" class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">What else people ask about changing addresses</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <h2 class="pp-h1">Set it up once and let the senders change</h2>
        <StartForm id="start-rotating-end" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.stay { display: grid; margin-top: 40px; }
.stay > div { display: grid; gap: 4px 32px; padding: 20px 0; border-top: 1px solid var(--line); }
.stay dt { font-size: 20px; font-weight: 600; line-height: 1.35; }
.stay dt small { display: block; font-size: 16px; font-weight: 400; color: var(--mute); }
.stay dd { max-width: none; color: var(--soft); }
.track { display: block; height: 16px; margin: 6px 0 10px; border-radius: 99px; background: var(--raise); overflow: hidden; }
.track i { display: block; height: 100%; min-width: 14px; border-radius: 99px; background: var(--coral); }
.scale { display: flex; justify-content: space-between; max-width: none; padding-top: 8px; border-top: 1px solid var(--line); font-size: 15px; color: var(--mute); }
.doors { display: grid; gap: 12px; justify-items: center; margin-top: 40px; }
.doors svg { width: 54px; transform: rotate(90deg); margin-block: 14px; }
.tag { padding: 14px 20px; border-radius: 14px; background: #fff; color: var(--text); font-weight: 600; line-height: 1.35; text-align: center; }
.door { background: var(--ink); color: #fff; }
.door span { display: block; font-size: 15px; font-weight: 400; color: #C9D1D9; }
.door b { font: 600 22px/1.3 "IBM Plex Mono", ui-monospace, monospace; }
.doors ul { display: grid; gap: 8px; padding-left: 30px; border-left: 4px solid var(--ink); }
.doors li { position: relative; padding: 5px 16px; border-radius: 8px; background: #F3F6F9; color: var(--text); font: 600 17px/1.4 "IBM Plex Mono", ui-monospace, monospace; letter-spacing: -0.03em; }
.doors li::before { content: ''; position: absolute; left: -30px; top: 50%; width: 30px; height: 4px; margin-top: -2px; background: var(--ink); }
.price strong { font-size: 30px; font-weight: 700; line-height: 1.15; letter-spacing: -0.03em; color: var(--fg); }
.two { display: grid; gap: 52px 72px; }
.steps { margin: 26px 0 0; }
@media (min-width: 760px) {
  .stay > div { grid-template-columns: 200px minmax(0, 1fr); }
  .scale { margin-left: 232px; }
}
@media (min-width: 1040px) {
  .doors { grid-template-columns: auto 54px auto auto 54px auto; justify-content: space-between; align-items: center; }
  .doors svg { transform: none; margin: 0; }
}
@media (min-width: 940px) { .two { grid-template-columns: 1fr 1fr; } }
</style>
