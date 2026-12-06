<script setup lang="ts">
/**
 * ProxyPal home, written for someone who has never used a proxy: what it
 * does (appear in the country you choose), a picker that shows it, what
 * people use it for, three steps, the three kinds of connection, pricing in
 * plain sentences, what it is not, and the questions. The technical facts
 * sit in one short section near the end.
 */
import { COINS, DEV_FACTS, FACTS, HOME_FAQS, POOLS, PRICING_POINTS, STEPS, USES, usd } from '~/data/site'

const { floor } = usePricing()
await useIntlAlternates('home')

useSeoMeta({
  title: 'ProxyPal: Proxies Made Simple, Appear in Any Country',
  description: `ProxyPal gives your browser or app an internet address in the country you choose. No technical skills needed, pay only for the data you use. Start from $${FACTS.minCrypto}.`,
  ogTitle: 'ProxyPal: proxies made simple',
  ogDescription: `Appear in the country you choose. Pay only for the data you use, from $${FACTS.minCrypto}. No subscription.`,
  ogType: 'website',
})

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))

const notThis = [
  { title: 'Not a VPN', body: 'It works for the browser or app you set it in, not for your whole device.' },
  { title: 'No fixed address of your own', body: `Addresses come from a shared pool. You can keep the same one for up to ${FACTS.stickyMaxMinutes} minutes.` },
  { title: 'No unlimited plan', body: 'Data is counted and you pay for what you use. Your credit never expires.' },
  { title: 'No free version', body: `The smallest top-up is $${FACTS.minCrypto}, and what you do not use stays yours.` },
]
const devSnippet = 'curl -x "http://USER:PASS@HOST:PORT" https://example.com'
</script>

<template>
  <div class="console">
    <!-- Hero: what it does, and a picker that shows it -->
    <section class="border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-center gap-x-12 gap-y-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div class="flex min-w-0 flex-col gap-6">
          <p class="eyebrow-pal">Proxies made simple</p>
          <h1 class="h-hero">Use the internet as if you were in <span class="text-pal-coral">another country.</span></h1>
          <p class="lead">
            ProxyPal gives your browser, app or tool an internet address (a proxy) in the country you choose. Websites see a
            local visitor. You pay only for the data you use.
          </p>
          <StartPrompt id="start-hero" />
          <ul class="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-pal-soft">
            <li><strong class="text-pal-fg">{{ FACTS.countries }}</strong> countries</li>
            <li><strong class="text-pal-fg">{{ FACTS.pool }}</strong> addresses</li>
            <li>from <strong class="text-pal-fg">{{ usd(floor('datacenter')) }}</strong> per GB</li>
            <li>no subscription</li>
          </ul>
        </div>
        <PlacePicker class="min-w-0" />
      </div>
    </section>

    <!-- What it is for -->
    <section id="uses" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x flex flex-col gap-8 py-16">
        <div class="flex flex-col gap-3">
          <h2 class="h-title">What people use it for</h2>
          <p class="lead">The internet looks different depending on where you are. A proxy lets you see it from somewhere else.</p>
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="u in USES" :key="u.title" class="card-pal flex flex-col gap-2.5 p-5">
            <h3 class="text-lg font-semibold text-pal-fg">{{ u.title }}</h3>
            <p class="text-pal-soft">{{ u.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section id="how" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x flex flex-col gap-8 py-16">
        <div class="flex flex-col gap-3">
          <h2 class="h-title">Three steps, about five minutes</h2>
          <p class="lead">You do not need to know how networks work. If you can copy and paste, you can set this up.</p>
        </div>
        <ol class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <li v-for="(s, i) in STEPS" :key="s.title" class="card-pal flex flex-col gap-3 p-6">
            <span class="step-num" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="text-xl font-semibold text-pal-fg">{{ s.title }}</h3>
            <p class="text-pal-soft">{{ s.body }}</p>
          </li>
        </ol>
        <p class="text-pal-soft">Stuck at any step? Open a ticket in your dashboard and a real person helps you through it.</p>
      </div>
    </section>

    <!-- Three kinds of connection -->
    <section class="border-b border-pal-line">
      <div class="container-x flex flex-col gap-8 py-16">
        <div class="flex flex-col gap-3">
          <h2 class="h-title">Three kinds of connection</h2>
          <p class="lead">All three are set up the same way and paid from the same balance. They differ in what the website sees.</p>
        </div>
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
          <article v-for="p in POOLS" :key="p.slug" class="card-pal flex flex-col gap-3 p-6">
            <div class="flex items-baseline justify-between gap-3">
              <h3 class="text-xl font-semibold text-pal-fg">{{ p.name }}</h3>
              <span class="whitespace-nowrap text-sm text-pal-muted">from <strong class="text-base text-pal-coral">{{ usd(floor(p.slug)) }}</strong> / GB</span>
            </div>
            <p class="text-sm text-pal-muted">{{ p.pro }}</p>
            <p class="text-pal-soft">{{ p.blurb }}</p>
            <p class="mt-auto pt-2 text-sm text-pal-muted">
              {{ p.sticky ? `New address on every visit, or the same one for up to ${FACTS.stickyMaxMinutes} minutes.` : 'New address on every visit.' }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- Pricing -->
    <section id="pricing" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-8 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div class="flex flex-col gap-4">
          <h2 class="h-title">Pay for what you use</h2>
          <p class="lead">Add credit to your account and use it whenever you like. There is no plan to pick and nothing to cancel.</p>
          <p class="text-sm text-pal-muted">Ways to pay</p>
          <ul class="flex flex-wrap gap-2">
            <li v-for="c in COINS" :key="c.slug" class="pay-chip"><CoinIcon :slug="c.slug" class="h-4 w-4" />{{ c.name }}</li>
            <li class="pay-chip">Bank card</li>
          </ul>
        </div>
        <div class="card-pal p-6">
          <ul class="flex flex-col gap-4">
            <li v-for="pt in PRICING_POINTS" :key="pt" class="flex gap-3 text-lg text-pal-soft">
              <span class="tick" aria-hidden="true">✓</span><span>{{ pt }}</span>
            </li>
            <li class="flex gap-3 text-lg text-pal-soft">
              <span class="tick" aria-hidden="true">✓</span>
              <span>Start from <strong class="text-pal-fg">${{ FACTS.minCrypto }}</strong> with crypto or <strong class="text-pal-fg">${{ FACTS.minCard }}</strong> by card. Your first top-up gets {{ FACTS.firstTopUpBonusPct }}% extra.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- What it is not -->
    <section class="border-b border-pal-line">
      <div class="container-x flex flex-col gap-8 py-16">
        <div class="flex flex-col gap-3">
          <h2 class="h-title">Good to know before you start</h2>
          <p class="lead">What ProxyPal is not, so nothing surprises you after you pay.</p>
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article v-for="n in notThis" :key="n.title" class="card-pal flex flex-col gap-2 p-5">
            <h3 class="text-lg font-semibold text-pal-fg">{{ n.title }}</h3>
            <p class="text-pal-soft">{{ n.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Questions -->
    <section id="faq" class="scroll-mt-20 border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-8 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <h2 class="h-title">Questions people ask first</h2>
        <div class="flex flex-col gap-2.5">
          <details v-for="f in HOME_FAQS" :key="f.q" class="card-pal group px-5">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-pal-fg">
              {{ f.q }}
              <span class="shrink-0 text-xl text-pal-coral transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="pb-5 text-pal-soft">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- For people who write code -->
    <section class="border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-6 py-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div class="flex flex-col gap-3">
          <h2 class="h-title !text-[1.35rem]">For developers</h2>
          <p class="text-pal-soft">The same service, in technical terms.</p>
        </div>
        <div class="flex flex-col gap-4">
          <ul class="flex flex-col gap-2 text-pal-soft">
            <li v-for="d in DEV_FACTS" :key="d" class="flex gap-3"><span class="text-pal-coral" aria-hidden="true">•</span><span>{{ d }}</span></li>
          </ul>
          <div class="box overflow-hidden">
            <div class="box-head"><span>one request through a proxy</span><CopyButton :text="devSnippet" label="Copy the example" /></div>
            <pre class="cmd">{{ devSnippet }}</pre>
          </div>
        </div>
      </div>
    </section>

    <!-- The way in -->
    <section>
      <div class="container-x flex flex-col items-start gap-6 py-16">
        <h2 class="h-hero !text-[clamp(1.6rem,3.2vw,2.4rem)]">Ready to try it? It takes an email and <span class="text-pal-coral">${{ FACTS.minCrypto }}.</span></h2>
        <StartPrompt id="start-end" cta="Create my account" />
      </div>
    </section>
  </div>
</template>
