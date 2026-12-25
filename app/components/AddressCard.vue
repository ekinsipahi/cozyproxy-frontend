<script setup lang="ts">
/**
 * The visitor's address on a grey letter, for the guides: before a change it is the "before",
 * after one it shows both. The slot is the line that says what the reader should look at.
 */
defineProps<{ title: string }>()
const { now, before, place, placeBefore, state, asking, ask } = useMyAddress()
</script>

<template>
  <div class="pp-old" data-nosnippet>
    <span>{{ title }}</span>
    <b :class="{ 'pp-six': now?.version === 6 }" aria-live="polite">{{ state === 'ok' ? now!.ip : state === 'wait' ? 'reading it…' : 'not readable just now' }}</b>
    <span class="pp-place">{{ state === 'ok' ? place || 'the place is not known' : '\u00A0' }}</span>
    <span v-if="before && state === 'ok'" class="pp-said">Before that: <span class="pp-code">{{ before.ip }}</span><template v-if="placeBefore"> ({{ placeBefore }})</template></span>
    <span v-else-if="state === 'fail'" class="pp-said">If you just filled in a proxy, one of the four fields is not right yet.</span>
    <span class="pp-said mt-1"><slot /></span>
    <button type="button" class="pp-btn2 mt-3 justify-self-start" :disabled="asking" @click="ask()">Check again</button>
  </div>
</template>
