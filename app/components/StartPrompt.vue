<script setup lang="ts">
/** The sign-up call: an email typed at a prompt goes to /register with it filled in. */
import { FACTS } from '~/data/site'

const props = withDefaults(defineProps<{ id?: string; cta?: string }>(), { id: 'start', cta: 'Get a proxy line' })
const email = ref('')
async function go() {
  const v = email.value.trim()
  await navigateTo({ path: '/register', query: v ? { email: v } : {} })
}
</script>

<template>
  <form class="flex w-full max-w-xl flex-col gap-2.5" @submit.prevent="go">
    <label :for="props.id" class="dim font-mono text-xs">signup --email</label>
    <div class="flex flex-col gap-2.5 sm:flex-row">
      <div class="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-pal-line bg-pal-bg px-3 focus-within:border-pal-coral">
        <span class="font-mono text-pal-coral" aria-hidden="true">&gt;</span>
        <input
          :id="props.id" v-model="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com"
          class="min-w-0 flex-1 bg-transparent py-3 font-mono text-sm text-pal-fg outline-none placeholder:text-pal-muted"
        >
      </div>
      <button type="submit" class="btn-pal shrink-0">{{ props.cta }}</button>
    </div>
    <p class="dim text-sm">An email is the whole form. Crypto from ${{ FACTS.minCrypto }}, card from ${{ FACTS.minCard }}.</p>
  </form>
</template>
