<script setup lang="ts">
/** The sign-up line of the native-language pages; `cta`, `label` and `note` carry their words.
 *  The email reaches /register the same way as from StartForm.vue: in memory, not in the address. */
import { FACTS } from '~/data/site'

const props = withDefaults(defineProps<{ id?: string; cta?: string; label?: string; note?: string }>(), { id: 'start', cta: 'Get started', label: 'Your email address', note: '' })
const email = ref('')
const handedOver = useState('start-email', () => '')
async function go() {
  handedOver.value = email.value.trim()
  await navigateTo('/register')
}
</script>

<template>
  <form class="flex w-full max-w-xl flex-col gap-2.5" action="/register" @submit.prevent="go">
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
