<script setup lang="ts">
/**
 * The sign-up line of the English pages. What somebody types here is already in the field when
 * /register opens. On the way it lives in this tab's memory ('start-email') and nowhere else:
 * an address bar is copied, kept in the history and read along by Google Analytics and our
 * server's records, so nobody's email belongs in it. That is also why the field has no `name`.
 * If the button is pressed before the page is ready, the form just opens an empty /register.
 */
import { FACTS } from '~/data/site'

const props = withDefaults(defineProps<{ id: string; cta?: string; note?: string }>(), { cta: 'Get started', note: '' })
const email = ref('')
const handedOver = useState('start-email', () => '')
async function go() {
  handedOver.value = email.value.trim()
  await navigateTo('/register')
}
</script>

<template>
  <form class="pp-form" action="/register" @submit.prevent="go">
    <label :for="props.id">Your email</label>
    <div class="pp-field">
      <input :id="props.id" v-model="email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com">
      <button type="submit" class="pp-btn">{{ props.cta }}</button>
    </div>
    <p>{{ props.note || `The smallest top-up is $${FACTS.minCrypto} with crypto, $${FACTS.minCard} by card. No subscription, no ID.` }}</p>
  </form>
</template>
