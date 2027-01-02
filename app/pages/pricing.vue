<script setup lang="ts">
/**
 * What a proxy costs, explained through what a gigabyte is and how many somebody needs, then
 * how to spend less and every way to pay. Only the lowest price of each kind stands here
 * (usePricing); the full table is in the dashboard. Which kind to take and how to judge a shop
 * is /buy-proxy.
 *
 * Figures, checked on 25 December 2026: the median web page weighs 2,900 KB on a computer
 * (HTTP Archive, Page Weight report, 1 December 2026, httparchive.org/reports/page-weight),
 * so a GB is about 350 of them; an hour of video takes up to 3 GB in HD (help.netflix.com/en/node/87).
 */
import { FACTS, PAY_WITH, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor, firstGb, firstPages } = usePricing()

const title = 'Affordable proxies: what a gigabyte is and what it costs | CozyProxy'
const description = computed(() => `How many gigabytes you need in a month, what they cost and how to pay for them, by card or crypto. Affordable proxies from ${usd(floor('datacenter'))} a GB, without a monthly bill.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

const list = computed(() => [
  { slug: 'datacenter' as const, name: 'Server address', from: floor('datacenter'), term: 'Datacenter proxy', to: '/datacenter-proxy', line: 'for pages that do not mind a server' },
  { slug: 'residential' as const, name: 'Home address', from: floor('residential'), term: 'Residential proxy', to: '/residential-proxy', line: 'for shops and everyday pages' },
  { slug: 'mobile' as const, name: 'Phone address', from: floor('mobile'), term: 'Mobile proxy', to: '/mobile-proxy', line: 'for social pages and search results' },
])

const PAGE_GB = 0.0029
const VIDEO_GB = 3
const pages = ref(30)
const hours = ref(0)
const need = computed(() => pages.value * 30 * PAGE_GB + hours.value * VIDEO_GB)
const shown = computed(() => (need.value < 10 ? need.value.toFixed(1) : String(Math.round(need.value))))

const included = [
  { h3: 'Changing the country', text: 'Pick another one as often as you like. The price goes by the kind of address, not by the place.' },
  { h3: 'A second device', text: 'Phone and laptop can use the same four details. Only the data they move counts.' },
  { h3: 'A month without a proxy', text: 'Nothing used, nothing paid. Your balance waits for you, and it has no end date.' },
  { h3: 'Asking for help', text: 'Tickets are answered by a person and are not a paid extra.' },
]

/** One honest line for every coin in PAY_WITH. */
const COIN_NOTES: Record<string, string> = {
  bitcoin: 'A sign that says “Buy proxy, Bitcoin accepted” would be true here too, but it is often the slowest coin in this list. On a busy day its fee can eat up a small top-up.',
  monero: 'For people who buy proxies, XMR has one advantage: sums and senders cannot be read on its public chain. If you want to buy proxy with Monero, pick it on the payment page like any other coin.',
  usdt: 'One is meant to be worth a dollar, so you see at once what you pay. To buy proxies with USDT, choose TRC20 or ERC20 on the payment page, and exactly that one in your wallet too. On the wrong network a coin can get lost for good.',
  ethereum: 'If you already own some and want to buy proxies, Ethereum is fine. Look at the fee before you send, it changes with the hour.',
  litecoin: 'Buy proxies with Litecoin if you want little to be lost on the way. Its fee is usually a matter of cents. LTC is its short name, so “buy proxies, LTC” on a sign means this coin.',
  usdc: 'A dollar coin like Tether. The payment page names the network. Take the same one in your wallet.',
  solana: 'Quick, and the fee is usually less than a cent.',
}
const coins = PAY_WITH.filter(c => c.slug !== 'card')

const faq = computed<Question[]>(() => [
  { q: 'Why does it say “from”?', a: 'Because these are the prices of the lowest step, the one you reach with a big top-up. With a small one a gigabyte costs more, and your dashboard shows your own price before you pay anything.' },
  { q: 'Can my price go up again?', a: 'Not because of a smaller top-up. The step you reached once stays yours, whatever amount comes next.' },
  { q: `Is $${FACTS.minCrypto} enough to try it?`, a: `Yes. Even through a phone address, the dearest of the three, it is ${firstGb('mobile', FACTS.minCrypto)} GB the first time, and through a home address ${firstGb('residential', FACTS.minCrypto)} GB. By card the smallest amount is $${FACTS.minCard}.` },
  { q: 'What happens when the credit is used up?', a: 'The proxy stops, and pages stop loading while it is switched on. Nothing is charged by itself. Turn the proxy off and you are online as before, or add credit and go on.' },
  { q: 'I only need it for one afternoon. Where do I buy cheap proxies for that?', a: 'In a shop that sells by use and lets you start small, like this one. Where only a monthly plan is on offer, you pay for the other 29 days as well.', more: { to: '/buy-proxy', text: 'The guide for a first purchase' } },
  { q: 'Is there a flat rate?', a: 'No. Every gigabyte is counted, so somebody who reads the news does not pay for somebody who watches films all day.' },
  { q: 'Which coin is best for a small top-up?', a: 'One with a small fee. People who buy proxies with LTC or Solana keep nearly all of it for the proxy. With Bitcoin or Ethereum, look at the fee first. And if you own no coin yet, a card is less trouble than buying one for this.' },
  { q: 'Buy proxy, PayPal instead of a card: is that possible?', a: 'In some countries. You will not find a button that says “Buy proxy with PayPal”, because the choice comes one step later: the card page is run by Stripe, and it shows PayPal where that is offered. So one customer can buy proxies with PayPal and another never sees it.' },
  { q: 'Should I look for the best proxy for PayPal?', a: 'No. Log in to PayPal, and to your bank, over your own connection. A login from a country you have never been to is exactly what their checks look for.' },
  { q: 'What if I change my mind?', a: 'Within 14 days you can ask for whatever you have not used of a top-up.', more: { to: '/legal/refunds', text: 'How refunds work' } },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="What it costs" />
          <h1 class="pp-h1">Affordable proxies without a monthly bill</h1>
          <p class="pp-lead">What does it cost? As much as you use. You put credit on one balance, and it goes down with every gigabyte that travels through your proxy. There is no monthly price, and nothing renews by itself.</p>
          <StartForm id="start-pricing" />
        </div>
        <div class="pp-card pp-paper !max-w-none">
          <h2 class="pp-h3">One gigabyte (GB) through a</h2>
          <dl class="pp-rows mt-4">
            <div v-for="p in list" :key="p.to" class="!grid-cols-[minmax(0,1fr)_auto] !gap-x-4">
              <dt>{{ p.name }}<span class="block text-base font-normal text-muted"><NuxtLink :to="p.to" class="pp-link">{{ p.term }}</NuxtLink>, {{ p.line }}</span></dt>
              <dd class="text-right"><small class="text-muted">from</small> <b class="text-[30px] !font-bold leading-none tracking-tight !text-brand">{{ usd(p.from) }}</b></dd>
            </div>
          </dl>
          <p class="pp-tiny mt-4">In US dollars. One balance pays for all three.</p>
        </div>
      </div>
    </section>

    <section id="gigabyte" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What is a gigabyte, and how much does a proxy cost in a month?</h2>
          <p class="pp-lead">A gigabyte measures how much data moved, like liters at a pump. An ordinary web page weighs about 2.9 megabytes, so one gigabyte is about 350 of them. Move the two sliders to your own habits.</p>
        </div>
        <div class="pp-sum">
          <div class="pp-stack !gap-7">
            <label for="sum-pages"><span>Web pages a day <b>{{ pages }}</b></span><input id="sum-pages" v-model.number="pages" type="range" min="0" max="300" step="5"></label>
            <label for="sum-hours"><span>Hours of HD video a month <b>{{ hours }}</b></span><input id="sum-hours" v-model.number="hours" type="range" min="0" max="40" step="1"></label>
          </div>
          <div>
            <p class="pp-soft">That is about</p>
            <output for="sum-pages sum-hours">{{ shown }} GB</output>
            <p class="pp-soft">a month. At the lowest price of each kind:</p>
            <dl class="pp-rows mt-3">
              <div v-for="p in list" :key="p.to" class="!grid-cols-[minmax(0,1fr)_auto] !gap-x-4 !py-2"><dt class="!text-[17px] !font-medium">{{ p.name }}</dt><dd><b>{{ usd(need * p.from) }}</b></dd></div>
            </dl>
            <p class="pp-tiny mt-3">It is more while you top up in small amounts. The next part says why.</p>
          </div>
        </div>
        <p class="pp-tiny mt-5">The weight of a page is the middle value HTTP Archive measured for December 2026 on a computer. For video we take the 3 GB an hour that Netflix names as the most for HD. Pictures and long pages need more, plain text needs less.</p>
        <p class="pp-lead mt-8">If the number is high, it is nearly always the video. Watch it without the proxy, and keep the proxy for the pages where the country matters.</p>
      </div>
    </section>

    <section id="falls" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to buy proxies cheap: top up once, not five times</h2>
          <p class="pp-lead">Our proxy pricing in one sentence: the most you ever paid in at once sets your price for a gigabyte, and you keep it. The prices on this page are the last step, so with a small top-up you begin higher up. You see your own number in the dashboard before you pay, not afterwards.</p>
        </div>
        <ol class="pp-steps">
          <li><span class="pp-n" aria-hidden="true">1</span><h3 class="pp-h3">Start small</h3><p class="pp-soft">${{ FACTS.minCrypto }} with crypto, ${{ FACTS.minCard }} by card. Either covers at least one gigabyte of any kind.</p></li>
          <li><span class="pp-n" aria-hidden="true">2</span><h3 class="pp-h3">Get the first-time extra</h3><p class="pp-soft">The first top-up counts for {{ FACTS.firstTopUpBonusPct }}% more: pay $50 and use ${{ 50 + 50 * FACTS.firstTopUpBonusPct / 100 }}.</p></li>
          <li><span class="pp-n" aria-hidden="true">3</span><h3 class="pp-h3">Top up more only when you know you need it</h3><p class="pp-soft">A bigger amount in one go lowers the price from then on. Five small ones do not add up for this. Only after one top-up of $1,000 or more does everything you ever paid in count together.</p></li>
        </ol>
        <h3 id="first" class="pp-h3 mt-14">What your first top-up buys</h3>
        <table class="pp-table !mt-5">
          <thead><tr><th scope="col">Through a</th><th scope="col">${{ FACTS.minCrypto }} with crypto</th><th scope="col">${{ FACTS.minCard }} by card</th></tr></thead>
          <tbody>
            <tr v-for="p in list" :key="p.slug"><th scope="row">{{ p.name }}</th><td :data-l="`$${FACTS.minCrypto}, crypto`"><span><b class="text-fg">{{ firstGb(p.slug, FACTS.minCrypto) }} GB</b>, {{ firstPages(p.slug, FACTS.minCrypto) }} web pages</span></td><td :data-l="`$${FACTS.minCard}, card`"><span><b class="text-fg">{{ firstGb(p.slug, FACTS.minCard) }} GB</b>, {{ firstPages(p.slug, FACTS.minCard) }} web pages</span></td></tr>
          </tbody>
        </table>
        <p class="pp-soft mt-7">The first-time extra is in these numbers. One more thing to know: every proxy you open sets the credit for about one gigabyte aside. It is not spent. Delete the proxy, and what it has not used is there for another one. So ${{ FACTS.minCrypto }} opens a home and a server address next to each other, and ${{ FACTS.minCard }} opens all three kinds.</p>
      </div>
    </section>

    <section id="cheap" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">When are cheap proxy servers cheap in the end?</h2>
          <p class="pp-lead">When your page opens, and when you use up what you paid for. No cheap proxy service can do that part for you, but four habits help.</p>
        </div>
        <ul class="pp-uses">
          <li>
            <h3 class="pp-h3">A cheap proxy server first, a home address only if you must</h3>
            <p class="pp-soft">Server addresses are the cheapest proxies on our list, so try your page with one of those. If it opens, you are done and need nothing dearer. If it does not, take a home address. The balance is the same, and the try has cost you cents. <NuxtLink to="/datacenter-proxy" class="pp-link">When a server address is enough</NuxtLink></p>
          </li>
          <li>
            <h3 class="pp-h3">Price comparison: proxies by the month, by the piece, by the gigabyte</h3>
            <p class="pp-soft">Proxy prices come in these three shapes. By the month is right for a proxy that runs all day. By the piece is right when you need the very same address again and again. By the gigabyte is right for now and then: a hundred pages through a home address are about 0.29 GB, which is {{ usd(100 * PAGE_GB * floor('residential')) }} at our lowest price. The best cheap proxy buy is the one you use up.</p>
          </li>
          <li>
            <h3 class="pp-h3">What to read beside the price at cheap proxy providers</h3>
            <p class="pp-soft">Is it the price of a gigabyte or of a month? Does the credit run out on a date? How much must you buy at least? A cheap proxy provider with nothing to hide answers all three on one page. Even the cheapest proxy providers can turn out dear on one of them. And before you buy cheap proxy server access or “cheap premium proxies”, find out which kind of address is meant. <NuxtLink to="/buy-proxy#private" class="pp-link">What premium and private stand for</NuxtLink></p>
          </li>
          <li>
            <h3 class="pp-h3">The cheapest proxy is sometimes none at all</h3>
            <p class="pp-soft">If a new address is all you need, and not another country, switch your phone from Wi-Fi to mobile data. That costs nothing. Cheap paid proxies are for the rest: a country you choose, and an address you can change when you like. <NuxtLink to="/change-ip-address" class="pp-link">Every way to a new address</NuxtLink></p>
          </li>
        </ul>
      </div>
    </section>

    <section class="pp-band pp-dim">
      <div class="pp-in">
        <h2 class="pp-h2">What costs nothing on top</h2>
        <ul class="pp-uses"><li v-for="i in included" :key="i.h3"><h3 class="pp-h3">{{ i.h3 }}</h3><p class="pp-soft">{{ i.text }}</p></li></ul>
      </div>
    </section>

    <section id="pay" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Never sent a coin? How to buy proxies with crypto, or simply by card</h2>
          <p class="pp-lead">If you have a card, use it. If you already own one of the coins below, that works too, and the smallest amount is lower. Nobody needs to buy a coin only for this.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Buy proxy with credit card: the short way</h3>
            <p class="pp-soft">In your dashboard choose Balance, then Card, then an amount from ${{ FACTS.minCard }}. The payment page belongs to Stripe, so we never see your full card number. Where it offers PayPal, you see that there too. The moment the payment has gone through, your balance shows it.</p>
          </div>
          <div>
            <h3 class="pp-h3">Buy proxy with crypto: a few minutes more</h3>
            <p class="pp-soft">If you came to find out where to buy proxies with crypto: this is such a place, from ${{ FACTS.minCrypto }}. Choose Balance, then Crypto, then an amount. On the payment page you pick the coin, and it shows an address and a sum. Send exactly that sum from your wallet, the app that holds your coins. The credit follows when the network has confirmed it. The network keeps a fee of its own, and none of it reaches us.</p>
          </div>
        </div>
        <dl class="pp-rows mt-10">
          <div v-for="c in coins" :key="c.slug" class="!items-start"><dt><span class="pp-coin"><CoinIcon :slug="c.slug" />{{ c.name }}</span></dt><dd>{{ COIN_NOTES[c.slug] }}</dd></div>
        </dl>
      </div>
    </section>

    <section id="questions" class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Questions about money</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <div class="pp-stack">
          <h2 class="pp-h2">Start with ${{ FACTS.minCrypto }} and see how far it goes</h2>
          <p class="pp-lead">New to proxies? <NuxtLink to="/#what" class="pp-link">Read what one does first</NuxtLink>, or let <NuxtLink to="/buy-proxy#kinds" class="pp-link">three questions pick the kind</NuxtLink>.</p>
        </div>
        <StartForm id="start-pricing-end" />
      </div>
    </section>
  </div>
</template>
