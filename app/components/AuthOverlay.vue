<script setup lang="ts">
/**
 * Full-screen branded interstitial shown while an auth request is in flight and
 * the dashboard loads. A row of blocks forges into a chain (staggered pulse) —
 * on-brand "blockchain" feel — under the logo.
 */
const { state } = useAuthLoading()
</script>

<template>
  <Transition name="authfade">
    <div v-if="state.active" class="auth-overlay">
      <div class="auth-overlay__inner">
        <LogoMark :size="48" alt="ProxyPal" />
        <div class="auth-chain" aria-hidden="true">
          <span v-for="i in 6" :key="i" :style="{ animationDelay: `${i * 0.12}s` }" />
        </div>
        <p class="auth-text">{{ state.text || 'Loading…' }}</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.auth-overlay {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(60% 60% at 50% 40%, #1A150C, #0E0C09 80%);
}
.auth-overlay__inner { display: flex; flex-direction: column; align-items: center; gap: 22px; }
.auth-logo { height: 44px; width: auto; filter: drop-shadow(0 0 20px rgba(255,176,0, 0.35)); }
/* the forging chain */
.auth-chain { display: flex; align-items: center; gap: 8px; }
.auth-chain span {
  width: 14px;
  height: 14px;
  border-radius: 3px;
  transform: rotate(45deg);
  background: linear-gradient(135deg, #FFB000, #FF7A1A);
  box-shadow: 0 0 10px rgba(255,176,0, 0.5);
  animation: forge 1.1s ease-in-out infinite;
}
/* connectors between blocks */
.auth-chain span:not(:last-child)::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 2px;
  right: -8px;
  top: 50%;
  background: rgba(255,176,0, 0.35);
  transform: translateY(-50%) rotate(-45deg);
}
.auth-text {
  color: #D2C9B6;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
@keyframes forge {
  0%, 100% { transform: rotate(45deg) scale(0.7); opacity: 0.35; }
  50% { transform: rotate(45deg) scale(1.15); opacity: 1; box-shadow: 0 0 16px rgba(255,122,26, 0.7); }
}
.authfade-enter-active, .authfade-leave-active { transition: opacity 0.35s ease; }
.authfade-enter-from, .authfade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .auth-chain span { animation: none; opacity: 0.8; } }
</style>
