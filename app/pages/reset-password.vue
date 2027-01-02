<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const auth = useAuthStore()

const uid = computed(() => String(route.query.uid || ''))
const token = computed(() => String(route.query.token || ''))
const validLink = computed(() => !!uid.value && !!token.value)

const password = ref('')
const loading = ref(false)
const done = ref(false)
const error = ref('')

useSeoMeta({ title: () => `${t('auth.resetTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.confirmPasswordReset(uid.value, token.value, password.value)
    done.value = true
  } catch (e: any) {
    // Without an answer the link may still be good.
    error.value = e?.data?.detail || (e?.statusCode === 400 ? t('auth.resetInvalid') : 'No answer from the server. Please try again in a moment.')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <DoorCard :title="t('auth.resetTitle')">
    <template v-if="!validLink">
      <p class="pp-err mt-6">{{ t('auth.resetInvalid') }}</p>
      <NuxtLink :to="localePath('/forgot-password')" class="pp-btn mt-5">{{ t('auth.sendReset') }}</NuxtLink>
    </template>
    <p v-else-if="done" class="pp-good mt-6" role="status">{{ t('auth.resetDone') }}</p>
    <form v-else class="mt-6 grid gap-5" @submit.prevent="submit">
      <div>
        <label for="door-password">{{ t('auth.newPassword') }}</label>
        <input id="door-password" v-model="password" type="password" autocomplete="new-password" minlength="8" required>
      </div>
      <p v-if="error" class="pp-err" role="alert">{{ error }}</p>
      <button type="submit" class="pp-btn" :disabled="loading">{{ loading ? '…' : t('auth.resetCta') }}</button>
    </form>
    <p class="mt-6"><NuxtLink :to="localePath('/login')" class="pp-link">{{ t('auth.backToLogin') }}</NuxtLink></p>
  </DoorCard>
</template>
