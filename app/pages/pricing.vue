<script setup lang="ts">
/**
 * What a proxy costs, explained through what a gigabyte is and how many somebody needs.
 * Only the lowest price of each kind stands here (usePricing); the full table is in the
 * dashboard.
 *
 * Figures, checked on 25 December 2026: the median web page weighs 2,900 KB on a computer
 * (HTTP Archive, Page Weight report, 1 December 2026, httparchive.org/reports/page-weight),
 * so a GB is about 350 of them; an hour of video takes up to 3 GB in HD (help.netflix.com/en/node/87).
 */
import { FACTS, PAY_WITH, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor } = usePricing()

const title = 'What does a proxy cost? Explained by the gigabyte | ProxyPal'
const description = computed(() => `What a gigabyte is, how many you need in a month, and what that costs: from ${usd(floor('datacenter'))} a GB, no subscription, and credit that does not expire.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

const list = computed(() => [
  { name: 'Server address', price: usd(floor('datacenter')), line: 'for pages that do not mind a server' },
  { name: 'Home address', price: usd(floor('residential')), line: 'for shops and everyday pages' },
  { name: 'Phone address', price: usd(floor('mobile')), line: 'for social pages and search results' },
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

const faq = computed<Question[]>(() => [
  { q: 'Why does it say “from”?', a: 'Because these are the prices of the lowest step, the one you reach with a big top-up. With a small one a gigabyte costs more, and your dashboard shows your own price before you pay anything.' },
  { q: 'Can my price go up again?', a: 'Not because of a smaller top-up. The step you reached once stays yours, whatever amount comes next.' },
  { q: `Is $${FACTS.minCrypto} enough to try it?`, a: `Yes. $${FACTS.minCrypto} covers at least one gigabyte of any kind of address, which is a few hundred web pages. By card the smallest amount is $${FACTS.minCard}.` },
  { q: 'What happens when the credit is used up?', a: 'The proxy stops, and pages stop loading while it is switched on. Nothing is charged by itself. Turn the proxy off and you are online as before, or add credit and go on.' },
  { q: 'Is there a flat rate?', a: 'No. Every gigabyte is counted, so somebody who reads the news does not pay for somebody who watches films all day.' },
  { q: 'What if I change my mind?', a: 'Within 14 days you can ask for whatever you have not used of a top-up.', more: { to: '/legal/refunds', text: 'How refunds work' } },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="What it costs" />
          <h1 class="pp-h1">What does a proxy cost?</h1>
          <p class="pp-lead">Here, as much as you use. You put credit on one balance, and it goes down with every gigabyte that travels through your proxy. There is no monthly price, and nothing renews by itself.</p>
          <StartForm id="start-pricing" />
        </div>
        <div class="pp-card pp-paper !max-w-none">
          <h2 class="pp-h3">One gigabyte (GB) through a</h2>
          <dl class="pp-rows mt-4">
            <div v-for="p in list" :key="p.name" class="!grid-cols-[minmax(0,1fr)_auto] !gap-x-4">
              <dt>{{ p.name }}<span class="block text-base font-normal text-muted">{{ p.line }}</span></dt>
              <dd class="text-right"><small class="text-muted">from</small> <b class="text-[30px] !font-bold leading-none tracking-tight !text-brand">{{ p.price }}</b></dd>
            </div>
          </dl>
          <p class="pp-tiny mt-4">In US dollars. All three draw on the same balance.</p>
        </div>
      </div>
    </section>

    <section id="gigabyte" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What is a gigabyte, and how many do I need?</h2>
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
            <p class="pp-soft">a month. Through a home address that is {{ usd(need * floor('residential')) }} at the lowest price, and more while you top up in small amounts. The next part says why.</p>
          </div>
        </div>
        <p class="pp-tiny mt-5">The weight of a page is the middle value HTTP Archive measured for December 2026 on a computer. For video we take the 3 GB an hour that Netflix names as the most for HD. Pictures and long pages need more, plain text needs less.</p>
        <p class="pp-lead mt-8">If the number is high, it is nearly always the video. Watch it without the proxy, and keep the proxy for the pages where the country matters.</p>
      </div>
    </section>

    <section id="falls" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How the price falls</h2>
          <p class="pp-lead">Every kind of address has a few price steps. Your biggest single top-up decides which one is yours, and you keep it. The prices at the top of this page are the last step, so a small top-up starts higher. You see your own number in the dashboard before you pay, not afterwards.</p>
        </div>
        <ol class="pp-steps">
          <li><span class="pp-n" aria-hidden="true">1</span><h3 class="pp-h3">Start small</h3><p class="pp-soft">${{ FACTS.minCrypto }} with crypto, ${{ FACTS.minCard }} by card. Either covers at least one gigabyte of any kind.</p></li>
          <li><span class="pp-n" aria-hidden="true">2</span><h3 class="pp-h3">Get the first-time extra</h3><p class="pp-soft">The first top-up counts for {{ FACTS.firstTopUpBonusPct }}% more: pay $50 and use $55.</p></li>
          <li><span class="pp-n" aria-hidden="true">3</span><h3 class="pp-h3">Top up more only when you know you need it</h3><p class="pp-soft">A bigger amount in one go lowers the price from then on. Two small ones do not add up for this.</p></li>
        </ol>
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
          <h2 class="pp-h2">How you can pay</h2>
          <p class="pp-lead">By card on the page of the payment company, or with one of these coins. We never see your full card number. For a transfer in crypto the network takes a fee of its own, and none of it reaches us.</p>
        </div>
        <ul class="pp-coins" aria-label="Ways to pay">
          <li v-for="c in PAY_WITH" :key="c.slug"><CoinIcon :slug="c.slug" />{{ c.name }} <small v-if="c.note">{{ c.note }}</small></li>
        </ul>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Questions about money</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <div class="pp-stack">
          <h2 class="pp-h2">Start with ${{ FACTS.minCrypto }} and see how far it goes</h2>
          <p class="pp-lead">New to proxies? <NuxtLink to="/#what" class="pp-link">Read what one does first</NuxtLink>, it takes three minutes.</p>
        </div>
        <StartForm id="start-pricing-end" />
      </div>
    </section>
  </div>
</template>
