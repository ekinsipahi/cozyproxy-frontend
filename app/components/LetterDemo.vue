<script setup lang="ts">
/**
 * The letter on the home page. The grey one carries the visitor's own address, read in the
 * browser (useMyAddress); the airmail envelope over it shows the sender a website would read
 * after picking a country and a kind of address. `v-model:country` lets the page use the
 * picked country further down.
 */
import { LETTER_COUNTRIES, LETTER_KINDS, type LetterCountry } from '~/data/letter'
import { usd } from '~/data/site'

const country = defineModel<LetterCountry>('country', { required: true })
const { floor } = usePricing()
const { now, place, state, asking, ask } = useMyAddress()
const kind = ref(LETTER_KINDS[0]!)
const sender = computed(() => `${kind.value.net}.${country.value.last}`)
const from = computed(() => (kind.value.city ? `${country.value.city}, ${country.value.name}` : country.value.name))

// Somebody from the first country on the list should see the sender change, too.
let touched = false
function pick(c: LetterCountry) { touched = true; country.value = c }
watch(now, (mine) => {
  if (!touched && mine?.country === country.value.code) country.value = LETTER_COUNTRIES.find(c => c.code !== mine.country)!
})
</script>

<template>
  <div>
    <div class="pp-mail">
      <div class="pp-old" data-nosnippet>
        <span>What's my IP? This one, right now:</span>
        <b :class="{ 'pp-six': now?.version === 6 }" aria-live="polite">{{ state === 'ok' ? now!.ip : state === 'wait' ? 'reading it…' : 'not readable just now' }}</b>
        <span class="pp-place">{{ state === 'ok' ? place || 'the place is not known' : '\u00A0' }}</span>
        <span class="pp-said">Read for this page, not kept by us.</span>
        <button type="button" class="pp-btn2 mt-2 justify-self-start" :disabled="asking" @click="ask()">Check IP address again</button>
      </div>
      <div class="pp-env">
        <div class="pp-from" aria-live="polite">
          <span class="pp-k">From</span>
          <b>{{ sender }}</b>
          <span>{{ from }}</span>
          <span>{{ kind.line }}</span>
        </div>
        <div class="pp-stamp">
          <svg viewBox="0 0 60 40" aria-hidden="true" v-html="country.flag" />
          <b>{{ usd(floor(kind.slug)) }}</b>
          <small>a GB and up</small>
        </div>
        <svg class="pp-mark" viewBox="0 0 172 92" fill="none" stroke="#1F2328" stroke-width="2.4" aria-hidden="true">
          <circle cx="46" cy="46" r="42" /><circle cx="46" cy="46" r="28" /><path d="M34 37 43 46 34 55M47 46H52" /><circle cx="59" cy="46" r="4" fill="#1F2328" />
          <path d="M92 24q10-9 20 0t20 0 20 0 18-3M94 38q10-9 20 0t20 0 20 0 16-3M94 52q10-9 20 0t20 0 20 0 16-3M92 66q10-9 20 0t20 0 20 0 18-3" />
        </svg>
        <div class="pp-to"><span class="pp-k">To</span><b>any website you open</b></div>
      </div>
    </div>
    <div class="pp-picks">
      <div role="group" aria-label="Country">
        <button v-for="c in LETTER_COUNTRIES" :key="c.code" type="button" class="pp-pick" :aria-pressed="c.code === country.code" @click="pick(c)">
          <svg viewBox="0 0 60 40" aria-hidden="true" v-html="c.flag" />{{ c.name }}
        </button>
      </div>
      <div role="group" aria-label="Kind of address">
        <button v-for="k in LETTER_KINDS" :key="k.slug" type="button" class="pp-pick" :aria-pressed="k.slug === kind.slug" @click="kind = k">{{ k.name }}</button>
      </div>
      <p class="pp-tiny">Try it: pick a country and a kind of address. The sender on the envelope is an example, the grey letter is really yours.</p>
    </div>
  </div>
</template>
