<script setup lang="ts">
/**
 * Public header: the mark, the pages in plain words, and the way in. The kinds of proxy come from
 * data/pages.ts and fold out of a button; the links are in the page either way. Signed-in state is
 * read after mount only: public pages come out of a shared cache rendered without cookies, so the
 * server and the first render in the browser must both show the signed-out links.
 */
import { PUBLIC_PAGES } from '~/data/pages'
import { SITE } from '~/data/site'

const auth = useAuthStore()
const route = useRoute()
const mounted = ref(false)
const open = ref(false)
const unfolded = ref(false)
const drop = ref<HTMLElement>()
const close = () => { open.value = false; unfolded.value = false }
const elsewhere = (event: Event) => { if (!drop.value?.contains(event.target as Node)) unfolded.value = false }
onMounted(() => { mounted.value = true; document.addEventListener('pointerdown', elsewhere) })
onBeforeUnmount(() => document.removeEventListener('pointerdown', elsewhere))
watch(() => route.fullPath, close)
const signedIn = computed(() => mounted.value && auth.isAuthenticated)
const here = (path: string) => (route.path === path ? 'page' : undefined)

/** "Residential proxy: a home address" becomes a name and what it is in everyday words */
const kinds = PUBLIC_PAGES.filter(p => p.column === 'kinds').map((p) => { const [name = '', plain = ''] = p.label.split(': '); return { path: p.path, name, plain } })
const links = [
  { to: '/buy-proxy', label: 'Buy a proxy' },
  { to: '/pricing', label: 'What it costs' },
  { to: '/proxy-settings', label: 'Proxy settings' },
]
/** no room for these beside the others: they are in the folded menu, on the home page and in the footer */
const more = [
  { to: '/change-ip-address', label: 'Change your IP' },
  { to: '/#questions', label: 'Questions' },
]
</script>

<template>
  <header class="pp-top" lang="en" dir="ltr" @keydown.esc="close">
    <div class="pp-in pp-bar">
      <NuxtLink to="/" class="pp-logo" :aria-label="`${SITE.name}, to the home page`"><LogoMark :size="40" />{{ SITE.name }}</NuxtLink>
      <nav class="pp-nav" aria-label="Main">
        <NuxtLink to="/#what">What a proxy is</NuxtLink>
        <div ref="drop" class="pp-drop" @focusout="unfolded = unfolded && !!drop?.contains($event.relatedTarget as Node)">
          <button type="button" :class="{ 'pp-on': kinds.some(k => k.path === route.path) }" :aria-expanded="unfolded" aria-controls="pp-kinds" @click="unfolded = !unfolded">
            Kinds of proxy
            <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="unfolded ? 'M2 8l4-4 4 4' : 'M2 4l4 4 4-4'" /></svg>
          </button>
          <ul v-show="unfolded" id="pp-kinds">
            <li v-for="k in kinds" :key="k.path"><NuxtLink :to="k.path" :aria-current="here(k.path)" @click="close"><b>{{ k.name }}</b> <span>{{ k.plain }}</span></NuxtLink></li>
            <li><NuxtLink to="/buy-proxy#kinds" @click="close"><b>Which one do I need?</b> <span>three questions find it</span></NuxtLink></li>
          </ul>
        </div>
        <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :aria-current="here(l.to)">{{ l.label }}</NuxtLink>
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
      <NuxtLink to="/#what" @click="close">What a proxy is</NuxtLink>
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" :aria-current="here(l.to)" @click="close">{{ l.label }}</NuxtLink>
      <p id="pp-menu-kinds">Kinds of proxy</p>
      <ul aria-labelledby="pp-menu-kinds">
        <li v-for="k in kinds" :key="k.path"><NuxtLink :to="k.path" :aria-current="here(k.path)" @click="close">{{ k.name }} <span>{{ k.plain }}</span></NuxtLink></li>
      </ul>
      <NuxtLink v-for="l in more" :key="l.to" :to="l.to" :aria-current="here(l.to)" @click="close">{{ l.label }}</NuxtLink>
      <NuxtLink v-if="!signedIn" to="/login" @click="close">Log in</NuxtLink>
    </nav>
  </header>
</template>
