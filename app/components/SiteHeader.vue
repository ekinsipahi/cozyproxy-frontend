<script setup lang="ts">
/**
 * Public header: the mark and wordmark, the page's sections as commands, and
 * the way in. Signed-in state is read after mount only: public pages are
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
  { to: '/#pools', label: 'pools' },
  { to: '/#billing', label: 'billing' },
  { to: '/#code', label: 'code' },
  { to: '/#faq', label: 'faq' },
]
</script>

<template>
  <header class="console sticky top-0 z-40 border-b border-pal-line">
    <div class="container-x flex h-16 items-center justify-between gap-4">
      <NuxtLink to="/" class="flex shrink-0 items-center gap-3" :aria-label="`${SITE.name} home`">
        <LogoMark :size="38" />
        <span class="font-mono text-[19px] font-bold leading-none tracking-tight text-pal-fg sm:text-[22px]">proxy<span class="text-pal-coral">pal</span></span>
      </NuxtLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Sections">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="rounded px-3 py-2 font-mono text-sm text-pal-soft transition hover:bg-pal-raised hover:text-pal-fg">
          <span class="text-pal-coral">./</span>{{ l.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-2">
        <template v-if="signedIn">
          <NuxtLink to="/dashboard" class="btn-pal whitespace-nowrap !py-2.5">dashboard</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/login" class="hidden rounded px-3 py-2 font-mono text-sm text-pal-soft transition hover:text-pal-fg sm:inline">log in</NuxtLink>
          <NuxtLink to="/register" class="btn-pal whitespace-nowrap !px-3.5 !py-2.5 sm:!px-[1.1rem]">get proxies</NuxtLink>
        </template>
        <button
          type="button" class="rounded border border-pal-line px-2.5 py-2 font-mono text-sm text-pal-soft md:hidden"
          :aria-expanded="open" aria-controls="site-menu" @click="open = !open"
        >{{ open ? 'close' : 'menu' }}</button>
      </div>
    </div>

    <nav v-if="open" id="site-menu" class="container-x flex flex-col border-t border-pal-line py-2 md:hidden" aria-label="Sections">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="py-3 font-mono text-pal-soft" @click="open = false">
        <span class="text-pal-coral">./</span>{{ l.label }}
      </NuxtLink>
      <NuxtLink v-if="!signedIn" to="/login" class="py-3 font-mono text-pal-soft" @click="open = false"><span class="text-pal-coral">./</span>log in</NuxtLink>
    </nav>
  </header>
</template>
