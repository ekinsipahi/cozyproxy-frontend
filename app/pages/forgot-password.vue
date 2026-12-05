<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()

const email = ref('')
const loading = ref(false)
const sent = ref(false)
const error = ref('')
const config = useRuntimeConfig()
const turnstileToken = ref('')
const captcha = ref<any>(null)
const needCaptcha = computed(() => !!config.public.turnstileSiteKey)

useSeoMeta({ title: () => `${t('auth.resetTitle')} — ${t('brand')}`, robots: 'noindex, follow' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.requestPasswordReset(email.value, turnstileToken.value)
    sent.value = true
  } catch (e: any) {
    error.value = e?.data?.turnstile || e?.data?.detail || 'Something went wrong.'
    captcha.value?.reset?.()
    turnstileToken.value = ''
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="relative flex min-h-[calc(100vh-70px)] items-center justify-center overflow-hidden px-5 py-16">
    <div class="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_50%_0%,rgba(255,176,0,0.14),transparent)]" />
    <div class="w-full max-w-md">
      <div class="relative overflow-hidden rounded-3xl border border-line bg-surface/90 p-8 shadow-card backdrop-blur-xl">
        <div class="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
        <div class="text-center">
          <LogoMark :size="44" img-class="mx-auto h-11 w-11 object-contain" />
          <h1 class="mt-4 text-2xl font-extrabold tracking-tight text-fg">{{ t('auth.resetTitle') }}</h1>
          <p class="mt-1.5 text-sm text-muted">{{ t('auth.resetSubtitle') }}</p>
        </div>

        <p v-if="sent" class="mt-7 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-center text-sm text-emerald-300">
          {{ t('auth.resetSent') }}
        </p>

        <form v-else class="mt-7 space-y-4" @submit.prevent="submit">
          <div>
            <label class="text-sm font-medium text-muted">{{ t('auth.email') }}</label>
            <input v-model="email" type="email" required class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" />
          </div>
          <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
          <TurnstileWidget ref="captcha" v-model="turnstileToken" class="pt-1" />
          <button type="submit" :disabled="loading || (needCaptcha && !turnstileToken)" class="btn-primary w-full !py-3 disabled:opacity-60">
            {{ loading ? '…' : t('auth.sendReset') }}
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-muted">
          <NuxtLink :to="localePath('/login')" class="font-semibold text-brand hover:underline">← {{ t('auth.backToLogin') }}</NuxtLink>
        </p>
      </div>
      <div class="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-muted">
        <span class="inline-flex items-center gap-1"><AppIcon name="lock" class="h-3 w-3" /> Secure reset link</span>
        <span class="inline-flex items-center gap-1"><AppIcon name="ban" class="h-3 w-3" /> No KYC</span>
      </div>
    </div>
  </div>
</template>
