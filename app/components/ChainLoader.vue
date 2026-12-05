<script setup lang="ts">
/**
 * Page-transition loader — a centered orb that appears on every route change:
 * the ProxyPal mark inside two counter-rotating brand-gradient rings, over a soft
 * blurred backdrop. Driven by Nuxt's navigation loading state.
 */
const { isLoading } = useLoadingIndicator()
</script>

<template>
  <Transition name="pl-fade">
    <div v-if="isLoading" class="pl" aria-hidden="true">
      <div class="pl__orb">
        <span class="pl__ring" />
        <span class="pl__ring pl__ring--2" />
        <span class="pl__ring pl__ring--3" />
        <LogoMark :size="34" img-class="pl__logo" />
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.pl {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  pointer-events: none;
  background: rgb(var(--c-bg) / 0.5);
  backdrop-filter: blur(6px);
}
.pl__orb {
  position: relative;
  height: 92px;
  width: 92px;
  display: grid;
  place-items: center;
}
.pl__ring {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: conic-gradient(from 0deg, transparent 0 58%, #FFB000 82%, #FFC94D 96%, transparent 100%);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px));
  mask: radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px));
  animation: pl-spin 0.9s linear infinite;
}
.pl__ring--2 {
  inset: 11px;
  background: conic-gradient(from 200deg, transparent 0 66%, #FF7A1A 90%, transparent 100%);
  animation-duration: 1.5s;
  animation-direction: reverse;
}
.pl__ring--3 {
  inset: 22px;
  background: conic-gradient(from 90deg, transparent 0 72%, #FFC94D 94%, transparent 100%);
  animation-duration: 2.1s;
  opacity: 0.7;
}
.pl__logo {
  position: relative;
  height: 34px;
  width: 34px;
  object-fit: contain;
  animation: pl-pulse 1.6s ease-in-out infinite;
}
@keyframes pl-spin {
  to { transform: rotate(360deg); }
}
@keyframes pl-pulse {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 6px rgba(255, 176, 0, 0.5)); }
  50% { transform: scale(1.12); filter: drop-shadow(0 0 14px rgba(255, 176, 0, 0.85)); }
}
.pl-fade-enter-active, .pl-fade-leave-active { transition: opacity 0.25s ease; }
.pl-fade-enter-from, .pl-fade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .pl__ring, .pl__logo { animation: none; }
}
</style>
