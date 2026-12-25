<script setup lang="ts">
/**
 * Public header: the mark, the pages in plain words, and the way in. Signed-in state is read
 * after mount only: public pages come out of a shared cache rendered without cookies, so the
 * server and the first render in the browser must both show the signed-out links.
 */
import { SITE } from '~/data/site'

const auth = useAuthStore()
const route = useRoute()
const mounted = ref(false)
const open = ref(false)
onMounted(() => { mounted.value = true })
watch(() => route.fullPath, () => { open.value = false })
const signedIn = computed(() => mounted.value && auth.isAuthenticated)

const links = [
  { to: '/#what', label: 'What a proxy is' },
  { to: '/proxy-settings', label: 'Proxy settings' },
  { to: '/change-ip-address', label: 'Change your IP' },
  { to: '/pricing', label: 'What it costs' },
  { to: '/#questions', label: 'Questions' },
]
</script>

<template>
  <header class="pp-top" lang="en" dir="ltr" @keydown.esc="open = false">
    <div class="pp-in pp-bar">
      <NuxtLink to="/" class="pp-logo" :aria-label="`${SITE.name}, to the home page`"><LogoMark :size="40" />{{ SITE.name }}</NuxtLink>
      <nav class="pp-nav" aria-label="Main">
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :aria-current="route.path === l.to ? 'page' : undefined">{{ l.label }}</NuxtLink>
      </nav>
      <NuxtLink v-if="signedIn" to="/dashboard" class="pp-btn">My dashboard</NuxtLink>
      <template v-else>
        <NuxtLink to="/login" class="pp-in-link">Log in</NuxtLink>
        <NuxtLink to="/register" class="pp-btn">Get started</NuxtLink>
      </template>
      <button type="button" class="pp-burger" :aria-expanded="open" aria-controls="pp-menu" :aria-label="open ? 'Close the menu' : 'Open the menu'" @click="open = !open">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
          <path :d="open ? 'M5 5 19 19M19 5 5 19' : 'M3 7h18M3 12h18M3 17h18'" />
        </svg>
      </button>
    </div>
    <nav v-if="open" id="pp-menu" class="pp-in pp-menu" aria-label="Main">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :aria-current="route.path === l.to ? 'page' : undefined" @click="open = false">{{ l.label }}</NuxtLink>
      <NuxtLink v-if="!signedIn" to="/login" @click="open = false">Log in</NuxtLink>
    </nav>
  </header>
</template>
