<script setup lang="ts">
/** Copies `text` to the clipboard and says so for a moment. */
const props = defineProps<{ text: string; label?: string }>()
const done = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
async function copy() {
  try {
    await navigator.clipboard.writeText(props.text)
    done.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { done.value = false }, 1600)
  } catch { /* clipboard blocked: the text stays selectable */ }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button
    type="button" class="rounded border border-pal-line bg-pal-bg px-2.5 py-1 font-mono text-xs font-semibold transition hover:border-pal-muted"
    :class="done ? 'text-pal-green' : 'text-pal-soft'" :aria-label="label || 'Copy'" @click="copy"
  >{{ done ? 'copied' : 'copy' }}</button>
</template>
