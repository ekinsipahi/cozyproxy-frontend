<script setup lang="ts">
/**
 * Public footer. The links come from data/pages.ts, so every public page is linked from every
 * other one. The languages column appears with the first language in data/launched-markets.ts.
 * "Counting of visits" brings the note about Google Analytics back, where Analytics is in use.
 */
import { INTL_MARKETS } from '~/data/intl-markets'
import { LAUNCHED_MARKETS } from '~/data/launched-markets'
import { PUBLIC_PAGES } from '~/data/pages'
import { FACTS, SITE } from '~/data/site'

const year = new Date().getFullYear()
const { available, reopen } = useVisitCount()
const column = (name: string) => PUBLIC_PAGES.filter(p => p.column === name)
const languages = INTL_MARKETS.filter(m => LAUNCHED_MARKETS.includes(m.code))
</script>

<template>
  <footer class="pp-foot" lang="en" dir="ltr">
    <div class="pp-in">
      <div class="pp-cols">
        <div class="pp-stack pp-sender">
          <NuxtLink to="/" class="pp-logo"><LogoMark :size="38" />{{ SITE.name }}</NuxtLink>
          <p>An address in {{ FACTS.countries }} countries, lent by the gigabyte. Stuck? Write us a ticket from your dashboard, and a person answers.</p>
        </div>
        <nav aria-labelledby="pp-f1">
          <h2 id="pp-f1">Read up</h2>
          <ul><li v-for="p in column('guides')" :key="p.path"><NuxtLink :to="p.path">{{ p.label }}</NuxtLink></li></ul>
        </nav>
        <nav aria-labelledby="pp-f4">
          <h2 id="pp-f4">Kinds of proxy</h2>
          <ul><li v-for="p in column('kinds')" :key="p.path"><NuxtLink :to="p.path">{{ p.label }}</NuxtLink></li></ul>
        </nav>
        <nav aria-labelledby="pp-f2">
          <h2 id="pp-f2">The shop</h2>
          <ul>
            <li v-for="p in column('shop')" :key="p.path"><NuxtLink :to="p.path">{{ p.label }}</NuxtLink></li>
            <li><NuxtLink to="/register">Open an account</NuxtLink></li>
            <li><NuxtLink to="/login">Log in</NuxtLink></li>
          </ul>
        </nav>
        <nav aria-labelledby="pp-f3">
          <h2 id="pp-f3">House rules</h2>
          <ul>
            <li v-for="p in column('rules')" :key="p.path"><NuxtLink :to="p.path">{{ p.label }}</NuxtLink></li>
            <li v-if="available"><button type="button" @click="reopen()">Counting of visits</button></li>
          </ul>
        </nav>
      </div>
      <nav v-if="languages.length" class="pp-line" aria-label="Languages">
        <NuxtLink v-for="m in languages" :key="m.code" :to="`/${m.code}/${m.home}`" :lang="m.hreflang">{{ m.nativeName }}</NuxtLink>
      </nav>
      <p class="pp-line"><span>© {{ year }} {{ SITE.name }}</span><span>No subscription. Credit does not expire.</span></p>
    </div>
  </footer>
</template>
