<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const router = useRouter()
const authLoading = useAuthLoading()
const { track } = useGtag()
const { load: loadReseller } = useResellerStatus()
const route = useRoute()

// A ?next=/path sends the user back where they came from (e.g. the reseller
// landing CTA → /reseller/apply). Only internal absolute paths are honoured.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])\S*$/.test(s) ? s : null
}

// A valid ?next wins; otherwise approved resellers land on the reseller panel
// and everyone else on the dashboard.
async function postAuthDest() {
  const next = safeNext()
  if (next) return next
  try {
    // Signed in is signed in: this only picks the panel. Without an answer it is the dashboard, and that asks again itself.
    const s = await Promise.race([loadReseller(true), new Promise<null>(done => setTimeout(done, 4000, null))])
    return localePath(s?.approved ? '/reseller' : '/dashboard')
  } catch {
    return localePath('/dashboard')
  }
}

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const turnstileToken = ref('')
const captcha = ref<{ reset: () => void } | null>(null)
const { data: signin } = await useSignin()
const needCaptcha = computed(() => !!signin.value?.turnstileSiteKey)

// A form with no content of its own: kept out of the index (links still followed).
useSeoMeta({ title: () => `${t('auth.loginTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

// Already signed in? Skip the form.
onMounted(() => { if (auth.isAuthenticated) postAuthDest().then(d => router.replace(d)) })

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value, turnstileToken.value)
    track('login', { method: 'email' })
    authLoading.start(t('auth.loadingDashboard'))
    await router.push(await postAuthDest())
  } catch (e: any) {
    // No answer says nothing about the password. An account opened with Google is told so under non_field_errors.
    error.value = e?.data?.turnstile || e?.data?.detail || e?.data?.non_field_errors?.[0]
      || ([400, 401].includes(e?.statusCode) ? 'This email and this password do not belong together.' : 'No answer from the server. Please try again in a moment.')
    captcha.value?.reset()
    turnstileToken.value = ''
    authLoading.stop()
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <DoorCard :title="t('auth.loginTitle')">
    <GoogleButton />
    <form class="mt-5 grid gap-5" @submit.prevent="submit">
      <div>
        <label for="door-email">{{ t('auth.email') }}</label>
        <input id="door-email" v-model="email" type="email" autocomplete="email" inputmode="email" required>
      </div>
      <div>
        <div class="flex items-baseline justify-between gap-3">
          <label for="door-password">{{ t('auth.password') }}</label>
          <NuxtLink :to="localePath('/forgot-password')" class="pp-link text-base">{{ t('auth.forgot') }}</NuxtLink>
        </div>
        <input id="door-password" v-model="password" type="password" autocomplete="current-password" required>
      </div>
      <TurnstileWidget ref="captcha" v-model="turnstileToken" />
      <p v-if="error" class="pp-err" role="alert">{{ error }}</p>
      <button type="submit" class="pp-btn" :disabled="loading || (needCaptcha && !turnstileToken)">{{ loading ? '…' : t('auth.loginCta') }}</button>
    </form>
    <p class="pp-soft mt-6">{{ t('auth.noAccount') }} <NuxtLink :to="{ path: localePath('/register'), query: safeNext() ? { next: safeNext() } : {} }" class="pp-link">{{ t('auth.signUp') }}</NuxtLink></p>
  </DoorCard>
</template>
