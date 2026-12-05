<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
useSeoMeta({ title: () => `${t('panel.faq')} — ${t('brand')}` })
const items = [
  { q: 'How am I billed?', a: 'You load credit and pay per GB as you use it — no subscriptions, credit never expires. Your per-GB rate is set by the deposit ladder below.' },
  { q: 'Does depositing more make it cheaper? (deposit ladder)', a: 'Yes. Your per-GB price is set by your single largest top-up: the more you load in one go, the lower the rate becomes — and it stays locked in for good, even when your balance runs low. On residential: under $50 → $1.79/GB, $50+ → $1.59, $250+ → $1.39, $1,000+ → $1.19, $2,000+ → $0.99 (our floor today). The cheaper $3,000+ → $0.59 and $5,000+ → $0.39 tiers are coming soon with our own residential network. A later small top-up never lowers the rate you already unlocked, and only the real deposited amount counts (bonuses don’t).' },
  { q: 'Rotating vs sticky?', a: 'Rotating gives a fresh IP each request. Sticky keeps the same IP for a session.' },
  { q: 'How do I connect?', a: 'Open a proxy line and copy the connection string, or generate a proxy list in your format.' },
  { q: 'Minimum deposit?', a: 'You can start with just $5 on your first-ever top-up. The deposit page always shows your current minimum before you pay.' },
]
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.faq') }}</h1>
    <div class="mt-6 max-w-2xl space-y-3">
      <details v-for="(it, i) in items" :key="i" class="card">
        <summary class="cursor-pointer font-semibold text-fg">{{ it.q }}</summary>
        <p class="mt-2 text-sm text-muted">{{ it.a }}</p>
      </details>
    </div>

    <!-- Escalation: FAQ didn't cut it → ticket or Telegram -->
    <div class="card mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4">
      <div>
        <div class="font-semibold text-fg">{{ t('support.title') }}</div>
        <p class="mt-1 text-sm text-muted">{{ t('support.sla') }}</p>
      </div>
      <div class="flex gap-2">
        <NuxtLink :to="useLocalePath()('/dashboard/support')" class="btn-primary">💬 {{ t('support.newTicket') }}</NuxtLink>
        <a href="https://t.me/sterrtech" target="_blank" rel="noopener" class="btn-ghost inline-flex items-center gap-2"><TelegramIcon class="h-4 w-4 text-[#229ED9]" /> Telegram</a>
      </div>
    </div>
  </div>
</template>
