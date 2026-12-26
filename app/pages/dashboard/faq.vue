<script setup lang="ts">
import { FACTS } from '~/data/site'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => `${t('panel.faq')} | ${t('brand')}` })

// Written for somebody whose first proxy this is. The price steps themselves are not typed here:
// the dashboard shows all of them, for all three kinds, from the pricing API.
const items: Array<{ q: string; a: string; to?: string; label?: string }> = [
  { q: 'How am I billed?', a: 'You add credit, and every gigabyte you use comes off it. Nothing renews by itself, and credit does not expire.' },
  { q: 'Does a bigger top-up make a gigabyte cheaper?', a: 'Yes. The biggest amount you ever added in one go decides your price per GB, and you keep that price when you add less later. Once you have added $1,000 or more in one go, everything you ever paid in counts together. Only what you paid counts, not the extra credit on top.', to: '/dashboard', label: 'All the steps' },
  { q: 'Rotating or sticky?', a: `Rotating gives every new connection a new IP. Sticky keeps one for a while: on residential ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes, as long as that home stays online, on mobile about a minute. A datacenter line holds an IP for about ten minutes, and that cannot be set.` },
  { q: 'Where do I put the proxy?', a: 'Open it under My proxies and copy host, port, username and password into the proxy settings of your phone, your computer or your program.', to: '/proxy-settings', label: 'Where that is on your device' },
  { q: 'What is the smallest top-up?', a: `$${FACTS.minCrypto} with crypto, $${FACTS.minCard} by card, every time.` },
]
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.faq') }}</h1>
    <div class="mt-6 max-w-2xl space-y-3" lang="en">
      <details v-for="it in items" :key="it.q" class="card">
        <summary class="cursor-pointer font-semibold text-fg">{{ it.q }}</summary>
        <p class="mt-2 text-sm text-muted">{{ it.a }} <NuxtLink v-if="it.to" :to="it.to" class="text-brand hover:underline">{{ it.label }}</NuxtLink></p>
      </details>
    </div>

    <!-- No answer here: ask a person -->
    <div class="card mt-8 flex max-w-2xl flex-wrap items-center justify-between gap-4">
      <div>
        <div class="font-semibold text-fg">{{ t('support.title') }}</div>
        <p class="mt-1 text-sm text-muted">{{ t('support.subtitle') }}</p>
      </div>
      <NuxtLink :to="localePath('/dashboard/support')" class="btn-primary">💬 {{ t('support.newTicket') }}</NuxtLink>
    </div>
  </div>
</template>
