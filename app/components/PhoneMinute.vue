<script setup lang="ts">
/**
 * A phone that gets another address every minute, for /mobile-proxy. The bar on top switches
 * between 4G and 5G on purpose: the address below never says which of the two it was.
 * The addresses are examples from the range reserved for documentation (data/letter.ts).
 */
import { LETTER_COUNTRIES, LETTER_KINDS } from '~/data/letter'

const LAST = [108, 17, 194, 61, 142, 83]
const place = LETTER_COUNTRIES.find(c => c.code === 'GB')!
const net = LETTER_KINDS.find(k => k.slug === 'mobile')!.net
const minute = ref(2)
const clock = (m: number) => `9:${String(41 + (m % 18)).padStart(2, '0')}`
const notes = computed(() => [0, 1, 2].map((back) => {
  const m = minute.value - back
  return { m, time: clock(m), ip: `${net}.${LAST[m % LAST.length]}` }
}))
</script>

<template>
  <div class="hold">
    <div class="phone">
      <p class="bar"><span>{{ clock(minute) }}</span><span class="net">{{ minute % 2 ? '5G' : '4G' }}<svg viewBox="0 0 26 18" aria-hidden="true"><path d="M2 12h4v5H2zM8 9h4v8H8zM14 5h4v12h-4zM20 1h4v16h-4z" fill="currentColor" /></svg></span></p>
      <p class="clock" aria-hidden="true">{{ clock(minute) }}</p>
      <p class="say">The address of this phone:</p>
      <ol aria-live="polite">
        <li v-for="n in notes" :key="n.m"><span>{{ n.time }}</span><b>{{ n.ip }}</b><span class="where">{{ place.city }}, {{ place.name }}</span></li>
      </ol>
    </div>
    <div class="below">
      <button type="button" class="pp-btn2" @click="minute = minute > 60 ? 2 : minute + 1">One minute later</button>
      <p class="pp-tiny">Three minutes on a phone network. The town can stay, the address moves on. The addresses are examples.</p>
    </div>
  </div>
</template>

<style scoped>
.hold { display: grid; gap: 22px; justify-items: center; }
.phone { width: min(100%, 336px); padding: 20px 18px 30px; border: 9px solid #0B0E13; border-radius: 44px; outline: 2px solid #3D4754; background: linear-gradient(160deg, #DE8468, #C86644 82%); color: #fff; }
.bar { display: flex; justify-content: space-between; padding: 0 8px; font-size: 15px; font-weight: 600; line-height: 1.3; color: var(--ink); }
.net { display: inline-flex; align-items: center; gap: 6px; }
.net svg { width: 22px; height: 15px; }
.clock { margin-top: 26px; font-size: 68px; font-weight: 700; line-height: 1; letter-spacing: -0.04em; text-align: center; color: var(--ink); }
.say { margin: 14px 0 12px; font-size: 16px; font-weight: 500; line-height: 1.3; text-align: center; color: var(--ink); }
ol { display: grid; gap: 9px; }
li { display: grid; grid-template-columns: 1fr auto; gap: 0 12px; max-width: none; padding: 11px 15px 12px; border-radius: 16px; background: #F3F6F9; color: var(--text); font-size: 15px; line-height: 1.35; }
li b { grid-column: 1 / -1; grid-row: 2; font: 600 21px/1.35 "IBM Plex Mono", ui-monospace, monospace; letter-spacing: -0.04em; }
li span { color: var(--text-mute); }
li + li { background: #EBD9D2; } li + li + li { background: #E2C3B7; }
li + li span { color: #54423B; }
.below { display: grid; gap: 12px; justify-items: center; max-width: 380px; text-align: center; }
</style>
