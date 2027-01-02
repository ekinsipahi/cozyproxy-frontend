<script setup lang="ts">
/**
 * Server addresses, for somebody who has never bought a proxy. Searches that belong to this page:
 * datacenter / data center / dc proxy in every form (buy, cheap, best, rotating, provider).
 * Its own part is the test for a few cents: which pages let a server in, and what to do when
 * one does not. A page weighs 2.9 MB (HTTP Archive, Page Weight report, 1 December 2026).
 */
import { kindOffer } from '~/data/kind-offer'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor, firstGb, firstPages } = usePricing()
const { origin } = useSiteURL()
const price = computed(() => usd(floor('datacenter')))

const title = 'Datacenter proxy: when the cheapest address is enough | CozyProxy'
const description = computed(() => `What websites see when you come from a data center, how to find out for a few cents whether that is enough for your page, and how to buy: from ${price.value} a GB.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
useJsonLd(() => kindOffer({ origin, path: '/datacenter-proxy', name: 'Datacenter proxy', description: 'Web pages opened through the address of a server in a data center, paid by the gigabyte.', from: floor('datacenter') }))

const TEN_PAGES_GB = 0.029

const signs = [
  { see: 'The page opens the way it always does', means: 'It does not mind a server', next: 'Stay with the server address. Nothing here costs less.' },
  { see: 'It wants to know whether you are a robot, again and again', means: 'It looks up whose address this is', next: 'Try the same page through a home address.', more: { to: '/residential-proxy', text: 'Home addresses' } },
  { see: 'It stays empty, or says that access is denied', means: 'It probably keeps servers out', next: 'A home address for shops and news, a phone address for search results and social pages.', more: { to: '/mobile-proxy', text: 'Phone addresses' } },
  { see: 'It opens in the wrong language or currency', means: 'The kind is fine, the country is not', next: 'Choose another country in your dashboard, and take over the new details.' },
]

const faq: Question[] = [
  { q: 'Which proxy: datacenter or residential?', a: 'Try the server address first, because it costs less. Go to a home address when a page treats you as a machine, when you need a certain city, or when one address has to stay for longer than ten minutes.' },
  { q: 'Is there a best datacenter proxy to start with?', a: 'One that you can try for a few dollars, in the country you need, without a monthly plan. The best datacenter proxy services say plainly how long an address stays and what they count. If a datacenter proxy provider leaves that out, ask.' },
  { q: 'A datacenter proxy: buy it, or rent it by the month?', a: 'Rent one by the month if a company has to know your address in advance. In every other case, pay for the data you use, and nothing runs on when you stop.' },
  { q: 'Are server addresses faster than home addresses?', a: 'Often, because a server sits on a big line and a home does not. How fast a page opens also depends on the distance, so pick a country near the website.' },
  { q: 'Can I keep one server address for myself?', a: 'No. All customers share them, and none of them stays for good. If you need one fixed address for a whole month, look for a shop that sells by the piece.', more: { to: '/buy-proxy#private', text: 'What is private here, and what is shared' } },
  { q: 'Does a website notice that I use a datacenter proxy?', a: 'It can see that the address belongs to a hosting company, not whose computer is behind it. Whether it cares is up to the website, and that is what the test above is for.' },
]
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Datacenter proxy" />
          <h1 class="pp-h1">Cheap datacenter proxies: the address of a server, not of a home</h1>
          <p class="pp-lead">A proxy is a stand-in: it asks for web pages in your place, under its own address. With a datacenter proxy, that address belongs to a server in a hall full of computers. It is the cheapest kind we have, with one catch: a website can find out that it is no household.</p>
          <StartForm id="start-datacenter" />
          <ul class="pp-facts">
            <li>from <b>{{ price }}</b> a GB</li>
            <li><b>{{ FACTS.countries }}</b> countries</li>
          </ul>
        </div>
        <SameMoney />
      </div>
    </section>

    <section class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Data center proxies: what does the website read?</h2>
          <p class="pp-lead">A data center is a hall where computers run day and night. Websites, shops and apps live there. The address of each computer is registered to a hosting company, and a website can look that up. So it reads: a server, in this country. In some shops you buy data center proxies under a shorter name, dc proxies. A dc proxy is the same thing.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Pages that do not mind</h3>
            <p class="pp-soft">Price lists, public records, timetables, manuals, your own website. Most of them answer everybody the same way, and a home address would only cost you more.</p>
          </div>
          <div>
            <h3 class="pp-h3">Pages that do</h3>
            <p class="pp-soft">Many big shops, social pages and search results. They are made for people at home or on a phone, and some ask a server for an extra check or do not answer it at all.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="test" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Best datacenter proxies: let your own ten pages decide</h2>
          <p class="pp-lead">No list can tell you which page lets a server in. So before you plan a month with rotating datacenter proxies, buy the least you can, and find out for a few cents. Open the ten pages you need most through a server address. That takes about 30 MB, {{ usd(TEN_PAGES_GB * floor('datacenter')) }} at the lowest price. Then look at what comes back.</p>
        </div>
        <table class="pp-table">
          <thead><tr><th scope="col">What you see</th><th scope="col">What it means</th><th scope="col">What to do</th></tr></thead>
          <tbody>
            <tr v-for="s in signs" :key="s.see"><th scope="row">{{ s.see }}</th><td data-l="It means">{{ s.means }}</td><td data-l="Do this"><span>{{ s.next }} <NuxtLink v-if="s.more" :to="s.more.to" class="pp-link">{{ s.more.text }}</NuxtLink></span></td></tr>
          </tbody>
        </table>
        <p class="pp-soft mt-7">All three kinds draw on the same balance, and ${{ FACTS.minCrypto }} is enough to open a server address and a home address next to each other. If the answer is no, the test cost you cents, not a monthly plan.</p>
      </div>
    </section>

    <section id="rotating" class="pp-band pp-coral">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Buy rotating datacenter proxies: a new address each time, or ten minutes of the same</h2>
          <p class="pp-lead">A rotating datacenter proxy takes another server for every new connection. Datacenter rotating proxies suit reading, comparing and lists. Switch to Sticky, and you keep one for about ten minutes. Another number cannot be set.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">You can pick a country, not a city</h3>
            <p class="pp-soft">The address is that of a hall, not of a neighborhood. If the town matters, take a home or a phone address.</p>
          </div>
          <div>
            <h3 class="pp-h3">Changes are not counted</h3>
            <p class="pp-soft">Data center rotating proxies and sticky ones cost the same, however often the address changes. With a rotating datacenter proxy, buy enough data for the pages you want to open. How many addresses they use does not matter. <NuxtLink to="/rotating-proxy" class="pp-link">How long each kind can stay</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <section id="buy" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Buy datacenter proxies by the gigabyte: what ${{ FACTS.minCrypto }} gets you</h2>
          <p class="pp-lead">About {{ firstGb('datacenter', FACTS.minCrypto) }} GB the first time, or {{ firstPages('datacenter', FACTS.minCrypto) }} web pages. That is the smallest top-up with crypto, by card it is ${{ FACTS.minCard }}. Bigger ones lower the price step by step, down to {{ price }} a GB, and unused credit waits for the next time.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">A cheap datacenter proxy by the piece: who it suits</h3>
            <p class="pp-soft">Datacenter proxies for sale come in two forms, by the piece and by the gigabyte. Many datacenter proxy providers rent out a number of addresses for a month. Take that when one fixed address has to work all month. For a few pages here and there, even the cheapest datacenter proxies by the piece are the wrong buy: you pay for thirty days and use three.</p>
            <p class="pp-soft mt-3">You do not have to buy datacenter proxy servers for any of this. The machines stand in their hall already. If you buy datacenter proxy server access, you get a login, and what you pay for is the data you send through them.</p>
          </div>
          <div>
            <h3 class="pp-h3">Three steps to buy rotating datacenter proxy access, then the test above</h3>
            <ol class="pp-list steps">
              <li><span>Open an account with your email, and top up.</span></li>
              <li><span>Choose Datacenter and a country. Session mode stands on Rotating already.</span></li>
              <li><span>Take host, port, username and password, and fill them into <NuxtLink to="/proxy-settings#devices" class="pp-link">the proxy page of your device</NuxtLink> or into a program.</span></li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section id="questions" class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Still not sure about a server address?</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <h2 class="pp-h1">Start with the cheapest address and see how far it gets you</h2>
        <StartForm id="start-datacenter-end" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.steps { margin: 12px 0 0; }
.pp-table tbody th { width: 34%; }
.pp-table td:nth-child(2) { width: 24%; }
@media (max-width: 859px) { .pp-table tbody th, .pp-table td:nth-child(2) { width: auto; } }
</style>
