<script setup lang="ts">
/**
 * Native-language page (Hungarian, Uzbek, Bengali, Bulgarian, Azerbaijani,
 * Serbian), in CozyProxy's plain style: the answer first, the sign-up form,
 * the written sections, the questions, then every other page of the same
 * language. Anything not registered, and every language that is not switched
 * on in launched-markets.ts, is a 404. Only the pages of the
 * visitor's own language are loaded (intl-pages/<lang>.ts, on demand); the
 * hreflang links need every language, so they are worked out on the server
 * and travel in the page's state.
 */
import { findMarket, type IntlPage } from '~/data/intl-markets'
import { LAUNCHED_MARKETS } from '~/data/launched-markets'
import { FACTS, usd, type PoolSlug } from '~/data/site'

const route = useRoute()
const requestURL = useSiteURL()
const { floor } = usePricing()
const LOADERS = import.meta.glob<{ default: IntlPage[] }>('../../data/intl-pages/*.ts')

const market = findMarket(String(route.params.market || ''))
const load = market && LAUNCHED_MARKETS.includes(market.code) ? LOADERS[`../../data/intl-pages/${market.code}.ts`] : undefined
const pages: IntlPage[] = load ? ((await load()).default || []) : []
const page = pages.find(p => p.slug === String(route.params.slug || ''))
if (!market || !page) throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })

const alternates = useState<Array<{ hreflang: string; path: string }>>(`intl-alt:${market.code}/${page.slug}`, () => [])
if (import.meta.server) {
  const { alternatesOf } = await import('~/data/intl')
  alternates.value = alternatesOf(page)
}

const POOLS: string[] = ['residential', 'mobile', 'datacenter']
const pool = (page.pool || (POOLS.includes(page.group) ? page.group : 'datacenter')) as PoolSlug
const priceFrom = computed(() => market.ui.priceFrom.replace('{price}', usd(floor(pool))))
const note = market.ui.note.replace('{crypto}', `$${FACTS.minCrypto}`).replace('{card}', `$${FACTS.minCard}`)
const related = pages.filter(p => p.slug !== page.slug)
const hasHome = market.home !== page.slug && pages.some(p => p.slug === market.home)

useHead({
  htmlAttrs: { lang: market.hreflang, dir: market.dir },
  link: alternates.value.map(a => ({ rel: 'alternate', hreflang: a.hreflang, href: `${requestURL.origin}${a.path}` })),
})
useSeoMeta({ title: page.title, description: page.description, ogTitle: page.title, ogDescription: page.description, ogType: 'website', ogLocale: market.hreflang })
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: market.hreflang,
  mainEntity: page.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}))
</script>

<template>
  <div class="console native" :lang="market!.hreflang" :dir="market!.dir">
    <section class="border-b border-pal-line">
      <div class="container-x flex flex-col items-start gap-6 py-12 md:py-16">
        <NuxtLink v-if="hasHome" :to="`/${market!.code}/${market!.home}`" class="eyebrow-pal transition hover:text-pal-fg">CozyProxy · {{ market!.nativeName }}</NuxtLink>
        <p v-else class="eyebrow-pal">CozyProxy · {{ market!.nativeName }}</p>
        <h1 class="h-hero max-w-4xl">{{ page!.h1 }}</h1>
        <MyIp
          v-if="page!.tool === 'my-ip'"
          :title="market!.ui.ipTitle" :country="market!.ui.ipCountry" :note="market!.ui.ipNote"
          :wait="market!.ui.ipWait" :fail="market!.ui.ipFail" :lang="market!.hreflang"
        />
        <p class="lead">{{ page!.lead }}</p>
        <StartPrompt :id="`start-${market!.code}-${page!.slug}`" :cta="market!.ui.cta" :label="market!.ui.email" :note="note" />
        <p class="text-[15px] font-semibold text-pal-coral">{{ priceFrom }}</p>
      </div>
    </section>

    <section v-if="page!.sections.length" class="border-b border-pal-line">
      <div class="container-x flex max-w-3xl flex-col gap-11 py-14 md:py-16">
        <div v-for="s in page!.sections" :key="s.h2" class="flex min-w-0 flex-col gap-4">
          <h2 class="h-title">{{ s.h2 }}</h2>
          <div class="guide" v-html="s.html" />
        </div>
      </div>
    </section>

    <section v-if="page!.faqs.length" class="border-b border-pal-line">
      <div class="container-x grid grid-cols-1 items-start gap-x-12 gap-y-8 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <h2 class="h-title">{{ market!.ui.faqTitle }}</h2>
        <div class="flex min-w-0 flex-col gap-2.5">
          <details v-for="f in page!.faqs" :key="f.q" class="card-pal group px-5">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-semibold text-pal-fg">
              {{ f.q }}
              <span class="shrink-0 text-xl text-pal-coral transition group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p class="pb-5 text-pal-soft">{{ f.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <section v-if="related.length" class="border-b border-pal-line">
      <nav class="container-x flex flex-col gap-7 py-16" :aria-label="market!.ui.more">
        <h2 class="h-title">{{ market!.ui.more }}</h2>
        <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="p in related" :key="p.slug" class="min-w-0">
            <NuxtLink :to="`/${p.market}/${p.slug}`" class="card-pal flex h-full items-center justify-between gap-3 px-5 py-4 text-[17px] font-medium text-pal-fg transition hover:border-pal-coral">
              <span class="min-w-0">{{ p.nav || p.h1 }}</span><span class="shrink-0 text-pal-coral" aria-hidden="true">→</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </section>

    <section>
      <div class="container-x flex flex-col items-start gap-6 py-16">
        <h2 class="h-title">{{ market!.ui.start }}</h2>
        <StartPrompt :id="`start-end-${market!.code}-${page!.slug}`" :cta="market!.ui.cta" :label="market!.ui.email" :note="note" />
      </div>
    </section>
  </div>
</template>
