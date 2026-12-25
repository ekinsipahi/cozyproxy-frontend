<script setup lang="ts">
/** Questions with their answers in plain sight, and the same pairs as FAQ data for search engines. */
export interface Question { q: string; a: string; more?: { to: string; text: string } }
const props = defineProps<{ items: Question[] }>()
useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': props.items.map(i => ({ '@type': 'Question', 'name': i.q, 'acceptedAnswer': { '@type': 'Answer', 'text': i.a } })),
}))
</script>

<template>
  <div class="pp-faq">
    <div v-for="i in props.items" :key="i.q">
      <h3 class="pp-h3">{{ i.q }}</h3>
      <p class="pp-soft">{{ i.a }} <NuxtLink v-if="i.more" :to="i.more.to" class="pp-link">{{ i.more.text }}</NuxtLink></p>
    </div>
  </div>
</template>
