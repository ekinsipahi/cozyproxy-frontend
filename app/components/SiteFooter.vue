<script setup lang="ts">
/** Public footer: the wordmark, one line about the service, and the links that exist. */
import { FACTS, SITE } from '~/data/site'

const year = new Date().getFullYear()
const links = [
  { to: '/#uses', label: 'What it is for' },
  { to: '/#how', label: 'How it works' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/#faq', label: 'Questions' },
  { to: '/login', label: 'Log in' },
  { to: '/register', label: 'Sign up' },
]
</script>

<template>
  <footer class="console border-t border-pal-line">
    <div class="container-x flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
      <div class="flex max-w-md flex-col gap-4">
        <div class="flex items-center gap-2.5">
          <LogoMark :size="32" />
          <span class="text-xl font-bold tracking-tight text-pal-fg">Proxy<span class="text-pal-coral">Pal</span></span>
        </div>
        <p class="text-pal-soft">{{ SITE.tagline }}</p>
        <p class="text-sm text-pal-muted">{{ FACTS.pool }} addresses in {{ FACTS.countries }} countries. Pay with crypto or card.</p>
      </div>
      <nav class="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3" aria-label="Footer">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="text-[15px] text-pal-soft transition hover:text-pal-coral">{{ l.label }}</NuxtLink>
      </nav>
    </div>
    <div class="border-t border-pal-line">
      <div class="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-pal-muted">
        <span>© {{ year }} {{ SITE.name }}</span>
        <span>Need help? Open a ticket in your dashboard. A person answers.</span>
      </div>
    </div>
  </footer>
</template>
