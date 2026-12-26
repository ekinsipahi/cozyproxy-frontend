<script setup lang="ts">
/**
 * Five web pages as five letters, for /rotating-proxy: on "Rotating" every letter has another
 * sender, on "Sticky" one home sends them all. "Open five more" shows that the country stays.
 * The addresses are examples from the range reserved for documentation (data/letter.ts).
 */
import { LETTER_COUNTRIES, LETTER_KINDS } from '~/data/letter'

const HOMES: Array<[number, string]> = [[24, 'Berlin'], [87, 'Hamburg'], [141, 'Leipzig'], [6, 'Cologne'], [203, 'Munich'], [58, 'Bremen'], [172, 'Dresden'], [119, 'Stuttgart'], [35, 'Essen'], [230, 'Nuremberg']]
const land = LETTER_COUNTRIES[0]!
const net = LETTER_KINDS[0]!.net
const sticky = ref(false)
const round = ref(0)
const letters = computed(() => [0, 1, 2, 3, 4].map((i) => {
  const page = round.value * 5 + i
  const [last, city] = HOMES[sticky.value ? 0 : page % HOMES.length]!
  return { page: page + 1, from: `${net}.${last}`, city }
}))
</script>

<template>
  <div class="stack">
    <p class="pp-soft">Five pages, opened one after the other. This is the sender each website reads:</p>
    <div class="top">
      <div role="group" aria-label="What the address does">
        <button type="button" class="pp-pick" :aria-pressed="!sticky" @click="sticky = false">Rotating</button>
        <button type="button" class="pp-pick" :aria-pressed="sticky" @click="sticky = true">Sticky</button>
      </div>
      <button type="button" class="pp-btn2" @click="round = (round + 1) % 20">Open five more pages</button>
    </div>
    <ol aria-live="polite">
      <li v-for="l in letters" :key="l.page">
        <span class="no">page {{ l.page }}</span>
        <span class="from"><b>{{ l.from }}</b>{{ l.city }}, {{ land.name }}</span>
        <svg viewBox="0 0 60 40" aria-hidden="true" v-html="land.flag" />
      </li>
    </ol>
    <p class="pp-tiny">{{ sticky ? 'One home sends all of them, until the time is up or that home goes offline.' : 'The country you pick stays. The address is another one each time.' }} The addresses are examples.</p>
  </div>
</template>

<style scoped>
.stack { display: grid; gap: 18px; }
.top { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; justify-content: space-between; }
.top > div { display: flex; gap: 8px; }
ol { display: grid; gap: 10px; }
li {
  display: grid; grid-template-columns: 66px minmax(0, 1fr) auto; gap: 14px; align-items: center; max-width: none; padding: 11px 16px 11px 14px;
  border-left: 12px solid transparent; border-radius: 9px; background: linear-gradient(172deg, #fff, #E3E9EF) padding-box, var(--airmail) border-box;
  color: var(--text); font-size: 16px; line-height: 1.35;
}
.no { color: var(--text-mute); white-space: nowrap; }
.from { color: var(--text-soft); }
.from b { display: block; font: 600 clamp(18px, 2vw, 22px)/1.3 "IBM Plex Mono", ui-monospace, monospace; letter-spacing: -0.04em; color: var(--ink); }
li svg { width: 45px; height: 30px; border: 1px solid rgb(0 0 0 / 0.13); }
@media (min-width: 1100px) {
  li:nth-child(2) { margin-inline: 14px -14px; } li:nth-child(3) { margin-inline: 28px -28px; }
  li:nth-child(4) { margin-inline: 14px -14px; }
}
@media (max-width: 480px) { li { grid-template-columns: 58px minmax(0, 1fr) auto; gap: 10px; padding-inline: 11px; } li svg { width: 36px; height: 24px; } }
</style>
