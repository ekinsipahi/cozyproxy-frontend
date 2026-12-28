<script setup lang="ts">
/**
 * The full-screen wait between "Log in" and the dashboard: a letter on its way
 * along a dotted line. Shown while the sign-in request is in flight.
 */
const { state } = useAuthLoading()
</script>

<template>
  <Transition name="authfade">
    <div v-if="state.active" class="wait" role="status">
      <LogoMark :size="48" alt="CozyProxy" />
      <div class="wait__road" aria-hidden="true">
        <svg class="wait__letter" viewBox="0 0 34 24" width="34" height="24" fill="none">
          <rect x="1.5" y="1.5" width="31" height="21" rx="3" fill="#F3F6F9" stroke="#D57455" stroke-width="3" stroke-dasharray="5 3" />
          <path d="M4 5l13 9.5L30 5" stroke="#0D1117" stroke-width="2.4" stroke-linejoin="round" />
        </svg>
      </div>
      <p class="wait__text">{{ state.text || 'Loading…' }}</p>
    </div>
  </Transition>
</template>

<style scoped>
.wait {
  position: fixed; inset: 0; z-index: 10000;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px;
  background: radial-gradient(60% 60% at 50% 40%, #1C2636, #0D1117 80%);
}
.wait__road { position: relative; width: 168px; height: 24px; background: radial-gradient(circle, #4A5563 1.6px, transparent 2px) 0 50% / 12px 24px repeat-x; }
.wait__letter { position: absolute; left: 0; top: 0; animation: post 1.7s cubic-bezier(0.5, 0, 0.4, 1) infinite; }
.wait__text { color: #C9D1D9; font-size: 15px; font-weight: 600; }
@keyframes post {
  0% { transform: translateX(-10px); opacity: 0; }
  18%, 80% { opacity: 1; }
  100% { transform: translateX(144px); opacity: 0; }
}
.authfade-enter-active, .authfade-leave-active { transition: opacity 0.35s ease; }
.authfade-enter-from, .authfade-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .wait__letter { left: 67px; animation: none; } }
</style>
