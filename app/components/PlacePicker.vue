<script setup lang="ts">
/**
 * The home page's picture of what a proxy does: choose a country and a kind
 * of connection, and read what a website will see. Nothing is sent anywhere.
 * The data-* hooks let a static preview of this page drive it without the app.
 */
import { FACTS, PICKER_COUNTRIES, POOLS, usd, type PoolSlug } from '~/data/site'

const { floor } = usePricing()
const country = ref('DE')
const kind = ref<PoolSlug>('residential')
const pool = computed(() => POOLS.find(p => p.slug === kind.value)!)
const place = computed(() => PICKER_COUNTRIES.find(c => c.code === country.value)!)
</script>

<template>
  <div class="card-pal overflow-hidden" data-picker>
    <div class="flex flex-col gap-5 p-5 sm:p-6">
      <p class="text-lg font-semibold text-pal-fg">Try it: where do you want to appear?</p>

      <fieldset class="flex flex-col gap-2.5">
        <legend class="mb-2.5 text-sm text-pal-muted">Country</legend>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="c in PICKER_COUNTRIES" :key="c.code" type="button" class="pick" :aria-pressed="country === c.code"
            :data-country="c.code" :data-name="c.name" @click="country = c.code"
          ><span class="pick-code">{{ c.code }}</span>{{ c.name }}</button>
        </div>
        <p class="text-sm text-pal-muted">…and {{ FACTS.countries }} countries more after you sign up.</p>
      </fieldset>

      <fieldset class="flex flex-col gap-2.5">
        <legend class="mb-2.5 text-sm text-pal-muted">Kind of connection</legend>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="p in POOLS" :key="p.slug" type="button" class="pick" :aria-pressed="kind === p.slug"
            :data-kind="p.slug" :data-sees="p.sees" :data-price="usd(floor(p.slug))" @click="kind = p.slug"
          >{{ p.name }}</button>
        </div>
      </fieldset>
    </div>

    <!-- What happens: you, the proxy, what the website sees -->
    <div class="border-t border-pal-line bg-pal-bg/60 p-5 sm:p-6" aria-live="polite">
      <ol class="route">
        <li class="route-stop">
          <span class="route-label">You</span>
          <span class="route-value">your own address stays out of sight</span>
        </li>
        <li class="route-arrow" aria-hidden="true">→</li>
        <li class="route-stop">
          <span class="route-label">ProxyPal</span>
          <span class="route-value">passes your request on</span>
        </li>
        <li class="route-arrow" aria-hidden="true">→</li>
        <li class="route-stop route-stop--end">
          <span class="route-label">The website sees</span>
          <span class="route-value !text-pal-fg"><strong data-out="sees">{{ pool.sees }}</strong> in <strong class="text-pal-coral" data-out="place">{{ place.name }}</strong></span>
        </li>
      </ol>
      <p class="mt-4 text-pal-soft">
        This kind costs from <strong class="text-pal-fg" data-out="price">{{ usd(floor(kind)) }}</strong> per GB of data.
        A GB is roughly 400 ordinary web pages.
      </p>
    </div>
  </div>
</template>

<style scoped>
.route { display: grid; grid-template-columns: 1fr; gap: 0.6rem; margin: 0; padding: 0; list-style: none; }
.route-stop { display: flex; flex-direction: column; gap: 0.15rem; padding: 0.8rem 0.95rem; border: 1px solid #30363D; border-radius: 12px; background: #161B22; min-width: 0; }
.route-stop--end { border-color: #D57455; background: rgb(213 116 85 / 0.1); }
.route-label { font-size: 0.8125rem; font-weight: 600; color: #8B949E; }
.route-value { font-size: 0.9375rem; line-height: 1.4; color: #C9D1D9; }
.route-arrow { color: #8B949E; font-size: 1.1rem; line-height: 1; text-align: center; transform: rotate(90deg); }
@media (min-width: 640px) {
  .route { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr) auto minmax(0, 1.5fr); align-items: stretch; }
  .route-arrow { transform: none; align-self: center; }
}
</style>
