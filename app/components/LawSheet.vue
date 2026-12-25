<script setup lang="ts">
/** A page of rules on white paper with an airmail edge: heading, date, the short version, the text. */
defineProps<{ trail: string; title: string; changed: string }>()
</script>

<template>
  <div class="pp-band pp-hero !block">
    <div class="pp-in !block">
      <div class="mx-auto mb-6 max-w-[860px]"><PageTrail :name="trail" /></div>
      <article class="pp-sheet pp-paper">
        <h1 class="text-[clamp(30px,4.4vw,46px)] font-bold leading-[1.1] tracking-tight" style="text-wrap: balance">{{ title }}</h1>
        <p class="pp-tiny">Last changed: {{ changed }}</p>
        <div class="pp-short"><strong>In short</strong><p><slot name="short" /></p></div>
        <slot />
      </article>
    </div>
  </div>
</template>
