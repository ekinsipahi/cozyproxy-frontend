<script setup lang="ts">
/**
 * Home addresses, for somebody who has never bought a proxy. Searches that belong to this page:
 * residential proxy in every form (buy, cheap, rotating, sticky, price, best providers, the names
 * other shops use). How addresses change in general is /rotating-proxy, phone addresses are
 * /mobile-proxy, how to judge a shop and what "private" means is /buy-proxy.
 *
 * The day in the table: a page weighs 2.9 MB (HTTP Archive, Page Weight report, 1 December 2026,
 * httparchive.org/reports/page-weight), an hour of HD film takes up to 3 GB
 * (help.netflix.com/en/node/87). Both stand on /pricing as well.
 */
import { kindOffer } from '~/data/kind-offer'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor, entry, firstGb, firstPages } = usePricing()
const { origin } = useSiteURL()
const price = computed(() => usd(floor('residential')))

const title = 'Residential proxy: buy a home address by the gigabyte | CozyProxy'
const description = computed(() => `What a website sees when you use a residential proxy, how long a home address stays yours, and how to buy one: from ${price.value} a GB in ${FACTS.countries} countries.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
useJsonLd(() => kindOffer({ origin, path: '/residential-proxy', name: 'Residential proxy', description: 'Web pages opened through the address of a home internet line, rotating or sticky, paid by the gigabyte.', from: floor('residential') }))

const PAGE_MB = 2.9
const cost = (mb: number) => usd(mb / 1000 * floor('residential'))
/** how many such days, the film left out, the smallest first top-up is good for at the price it starts with */
const days = computed(() => Math.floor(FACTS.minCrypto * (100 + FACTS.firstTopUpBonusPct) / 100 / entry('residential') / (45 * PAGE_MB / 1000)))
const day = computed(() => [
  { when: 'Morning', what: 'Twenty pages in shops in Germany, to compare prices and delivery', set: 'Changes by itself', mb: `${20 * PAGE_MB} MB`, costs: cost(20 * PAGE_MB) },
  { when: 'Noon', what: 'Ten pages of your own website, the way a visitor from Brazil gets them', set: 'Changes by itself', mb: `${10 * PAGE_MB} MB`, costs: cost(10 * PAGE_MB) },
  { when: 'Afternoon', what: 'A login, a basket and a form: fifteen pages on one website', set: 'Stays for 30 minutes', mb: `${15 * PAGE_MB} MB`, costs: cost(15 * PAGE_MB) },
  { when: 'Evening', what: 'A film in HD, two hours', set: 'Proxy off', mb: 'none, or up to 6 GB with the proxy on', costs: `nothing, or up to ${cost(6000)}` },
])

const labels = [
  { dt: 'Rotational residential proxies', dd: 'The same as rotating. Some shops write “residential IPs, rotating proxies” and mean this too.' },
  { dt: 'Residential proxies with sticky sessions', dd: 'Also called a residential sticky proxy: one home stays with you for a while. Before you buy sticky session proxies, ask how long that can be.' },
  { dt: 'Mobile residential proxy, 4G residential proxy', dd: 'Two kinds in one name: 4G is a phone network, a residential line runs into a house. A shop that sells 4G residential proxies or mobile residential proxies should say which of the two a website will read. So should one with a “rotating residential mobile proxy”, which only adds that the address changes.', more: { to: '/mobile-proxy', text: 'Phone addresses have their own page' } },
  { dt: 'SOCKS 5 residential proxy', dd: 'SOCKS5 is a language some programs speak with a proxy, while browsers use HTTP. Residential SOCKS5 proxies cost the same here.', more: { to: '/socks5-proxy', text: 'When a program wants SOCKS5' } },
  { dt: 'Monthly residential proxies', dd: 'You pay for thirty days, used or not. We have no such plan. Where a button says “Buy residential proxy with credit card”, ask whether the card is charged once or every month. Here it is charged when you top up, and at no other time.' },
  { dt: 'Premium residential proxies', dd: 'A compliment, not a technical word. Ask what a premium residential proxy has that an ordinary one does not.' },
  { dt: 'Residential proxy server', dd: 'The computer whose address you type into your settings. The homes stand behind it. You do not buy residential proxy servers here, only the gigabytes that pass through them. “Buy residential proxy server” on a sign means the same: a login, no machine for your desk.' },
  { dt: 'Residential proxy networks', dd: `All the homes a shop can send your requests through. Our residential proxy network has ${FACTS.pool} addresses in ${FACTS.countries} countries, and all customers share it.` },
]

const four = [
  { dt: 'How long can one home stay?', dd: `Here ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, or until that home goes offline.` },
  { dt: 'Can I choose the place?', dd: 'The country, always. A city, if there are homes to be had in it.' },
  { dt: 'What exactly is counted?', dd: 'Gigabytes. Not days, not addresses and not how often they change.' },
  { dt: 'What happens to the rest?', dd: 'Unused credit has no end date. If you change your mind, ask for what is left within 14 days of paying.' },
]

const faq = computed<Question[]>(() => [
  { q: 'I only want to buy 1 residential proxy. Does that work?', a: 'Not as one home that stays yours, we do not sell that. You open one line: one username, one password, and all the homes of a country behind them. That is enough for a phone and a laptop.' },
  { q: 'I searched for “how to buy residential proxy 1GB”. Can I start that small?', a: `Yes, because nothing here comes in packages. The least you add is $${FACTS.minCrypto} with crypto, and the first time that is ${firstGb('residential', FACTS.minCrypto)} GB, or about ${firstPages('residential', FACTS.minCrypto)} web pages. Use one gigabyte and leave the rest on your balance: credit has no end date.` },
  { q: 'If I buy rotating residential proxy access, do some countries cost more?', a: `No. You pay for the kind of address, not for the place, and you can pick another country tomorrow. Affordable rotating residential proxy pricing in Great Britain is the same as in Brazil: from ${price.value} a GB, in US dollars.` },
  { q: 'What would be private about a private residential proxy?', a: 'Here your login, your settings and your gigabytes. The homes behind them are shared with other customers. Before you buy private residential proxies in another shop, find out which of the two it means.', more: { to: '/buy-proxy#private', text: 'Private and shared, explained' } },
  { q: 'Best rotating residential proxies: buy from a list, or try first?', a: 'Try first, because your pages decide. Buy the smallest amount and open the ones you really need. Twenty of them take a few cents, and you see at once whether they load the way you want. No list of the best cheap residential proxies can tell you that, and none of the “best residential proxies, unlimited bandwidth” either.' },
  { q: 'A rotating residential proxy, unlimited bandwidth, one small price a month: can that be?', a: '“Residential rotating proxies, unlimited bandwidth” tells you what is not counted. Ask what is: the speed, the connections or the number of addresses. An unlimited residential proxy still runs through one home line at a time, and that line has a speed of its own. The words may stand the other way round, “rotating residential proxies, unlimited bandwidth”, and the question is the same. We sell no unlimited residential proxies, so here you know the answer: the gigabytes.' },
  { q: 'Where can I buy residential proxies with Litecoin or PayPal?', a: `Here. For a residential proxy, Litecoin (LTC) is fine from $${FACTS.minCrypto}, and so are Bitcoin, Monero and four other coins. To buy residential proxies with PayPal, choose the card page: where PayPal is offered, it stands there next to the card. You can mix as you like: Litecoin this week, and for the next residential proxy Monero. It all lands on one balance. You cannot buy residential proxies with BNB here: that coin is not on our list.`, more: { to: '/pricing#pay', text: 'All the ways to pay' } },
  { q: 'Fast residential proxies: what slows them down?', a: 'The detour, and the line into that home, which is not built like one into a data center. You can keep the detour short: pick a country near the website or near you.' },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Residential proxy" />
          <h1 class="pp-h1">Buy residential proxies, and websites see an ordinary home</h1>
          <p class="pp-lead">A proxy is a computer that opens web pages for you and puts its own address on the request. With a residential proxy, that is the address of a home internet line in the country you pick. The website reads it like the sender on a letter, and answers a household there.</p>
          <StartForm id="start-residential" />
          <ul class="pp-facts">
            <li>from <b>{{ price }}</b> a GB</li>
            <li><b>{{ FACTS.pool }}</b> home addresses</li>
            <li><b>{{ FACTS.countries }}</b> countries</li>
          </ul>
        </div>
        <div class="pp-card pp-paper !max-w-none">
          <LetterArt name="home" class="street" label="A street at night with light in one of the houses" />
          <h2 class="pp-h3 mt-5">What the website reads</h2>
          <dl class="pp-rows mt-3">
            <div class="plate"><dt>Address</dt><dd><b class="pp-code">198.51.100.24</b></dd></div>
            <div class="plate"><dt>Place</dt><dd>Berlin, Germany</dd></div>
            <div class="plate"><dt>Line</dt><dd>home internet, not a server</dd></div>
            <div class="plate"><dt>Your own address</dt><dd>not on the envelope</dd></div>
          </dl>
          <p class="pp-tiny mt-4">An example. This address is kept for manuals and belongs to nobody.</p>
        </div>
      </div>
    </section>

    <section class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What makes an address residential?</h2>
          <p class="pp-lead">Somebody lives there. Every internet address (IP address, or IP for short) is registered to the company that hands it out, and a website can look up which one that is. If it rents out servers, the visitor looks like a machine. If it connects homes, the visitor looks like a household. When you buy residential IP proxy access, you pay for that second answer. Some websites treat the two differently.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">What you get to see</h3>
            <p class="pp-soft">Many shops, travel sites and news pages have prices, delivery times or a front page for every country. Through a home address there, you get theirs.</p>
          </div>
          <div>
            <h3 class="pp-h3">What the website still knows</h3>
            <p class="pp-soft">The language of your browser, the clock of your device, and who you are if you log in. A proxy changes the sender on the envelope, not the letter.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="day" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How much do residential proxies cost? One ordinary day, counted in cents</h2>
          <p class="pp-lead">What you pay for is the data that moves, from {{ price }} a gigabyte. A day with a residential proxy could look like this, at that lowest price.</p>
        </div>
        <table class="pp-table">
          <thead><tr><th scope="col">When</th><th scope="col">What you open</th><th scope="col">The address</th><th scope="col">Data</th><th scope="col">Cost</th></tr></thead>
          <tbody>
            <tr v-for="d in day" :key="d.when"><th scope="row">{{ d.when }}</th><td data-l="You open">{{ d.what }}</td><td data-l="Address">{{ d.set }}</td><td data-l="Data">{{ d.mb }}</td><td data-l="Cost"><b class="text-fg">{{ d.costs }}</b></td></tr>
          </tbody>
        </table>
        <p class="pp-soft mt-7">Forty-five pages for {{ cost(45 * PAGE_MB) }}. The film would be the expensive part, and it does not need another country. <NuxtLink to="/pricing#gigabyte" class="pp-link">Count your own day</NuxtLink></p>
        <p class="pp-soft mt-4">A small top-up pays more for a gigabyte. At the price everybody starts with, and with the extra we add the first time, ${{ FACTS.minCrypto }} lasts for about {{ days }} such days, films left out.</p>
        <p class="pp-tiny mt-4">Counted with 2.9 MB for a web page, the middle value HTTP Archive measured for December 2026, and 3 GB for an hour of HD film, the most Netflix names. Your own residential proxy price stands in the dashboard before you pay.</p>
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Your first proxy: rotating residential or sticky?</h2>
          <p class="pp-lead">You do not have to choose for good. Every proxy here starts on Rotating, one switch makes it sticky, and the price stays the same.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Buy rotating residential proxies for looking around</h3>
            <p class="pp-soft">What does a rotating residential proxy buy you? Another home with every new connection. One web page often needs several connections, so its pictures may come through other homes than its text. Residential proxies rotating this often are fine for reading, not for logging in.</p>
          </div>
          <div>
            <h3 class="pp-h3">Switch to sticky residential proxies for logging in</h3>
            <p class="pp-soft">At a checkout, a residential rotating proxy can look like five visitors at once. With a sticky residential proxy one home keeps answering for you, for {{ FACTS.stickyMinMinutes }} to {{ FACTS.stickyMaxMinutes }} minutes: long enough for a login, a basket, a form. If that home goes offline earlier, the next connection comes from another one.</p>
          </div>
        </div>
        <p class="mt-9"><NuxtLink to="/rotating-proxy" class="pp-link">When exactly does the address change?</NuxtLink></p>
      </div>
    </section>

    <section id="labels" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Proxy, residential, rotating, sticky: the words on a label</h2>
          <p class="pp-lead">Every shop has names of its own. These are the ones you meet when you compare residential proxies for sale, in plain words.</p>
        </div>
        <dl class="pp-rows mt-9">
          <div v-for="l in labels" :key="l.dt"><dt>{{ l.dt }}</dt><dd>{{ l.dd }} <NuxtLink v-if="l.more" :to="l.more.to" class="pp-link">{{ l.more.text }}</NuxtLink></dd></div>
        </dl>
      </div>
    </section>

    <section class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Best residential proxy providers, 2027 or any other year: ask the same four questions</h2>
          <p class="pp-lead">There is no best residential proxy service for everybody, and a list called “Top residential proxy providers 2027” cannot know what you have in mind. Any residential IP proxy service can answer these four in a line each. Here is what we say.</p>
        </div>
        <dl class="four">
          <div v-for="f in four" :key="f.dt"><dt class="pp-h3">{{ f.dt }}</dt><dd class="pp-soft">{{ f.dd }}</dd></div>
        </dl>
        <p class="pp-soft mt-9">Search for “where to buy residential proxy online”, and you get more shops than you can visit. So compare residential proxies, provider by provider, with these four answers beside you. After the third shop you will know the best residential proxy provider for your plans. Where you can buy cheap residential proxy access, also look for the smallest amount you have to take. Whether you can trust the people there is another matter: <NuxtLink to="/buy-proxy#provider" class="pp-link">how to check a proxy service before you pay</NuxtLink>.</p>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to buy cheap residential proxies and keep them cheap</h2>
          <p class="pp-lead">Are cheap rotating residential proxies cheap to use as well? That depends on two numbers: what a gigabyte costs, and how many you use. To buy residential proxies cheap, look at the first number. To keep them cheap, look at the second. Residential proxy pricing starts at {{ price }} a GB here, the lowest of a few steps. A phone address costs more than twice as much, a server address at least a third less.</p>
        </div>
        <div class="pp-pair pp-trio">
          <div>
            <h3 class="pp-h3">Are the cheapest residential proxies good enough?</h3>
            <p class="pp-soft">The best residential proxies open the pages you need, and a cheap residential proxy often does just that. A low price turns out expensive in two cases: when you must buy a lot at once, and when your credit runs out on a date. So the best residential proxy buy is a small one with no date on it.</p>
          </div>
          <div>
            <h3 class="pp-h3">Residential proxies: buy addresses or buy data?</h3>
            <p class="pp-soft">A price per piece is fair when one address has to serve you all month. But even an affordable residential proxy IP costs money on the days you do not use it. A price per gigabyte is fair when you want a few pages here and a few there. Many residential proxy services count gigabytes, and so do we. A button that says “Buy proxy: residential” leaves open whether you get addresses or data. And if you see a residential proxy for sale by the piece, ask how many days are in the price.</p>
          </div>
          <div>
            <h3 class="pp-h3">Cheapest residential proxy of all: one that is switched off</h3>
            <p class="pp-soft">What makes affordable rotating residential proxies expensive is the evening you forget them: an hour of film can weigh as much as a thousand pages. <NuxtLink to="/proxy-settings#off" class="pp-link">Switch the proxy off</NuxtLink> for films, updates and backups.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="steps" class="pp-band pp-light">
      <div class="pp-in">
        <h2 class="pp-h2">What to press when you buy residential rotating proxies</h2>
        <div class="way">
          <div>
            <ol class="pp-list">
              <li><span>Open an account. An email and a password are all it takes.</span></li>
              <li><span>Put some credit on your balance: ${{ FACTS.minCrypto }} in crypto or ${{ FACTS.minCard }} by card at least. We add {{ FACTS.firstTopUpBonusPct }}% to the first top-up.</span></li>
              <li><span>Choose Residential and a country. The city is up to you. Leave your residential proxy rotating, or switch to Sticky and set the minutes.</span></li>
              <li><span>Copy host, port, username and password into the proxy page of your phone or computer. <NuxtLink to="/proxy-settings" class="pp-link">Where is that page on my device?</NuxtLink></span></li>
            </ol>
            <p class="pp-soft">Now look at <NuxtLink to="/" class="pp-link">your IP</NuxtLink>. Residential proxy on: the country you picked. Off: your own again.</p>
          </div>
          <div class="line" aria-hidden="true">
            <p>Your line in the dashboard</p>
            <div><span>Create proxy</span><b>Residential</b></div>
            <div><span>Session mode</span><b class="switch"><i class="on">Rotating</i><i>Sticky</i></b></div>
            <div><span>Country</span><b>Germany</b></div>
            <div><span>City</span><b>Any</b></div>
            <div class="copy"><span>Host</span><b>HOST</b><em>Copy</em></div>
            <div class="copy"><span>Port</span><b>PORT</b><em>Copy</em></div>
            <div class="copy"><span>Username</span><b>USER</b><em>Copy</em></div>
            <div class="copy"><span>Password</span><b>PASS</b><em>Copy</em></div>
          </div>
        </div>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">When a home address is the wrong buy</h2>
        <div class="pp-pair pp-trio">
          <NuxtLink to="/mobile-proxy" class="pp-go">
            <h3 class="pp-h3">Google results and social pages</h3>
            <span>Take a phone address there. These pages are mostly opened on phones, and a whole crowd shares each address.</span>
            <b>What a phone address does</b>
          </NuxtLink>
          <NuxtLink to="/datacenter-proxy" class="pp-go">
            <h3 class="pp-h3">Your own website and public lists</h3>
            <span>Before you buy proxies, residential ones above all, try the cheap kind here. Pages like these rarely need a home.</span>
            <b>When a server address is enough</b>
          </NuxtLink>
          <div class="pp-go nolink">
            <h3 class="pp-h3">One address for good</h3>
            <span>Some companies let in only the addresses on their list. Yours must never change then. We do not sell such an address, and a home that stays for two hours is no substitute.</span>
          </div>
        </div>
      </div>
    </section>

    <section id="questions" class="pp-band !pt-0">
      <div class="pp-in">
        <h2 class="pp-h2">Questions about home addresses</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <h2 class="pp-h1">Pick a country, and a home there sends your next letter</h2>
        <StartForm id="start-residential-end" cta="Pick my country" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.street { display: block; width: 100%; height: auto; border-radius: 12px; }
.pp-rows .plate { grid-template-columns: minmax(96px, 0.8fr) minmax(0, 1.2fr); gap: 12px; align-items: baseline; padding: 10px 0; }
.pp-rows .plate dt { font-size: 17px; }
.four { display: grid; gap: 18px; margin-top: 38px; }
.four > div { display: grid; gap: 6px; align-content: start; padding: 22px 24px 24px; border-radius: 20px; background: var(--bg); }
.pp-go.nolink:hover { border-color: var(--line); }
.way { display: grid; gap: 32px 64px; margin-top: 34px; }
.way .pp-list { margin-top: 0; }
.line { display: grid; align-content: start; padding: 20px 24px 14px; border-radius: 20px; background: var(--ink); color: var(--soft); font-size: 16px; line-height: 1.4; }
.line p { padding-bottom: 10px; color: var(--mute); }
.line > div { display: grid; grid-template-columns: 116px minmax(0, 1fr) auto; gap: 12px; align-items: center; min-height: 47px; border-top: 1px solid var(--line); }
.line b { font-weight: 600; color: #fff; }
.line .copy b { font: 600 15px/1.3 "IBM Plex Mono", ui-monospace, monospace; }
.line em { padding: 3px 11px; border-radius: 8px; background: var(--raise); font-style: normal; font-size: 14px; }
.line .switch { display: inline-flex; gap: 6px; }
.line i { padding: 4px 11px; border-radius: 8px; font-style: normal; font-size: 15px; font-weight: 500; color: var(--mute); }
.line i.on { background: var(--coral); color: var(--ink); font-weight: 600; }
@media (min-width: 700px) { .four { grid-template-columns: 1fr 1fr; } }
@media (min-width: 940px) { .way { grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); } }
</style>
