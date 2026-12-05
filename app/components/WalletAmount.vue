<script setup lang="ts">
/**
 * The wallet balance as text — or, while it is not known yet, a loading
 * shimmer after the "$". Unknown is never shown as "$0.00": customers read a
 * zero as "my money is gone" (see composables/useWallet.ts). Inherits the font
 * size and colour of wherever it is placed.
 */
defineProps<{ value: number | null }>()
const { t } = useI18n()
</script>

<template>
  <span v-if="value === null" class="wallet-amount inline-flex items-center gap-[0.18em] align-baseline" role="status" :aria-label="t('panel.balanceLoading')">
    <span aria-hidden="true">$</span>
    <span class="shimmer wallet-amount__bar" aria-hidden="true" />
  </span>
  <span v-else class="tabular-nums">${{ value.toFixed(2) }}</span>
</template>

<style scoped>
.wallet-amount__bar {
  display: inline-block;
  width: 3.1em;
  height: 0.72em;
  border-radius: 0.3em;
  /* Stronger than the page-wide .shimmer: this one sits inside small, dark
     chips, and has to read as "loading", not as an empty field. The animation
     (and its keyframes) still come from .shimmer in main.css. */
  background-image: linear-gradient(90deg, rgb(var(--c-muted) / 0.22) 25%, rgb(var(--c-muted) / 0.5) 50%, rgb(var(--c-muted) / 0.22) 75%);
}
@media (prefers-reduced-motion: reduce) {
  .wallet-amount__bar { animation: none; }
}
</style>
