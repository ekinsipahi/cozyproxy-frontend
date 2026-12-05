<script setup lang="ts">
/**
 * The home page's working example: pick a pool, a country and a session type,
 * and read the proxy line and the request that uses it. Nothing is sent
 * anywhere: it shows the shape of what the dashboard hands out. HOST, PORT,
 * USER and PASS stay placeholders (real values belong to an account, and
 * the username form differs per pool, so none is invented here).
 */
import { BUILDER_COUNTRIES, FACTS, POOLS, usd, type PoolSlug } from '~/data/site'

const { floor } = usePricing()

const pool = ref<PoolSlug>('residential')
const country = ref('us')
const sticky = ref(false)
const lang = ref<'curl' | 'python' | 'node'>('curl')

const current = computed(() => POOLS.find(p => p.slug === pool.value)!)
watch(pool, () => { if (!current.value.sticky) sticky.value = false })

// The dashboard writes these choices into the username it hands out; the exact
// form differs per pool, so the example keeps USER as a placeholder.
const spec = computed(() => `# ${current.value.name.toLowerCase()} · ${countryName.value}\n# ${sticky.value ? `same IP up to ${FACTS.stickyMaxMinutes} min` : 'new IP per request'} · from ${usd(floor(pool.value))}/GB`)
const line = 'HOST:PORT:USER:PASS'
const url = 'http://USER:PASS@HOST:PORT'
const snippet = computed(() => {
  if (lang.value === 'python') return `import requests\n\nproxy = "${url}"\nr = requests.get("https://example.com", proxies={"http": proxy, "https": proxy}, timeout=30)\nprint(r.status_code)`
  if (lang.value === 'node') return `import { ProxyAgent, fetch } from "undici"\n\nconst dispatcher = new ProxyAgent("${url}")\nconst r = await fetch("https://example.com", { dispatcher })\nconsole.log(r.status)`
  return `curl -x "${url}" https://example.com`
})
const countryName = computed(() => BUILDER_COUNTRIES.find(c => c.code === country.value)!.name)
</script>

<template>
  <div class="box overflow-hidden">
    <div class="box-head">
      <span>proxy-line.builder</span>
      <span class="hidden sm:inline">{{ current.name }} · {{ countryName }} · {{ sticky ? `sticky, up to ${FACTS.stickyMaxMinutes} min` : 'new IP per request' }}</span>
    </div>

    <div class="flex flex-col gap-4 p-4 sm:p-5">
      <fieldset class="flex flex-col gap-2">
        <legend class="dim mb-2 font-mono text-xs">--pool</legend>
        <div class="flex flex-wrap gap-2">
          <button v-for="p in POOLS" :key="p.slug" type="button" class="chip" :aria-pressed="pool === p.slug" @click="pool = p.slug">
            {{ p.name }} <span class="dim">from {{ usd(floor(p.slug)) }}/GB</span>
          </button>
        </div>
      </fieldset>
      <fieldset class="flex flex-col gap-2">
        <legend class="dim mb-2 font-mono text-xs">--country</legend>
        <div class="flex flex-wrap gap-2">
          <button v-for="c in BUILDER_COUNTRIES" :key="c.code" type="button" class="chip" :aria-pressed="country === c.code" @click="country = c.code">
            {{ c.code.toUpperCase() }} <span class="dim hidden sm:inline">{{ c.name }}</span>
          </button>
          <span class="chip dim !border-dashed">+{{ FACTS.countries }} more</span>
        </div>
      </fieldset>
      <fieldset class="flex flex-col gap-2">
        <legend class="dim mb-2 font-mono text-xs">--session</legend>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="chip" :aria-pressed="!sticky" @click="sticky = false">rotating</button>
          <button type="button" class="chip disabled:cursor-not-allowed disabled:opacity-40" :aria-pressed="sticky" :disabled="!current.sticky" @click="sticky = true">
            sticky <span class="dim">{{ FACTS.stickyMinMinutes }}–{{ FACTS.stickyMaxMinutes }} min</span>
          </button>
        </div>
      </fieldset>
    </div>

    <div class="border-t border-pal-line">
      <div class="box-head !border-b-0">
        <span>your line</span>
        <CopyButton :text="line" label="Copy the proxy line" />
      </div>
      <pre class="cmd !pt-0" aria-live="polite"><span class="c">{{ spec }}</span>
<span class="g">{{ line }}</span></pre>
      <p class="dim px-4 pb-4 text-sm">The dashboard writes your choices into the username of the line it gives you.</p>
    </div>

    <div class="border-t border-pal-line">
      <div class="box-head">
        <div class="flex gap-1" role="tablist" aria-label="Language">
          <button
            v-for="l in (['curl', 'python', 'node'] as const)" :key="l" type="button" role="tab" :aria-selected="lang === l"
            class="rounded px-2 py-1 transition" :class="lang === l ? 'bg-pal-raised text-pal-fg' : 'hover:text-pal-soft'" @click="lang = l"
          >{{ l }}</button>
        </div>
        <CopyButton :text="snippet" label="Copy the code" />
      </div>
      <pre class="cmd">{{ snippet }}</pre>
    </div>
  </div>
</template>
