<script setup lang="ts">
/** The paper card behind the door: sign-in, sign-up and the two password pages share it. */
defineProps<{ title: string; text?: string }>()
</script>

<template>
  <div class="pp-door">
    <div class="pp-card pp-paper">
      <h1>{{ title }}</h1>
      <p v-if="text" class="pp-soft mt-2">{{ text }}</p>
      <slot />
    </div>
  </div>
</template>
