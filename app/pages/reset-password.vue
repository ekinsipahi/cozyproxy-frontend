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

useSeoMeta({ title: () => `${t('auth.resetTitle')} — ${t('brand')}`, robots: 'noindex, follow' })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.confirmPasswordReset(uid.value, token.value, password.value)
    done.value = true
  } catch (e: any) {
    error.value = e?.data?.detail || t('auth.resetInvalid')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="container-x flex justify-center py-24">
    <div class="card w-full max-w-md">
      <h1 class="text-2xl font-bold text-fg">{{ t('auth.resetTitle') }}</h1>

      <p v-if="!validLink" class="mt-6 text-sm text-red-400">{{ t('auth.resetInvalid') }}</p>

      <p v-else-if="done" class="mt-6 rounded-xl border border-brand/30 bg-brand/10 p-4 text-sm text-brand">
        {{ t('auth.resetDone') }}
      </p>

      <form v-else class="mt-6 space-y-4" @submit.prevent="submit">
        <div>
          <label class="text-sm text-muted">{{ t('auth.newPassword') }}</label>
          <input v-model="password" type="password" required minlength="8" class="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none focus:border-brand" />
        </div>
        <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
        <button type="submit" :disabled="loading" class="btn-primary w-full disabled:opacity-60">
          {{ loading ? '…' : t('auth.resetCta') }}
        </button>
      </form>

      <p class="mt-5 text-sm text-muted">
        <NuxtLink :to="localePath('/login')" class="text-brand hover:underline">← {{ t('auth.backToLogin') }}</NuxtLink>
      </p>
    </div>
  </div>
</template>
