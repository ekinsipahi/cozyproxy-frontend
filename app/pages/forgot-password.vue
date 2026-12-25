<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()

const email = ref('')
const loading = ref(false)
const sent = ref(false)
const error = ref('')
const turnstileToken = ref('')
const captcha = ref<any>(null)
const { data: signin } = await useSignin()
const needCaptcha = computed(() => !!signin.value?.turnstileSiteKey)

useSeoMeta({ title: () => `${t('auth.resetTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.requestPasswordReset(email.value, turnstileToken.value)
    sent.value = true
  } catch (e: any) {
    error.value = e?.data?.turnstile || e?.data?.detail || 'That did not work. Please try once more.'
    captcha.value?.reset?.()
    turnstileToken.value = ''
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <DoorCard :title="t('auth.resetTitle')" :text="t('auth.resetSubtitle')">
    <p v-if="sent" class="pp-good mt-6" role="status">{{ t('auth.resetSent') }}</p>
    <form v-else class="mt-6 grid gap-5" @submit.prevent="submit">
      <div>
        <label for="door-email">{{ t('auth.email') }}</label>
        <input id="door-email" v-model="email" type="email" autocomplete="email" inputmode="email" required>
      </div>
      <TurnstileWidget ref="captcha" v-model="turnstileToken" />
      <p v-if="error" class="pp-err" role="alert">{{ error }}</p>
      <button type="submit" class="pp-btn" :disabled="loading || (needCaptcha && !turnstileToken)">{{ loading ? '…' : t('auth.sendReset') }}</button>
    </form>
    <p class="mt-6"><NuxtLink :to="localePath('/login')" class="pp-link">{{ t('auth.backToLogin') }}</NuxtLink></p>
  </DoorCard>
</template>
