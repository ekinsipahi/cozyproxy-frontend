<script setup lang="ts">
/** "CozyProxy / This page" over the heading, and the same two steps for search engines. */
import { SITE } from '~/data/site'

const props = defineProps<{ name: string }>()
const { origin } = useSiteURL()
const path = useRoute().path
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  'itemListElement': [
    { '@type': 'ListItem', 'position': 1, 'name': SITE.name, 'item': `${origin}/` },
    { '@type': 'ListItem', 'position': 2, 'name': props.name, 'item': `${origin}${path}` },
  ],
}))
</script>

<template>
  <nav class="pp-trail" aria-label="You are here"><NuxtLink to="/">{{ SITE.name }}</NuxtLink><span aria-hidden="true">/</span><span aria-current="page">{{ props.name }}</span></nav>
</template>
