<script setup lang="ts">
/**
 * Inline-SVG icon set (stroke = currentColor) so icons never fall back to a
 * missing emoji glyph (the "tofu box" problem). Unknown names render as-is,
 * so existing emoji strings still work as a fallback.
 */
const props = defineProps<{ name: string }>()

// Each entry is the inner markup of a 24×24 viewBox, stroke-based unless noted.
const ICONS: Record<string, string> = {
  rotate: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3.5v4.5h-4.5"/>',
  shield: '<path d="M12 3l7 3v5.5c0 4.3-3 7.4-7 8.5-4-1.1-7-4.2-7-8.5V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.6 2.6 15.4 0 18"/><path d="M12 3c-2.6 2.6-2.6 15.4 0 18"/>',
  sparkle: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.4L12 17l-1.9-5.6L4.5 10l5.6-1.4L12 3z"/>',
  chart: '<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
  rocket: '<path d="M12 15l-3-3a22 22 0 0 1 8-10c3 0 5 2 5 5a22 22 0 0 1-10 8z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"/><path d="M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/><path d="M5 16c-1.5 1.3-2 5-2 5s3.7-.5 5-2"/>',
  cash: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10"/><path d="M14.7 9.3a2.4 2 0 0 0-2.4-1.3h-1a1.9 1.9 0 0 0 0 3.8h1a1.9 1.9 0 0 1 0 3.8h-1a2.4 2 0 0 1-2.4-1.3"/>',
  bolt: '<path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l1-8z" fill="currentColor" stroke="none"/>',
  support: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.8"/><path d="M5 5l3.3 3.3M15.7 15.7L19 19M19 5l-3.3 3.3M8.3 15.7L5 19"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
  signal: '<path d="M4 20v-4M9 20v-8M14 20v-12M19 20V4"/>',
  clean: '<path d="M14 3l7 7-4 4-7-7 4-4z"/><path d="M10 7l-7 7v5h5l7-7"/>',
  check: '<path d="M5 12l5 5L20 6"/>',
  infinity: '<path d="M7 9a3 3 0 1 0 0 6c2 0 3-2 5-3s3-3 5-3a3 3 0 1 1 0 6c-2 0-3-2-5-3S9 9 7 9z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
  wallet: '<path d="M3 8a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v2"/><path d="M3 8v9a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1H5"/><circle cx="16.5" cy="13" r="1.3" fill="currentColor" stroke="none"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/><path d="M12 8S10.5 4 8 4a2 2 0 0 0 0 4h4z"/><path d="M12 8s1.5-4 4-4a2 2 0 0 1 0 4h-4z"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/><path d="M9.5 21v-6h5v6"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7.5l8.5 6 8.5-6"/>',
  star: '<path d="M12 3.2l2.5 5.4 5.9.8-4.3 4.1 1 5.9L12 16.7 6.9 19.4l1-5.9L3.6 9.4l5.9-.8z" fill="currentColor" stroke="none"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z" /><path d="M5 20h14" />',
}

const svg = computed(() => ICONS[props.name])
</script>

<template>
  <svg
    v-if="svg"
    viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true" v-html="svg"
  />
  <span v-else aria-hidden="true">{{ name }}</span>
</template>
