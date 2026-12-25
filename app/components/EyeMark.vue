<script setup lang="ts">
/** An open eye (websites see it) or a crossed-out one (they do not), for the honest list. */
defineProps<{ shut?: boolean }>()
</script>

<template>
  <svg v-if="shut" viewBox="0 0 30 30" fill="none" stroke="#0D1117" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 15q13-19 26 0-13 19-26 0zM5 26 25 4" /></svg>
  <svg v-else viewBox="0 0 30 30" fill="none" stroke="#79C0FF" stroke-width="2.6" stroke-linejoin="round" aria-hidden="true"><path d="M2 15q13-19 26 0-13 19-26 0z" /><circle cx="15" cy="15" r="4.2" fill="#79C0FF" /></svg>
</template>
