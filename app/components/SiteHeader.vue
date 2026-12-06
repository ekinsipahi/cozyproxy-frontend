<script setup lang="ts">
/**
 * Public header: the mark and wordmark, the page's sections in plain words,
 * and the way in. Signed-in state is read after mount only: public pages are
 * served from an edge cache rendered without cookies, so the server and the
 * first client render must both show the signed-out links.
 */
import { SITE } from '~/data/site'

const auth = useAuthStore()
const mounted = ref(false)
const open = ref(false)
onMounted(() => { mounted.value = true })
const signedIn = computed(() => mounted.value && auth.isAuthenticated)

const links = [
  { to: '/#uses', label: 'What it is for' },
  { to: '/#how', label: 'How it works' },
  { to: '/#pricing', label: 'Pricing' },
  { to: '/#faq', label: 'Questions' },
]
</script>

<template>
  <header class="console sticky top-0 z-40 border-b border-pal-line">
    <div class="container-x flex h-16 items-center justify-between gap-2 sm:gap-4">
      <NuxtLink to="/" class="flex min-w-0 items-center gap-2 sm:gap-2.5" :aria-label="`${SITE.name} home`">
        <LogoMark :size="34" class="shrink-0" />
        <span class="text-[19px] font-bold leading-none tracking-tight text-pal-fg sm:text-[23px]">Proxy<span class="text-pal-coral">Pal</span></span>
      </NuxtLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Sections">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="rounded-lg px-3 py-2 text-[15px] font-medium text-pal-soft transition hover:bg-pal-raised hover:text-pal-fg">{{ l.label }}</NuxtLink>
      </nav>

      <div class="flex shrink-0 items-center gap-2">
        <template v-if="signedIn">
          <NuxtLink to="/dashboard" class="btn-pal whitespace-nowrap !py-2.5">My dashboard</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/login" class="hidden rounded-lg px-3 py-2 text-[15px] font-medium text-pal-soft transition hover:text-pal-fg sm:inline">Log in</NuxtLink>
          <NuxtLink to="/register" class="btn-pal whitespace-nowrap !px-3 !py-2 text-[15px] sm:!px-4 sm:!py-2.5 sm:text-base">Get started</NuxtLink>
        </template>
        <button
          type="button" class="rounded-lg border border-pal-line px-3 py-2 text-sm font-medium text-pal-soft md:hidden"
          :aria-expanded="open" aria-controls="site-menu" @click="open = !open"
        >{{ open ? 'Close' : 'Menu' }}</button>
      </div>
    </div>

    <nav v-if="open" id="site-menu" class="container-x flex flex-col border-t border-pal-line py-2 md:hidden" aria-label="Sections">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="py-3 text-pal-soft" @click="open = false">{{ l.label }}</NuxtLink>
      <NuxtLink v-if="!signedIn" to="/login" class="py-3 text-pal-soft" @click="open = false">Log in</NuxtLink>
    </nav>
  </header>
</template>
