<script setup lang="ts">
/**
 * The CozyProxy mark: a prompt chevron handing a request to an exit node
 * ("you > exit"). Drawn inline, so there is no image request and it takes the
 * brand colour of the current theme. `size` is the laid-out size in CSS
 * pixels; with `alt` it is announced as an image, without it is decoration.
 */
withDefaults(defineProps<{
  size?: number
  alt?: string
  imgClass?: string
}>(), { size: 40, alt: '', imgClass: '' })
</script>

<template>
  <svg
    :width="size" :height="size" viewBox="0 0 32 32" fill="none"
    class="shrink-0 text-brand" :class="imgClass"
    :role="alt ? 'img' : undefined" :aria-label="alt || undefined" :aria-hidden="alt ? undefined : 'true'"
  >
    <rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="currentColor" />
    <path d="M8 10.5 13.5 16 8 21.5" stroke="#0D1117" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M15.5 16H18" stroke="#0D1117" stroke-width="3.2" stroke-linecap="round" />
    <circle cx="22.6" cy="16" r="3.6" fill="#0D1117" />
  </svg>
</template>
