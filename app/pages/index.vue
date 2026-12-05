<script setup lang="ts">
/**
 * ProxyPal home: one console. The block-letter wordmark, the working line
 * builder (pool, country, session → the line and the request that uses it),
 * then the pools, how billing works, the first request step by step, the
 * limits stated plainly, and the questions.
 */
import { ASCII_PAL, ASCII_PROXY } from '~/data/ascii'
import { BILLING, COINS, FACTS, HOME_FAQS, POOLS, usd } from '~/data/site'

const { floor } = usePricing()

useSeoMeta({
  title: 'ProxyPal: Rotating Proxies You Set Up With One Line',
  description: `Residential, mobile and datacenter proxies in ${FACTS.countries} countries. Pick a pool and a country, paste one line into your tool, pay per GB. Crypto from $${FACTS.minCrypto}.`,
  ogTitle: 'ProxyPal: rotating proxies you set up with one line',
  ogDescription: `Pick a pool and a country, paste the line, pay per GB. Crypto from $${FACTS.minCrypto}, no subscription.`,
  ogType: 'website',
})

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))

const stats = computed(() => [
  { k: 'ips', v: FACTS.pool },
  { k: 'countries', v: FACTS.countries },
  { k: 'from', v: `${usd(floor('datacenter'))}/GB` },
  { k: 'min_top_up', v: `$${FACTS.minCrypto}` },
])

const steps = [
  { cmd: 'signup', title: 'Create an account', body: 'An email and a password. No ID, no phone number, no sales call.' },
  { cmd: 'topup', title: 'Add credit', body: `Crypto from $${FACTS.minCrypto} or a card from $${FACTS.minCard}. The first top-up gets ${FACTS.firstTopUpBonusPct}% extra.` },
  { cmd: 'line create', title: 'Open a line', body: 'Choose the pool, the country and rotating or sticky. The dashboard prints the line.' },
  { cmd: 'request', title: 'Send a request', body: 'Paste the line into your tool. The site you call sees the exit IP, not yours.' },
]

const limits = [
  ['static or dedicated IPs', 'not sold: IPs come from a shared pool, a sticky session holds one for up to 120 minutes'],
  ['unlimited plans', 'none: every gigabyte is metered, and credit never expires'],
  ['free trial', `none: the test is a $${FACTS.minCrypto} top-up that stays in your wallet`],
  ['IPv6 exits', 'none: every exit is IPv4'],
]
</script>

<template>
  <div class="console">
    <!-- Hero: the wordmark, the promise, the builder -->
    <section class="border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div class="flex min-w-0 flex-col gap-6">
          <pre class="ascii" aria-hidden="true"><template v-for="(row, i) in ASCII_PROXY" :key="i"><span class="text-pal-fg">{{ row }}</span><span class="text-pal-coral">{{ ASCII_PAL[i] }}</span>{{ '\n' }}</template></pre>
          <h1 class="h-hero">Rotating proxies you set up with <span class="text-pal-coral">one line.</span></h1>
          <p class="lead">
            Residential, mobile and datacenter IPs in {{ FACTS.countries }} countries. Pick a pool and a country, paste the line into
            your scraper, browser or script, and pay for the gigabytes you use.
          </p>
          <StartPrompt id="start-hero" />
          <dl class="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div v-for="s in stats" :key="s.k" class="box px-3.5 py-3">
              <dt class="dim font-mono text-xs">{{ s.k }}</dt>
              <dd class="mt-1 font-mono text-xl font-bold text-pal-fg">{{ s.v }}</dd>
            </div>
          </dl>
        </div>
        <LineBuilder class="min-w-0" />
      </div>
    </section>

    <!-- Pools -->
    <section id="pools" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x flex flex-col gap-8 py-16">
        <div class="flex flex-col gap-3">
          <h2 class="h-prompt">pools --list</h2>
          <p class="lead">Three kinds of exit IP on one wallet. They are set up the same way and differ in what the site on the other end sees.</p>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <article v-for="p in POOLS" :key="p.slug" class="box flex flex-col">
            <div class="box-head">
              <span>{{ p.slug }}/</span>
              <span class="text-pal-green">from {{ usd(floor(p.slug)) }}/GB</span>
            </div>
            <div class="flex flex-1 flex-col gap-4 p-5">
              <h3 class="font-mono text-xl font-bold text-pal-fg">{{ p.name }}</h3>
              <p class="font-mono text-sm text-pal-blue">exits: {{ p.exits }}</p>
              <p class="text-pal-soft">{{ p.pick }}</p>
              <ul class="mt-auto flex flex-wrap gap-2 pt-2 font-mono text-xs">
                <li class="chip !cursor-default">rotating</li>
                <li v-if="p.sticky" class="chip !cursor-default">sticky {{ FACTS.stickyMinMinutes }}–{{ FACTS.stickyMaxMinutes }} min</li>
                <li class="chip !cursor-default">country</li>
                <li v-if="p.city" class="chip !cursor-default">city</li>
                <li class="chip !cursor-default">HTTP(S) · SOCKS5</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Billing -->
    <section id="billing" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-8 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div class="flex flex-col gap-4">
          <h2 class="h-prompt">billing --explain</h2>
          <p class="lead">You top up a wallet and traffic is charged per gigabyte. There is no plan to choose and nothing to cancel.</p>
          <p class="dim font-mono text-xs">accepted coins</p>
          <ul class="flex flex-wrap gap-2">
            <li v-for="c in COINS" :key="c.slug" class="chip !cursor-default"><CoinIcon :slug="c.slug" class="h-4 w-4" />{{ c.ticker }}</li>
            <li class="chip !cursor-default !border-dashed">card</li>
          </ul>
        </div>
        <div class="box overflow-hidden">
          <div class="box-head"><span>billing.conf</span><span>read-only</span></div>
          <dl class="divide-y divide-pal-line font-mono text-sm">
            <div v-for="[k, v] in BILLING" :key="k" class="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4">
              <dt class="text-pal-coral">{{ k }}</dt>
              <dd class="text-pal-soft">{{ v }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- First request -->
    <section id="code" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x flex flex-col gap-8 py-16">
        <div class="flex flex-col gap-3">
          <h2 class="h-prompt">quickstart</h2>
          <p class="lead">From an empty account to a response through the proxy, in four commands' worth of work.</p>
        </div>
        <ol class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <li v-for="(s, i) in steps" :key="s.cmd" class="box flex flex-col gap-3 p-5">
            <span class="font-mono text-xs text-pal-muted">step {{ i + 1 }} of {{ steps.length }}</span>
            <code class="font-mono text-sm text-pal-coral">$ pal {{ s.cmd }}</code>
            <h3 class="font-mono text-lg font-bold text-pal-fg">{{ s.title }}</h3>
            <p class="text-pal-soft">{{ s.body }}</p>
          </li>
        </ol>
        <div class="box overflow-hidden">
          <div class="box-head"><span>check which IP the site sees</span><CopyButton text="curl -x &quot;http://USER:PASS@HOST:PORT&quot; https://api.ipify.org" label="Copy the check command" /></div>
          <pre class="cmd"><span class="k">$</span> curl -x <span class="s">"http://USER:PASS@HOST:PORT"</span> https://api.ipify.org
<span class="c"># prints the exit IP; run it twice on a rotating line and the answer changes</span></pre>
        </div>
        <p class="dim text-sm">The <code class="font-mono text-pal-soft">pal</code> commands above name the steps; they are done in the dashboard or through the API.</p>
      </div>
    </section>

    <!-- Limits, said plainly -->
    <section class="border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-8 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div class="flex flex-col gap-4">
          <h2 class="h-prompt">limits --all</h2>
          <p class="lead">What ProxyPal does not sell, so you find out here and not after topping up.</p>
        </div>
        <div class="box overflow-hidden">
          <dl class="divide-y divide-pal-line text-sm">
            <div v-for="[k, v] in limits" :key="k" class="grid grid-cols-1 gap-1 px-4 py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-4">
              <dt class="font-mono text-pal-yellow">{{ k }}</dt>
              <dd class="text-pal-soft">{{ v }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Questions -->
    <section id="faq" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-8 py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <h2 class="h-prompt">faq</h2>
        <div class="flex flex-col gap-2.5">
          <details v-for="f in HOME_FAQS" :key="f.q" class="box group px-4">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-mono text-[15px] font-semibold text-pal-fg">
              {{ f.q }}
              <span class="shrink-0 text-pal-coral transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="pb-4 text-pal-soft">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- The way in -->
    <section>
      <div class="container-x flex flex-col items-start gap-6 py-16">
        <h2 class="h-hero !text-[clamp(1.5rem,3.2vw,2.3rem)]">Your first line is an email and <span class="text-pal-coral">${{ FACTS.minCrypto }}</span> away.</h2>
        <StartPrompt id="start-end" cta="Start with an email" />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 66 columns of block letters: sized from the viewport so they always fit. */
.ascii {
  margin: 0;
  font-family: "IBM Plex Mono", ui-monospace, Menlo, monospace;
  font-size: min(2.15vw, 13px);
  line-height: 1.05;
  white-space: pre;
  overflow: hidden;
}
@media (min-width: 1024px) {
  .ascii { font-size: min(1.02vw, 13px); }
}
</style>
