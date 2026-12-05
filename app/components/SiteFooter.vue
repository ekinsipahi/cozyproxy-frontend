<script setup lang="ts">
/** Public footer: the wordmark, the facts in one line, and the few links that exist. */
import { FACTS, SITE } from '~/data/site'

const year = new Date().getFullYear()
const links = [
  { to: '/#pools', label: 'Pools' },
  { to: '/#billing', label: 'Billing' },
  { to: '/#code', label: 'Code' },
  { to: '/#faq', label: 'Questions' },
  { to: '/login', label: 'Log in' },
  { to: '/register', label: 'Sign up' },
]
</script>

<template>
  <footer class="console border-t border-pal-line">
    <div class="container-x flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
      <div class="flex max-w-md flex-col gap-4">
        <div class="flex items-center gap-3">
          <LogoMark :size="32" />
          <span class="font-mono text-xl font-bold tracking-tight text-pal-fg">proxy<span class="text-pal-coral">pal</span></span>
        </div>
        <p class="text-pal-soft">{{ SITE.tagline }}</p>
        <p class="dim font-mono text-xs">{{ FACTS.pool }} IPs · {{ FACTS.countries }} countries · HTTP(S) and SOCKS5 · crypto or card</p>
      </div>
      <nav class="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3" aria-label="Footer">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="font-mono text-sm text-pal-soft transition hover:text-pal-coral">{{ l.label }}</NuxtLink>
      </nav>
    </div>
    <div class="border-t border-pal-line">
      <div class="container-x flex flex-wrap items-center justify-between gap-3 py-5 font-mono text-xs text-pal-muted">
        <span>© {{ year }} {{ SITE.name }}</span>
        <span>Support: tickets in your dashboard, answered by people.</span>
      </div>
    </div>
  </footer>
</template>
