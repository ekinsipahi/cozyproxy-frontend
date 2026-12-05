<script setup lang="ts">
/**
 * The "any questions?" note under the welcome line of the dashboard home: a
 * small, slightly shy support mascot, a line saying a person answers tickets,
 * and two ways in: open a ticket, or suggest a feature (the support page
 * opens its form pre-filled for that: /dashboard/support?new=feature).
 * Colours come from the brand tokens, so every storefront keeps its own look.
 */
const { t } = useI18n()
</script>

<template>
  <section class="help-note card mt-4 flex flex-col gap-4 sm:flex-row sm:items-center" aria-labelledby="help-note-title">
    <div class="flex min-w-0 flex-1 items-center gap-4">
      <svg class="help-note__mascot h-16 w-16 shrink-0 text-brand" viewBox="0 0 64 64" aria-hidden="true">
        <!-- antenna -->
        <line x1="32" y1="11" x2="32" y2="5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="32" cy="4.5" r="3" fill="#FF8FA3" />
        <!-- head -->
        <rect x="10" y="11" width="44" height="38" rx="15" fill="currentColor" />
        <rect x="15" y="17" width="34" height="26" rx="11" fill="#fff" fill-opacity=".92" />
        <!-- happy closed eyes -->
        <path d="M22 29 q4 -4.5 8 0" fill="none" stroke="#1F1B2E" stroke-width="2.4" stroke-linecap="round" />
        <path d="M34 29 q4 -4.5 8 0" fill="none" stroke="#1F1B2E" stroke-width="2.4" stroke-linecap="round" />
        <!-- blush -->
        <ellipse cx="21" cy="34.5" rx="3.6" ry="2.2" fill="#FF8FA3" fill-opacity=".85" />
        <ellipse cx="43" cy="34.5" rx="3.6" ry="2.2" fill="#FF8FA3" fill-opacity=".85" />
        <!-- small smile -->
        <path d="M29 35.5 q3 2.6 6 0" fill="none" stroke="#1F1B2E" stroke-width="2.2" stroke-linecap="round" />
        <!-- headset -->
        <path d="M8 31 a24 22 0 0 1 48 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".55" />
        <rect x="4.5" y="27" width="7" height="11" rx="3.5" fill="currentColor" />
        <rect x="52.5" y="27" width="7" height="11" rx="3.5" fill="currentColor" />
        <path d="M8 38 q2 9 12 9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" />
        <circle cx="21" cy="47.5" r="2.4" fill="currentColor" />
        <!-- body and a little wave -->
        <rect x="20" y="51" width="24" height="11" rx="5.5" fill="currentColor" opacity=".85" />
        <path class="help-note__hand" d="M45 55 q6 -2 7 -8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" />
      </svg>
      <div class="min-w-0">
        <h2 id="help-note-title" class="text-base font-bold text-fg">{{ t('helpNote.title') }}</h2>
        <p class="mt-1 text-sm text-muted">{{ t('helpNote.body') }}</p>
      </div>
    </div>
    <div class="flex shrink-0 flex-wrap gap-2">
      <NuxtLink to="/dashboard/support?new=1" class="btn-primary">{{ t('helpNote.ticket') }}</NuxtLink>
      <NuxtLink to="/dashboard/support?new=feature" class="btn-ghost">{{ t('helpNote.feature') }}</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.help-note__mascot { transform: rotate(-6deg); transform-origin: 50% 80%; }
.help-note__hand { transform-origin: 45px 55px; animation: help-note-wave 2.8s ease-in-out 0.6s 2; }
@keyframes help-note-wave {
  0%, 60%, 100% { transform: rotate(0deg); }
  15%, 45% { transform: rotate(-18deg); }
  30% { transform: rotate(8deg); }
}
@media (prefers-reduced-motion: reduce) {
  .help-note__hand { animation: none; }
}
</style>
