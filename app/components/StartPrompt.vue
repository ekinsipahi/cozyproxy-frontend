<script setup lang="ts">
/** The sign-up call: an email typed here goes to /register with it filled in.
 *  `cta`, `label` and `note` carry the native words on a native-language page. */
import { FACTS } from '~/data/site'

const props = withDefaults(defineProps<{ id?: string; cta?: string; label?: string; note?: string }>(), { id: 'start', cta: 'Get started', label: 'Your email address', note: '' })
const email = ref('')
async function go() {
  const v = email.value.trim()
  await navigateTo({ path: '/register', query: v ? { email: v } : {} })
}
</script>

<template>
  <form class="flex w-full max-w-xl flex-col gap-2.5" @submit.prevent="go">
    <label :for="props.id" class="text-sm font-medium text-pal-soft">{{ props.label }}</label>
    <div class="flex flex-col gap-2.5 sm:flex-row">
      <input
        :id="props.id" v-model="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com"
        class="min-w-0 flex-1 rounded-xl border border-pal-line bg-pal-panel px-4 py-3.5 text-base text-pal-fg outline-none placeholder:text-pal-muted focus:border-pal-coral"
      >
      <button type="submit" class="btn-pal shrink-0">{{ props.cta }}</button>
    </div>
    <p class="text-sm text-pal-muted">{{ props.note || `No ID and no phone number. Start from $${FACTS.minCrypto} with crypto or $${FACTS.minCard} by card.` }}</p>
  </form>
</template>
