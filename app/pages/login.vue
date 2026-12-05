<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const router = useRouter()
const authLoading = useAuthLoading()
const { track } = useGtag()
const config = useRuntimeConfig()
const { load: loadReseller } = useResellerStatus()
const route = useRoute()

// A ?next=/path sends the user back where they came from (e.g. the reseller
// landing CTA → /reseller/apply). Only internal absolute paths are honoured.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])/.test(s) ? s : null
}

// A valid ?next wins; otherwise approved resellers land on the reseller panel
// and everyone else on the dashboard.
async function postAuthDest() {
  const next = safeNext()
  if (next) return next
  try {
    const s = await loadReseller(true)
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
const needCaptcha = computed(() => !!config.public.turnstileSiteKey)

// A form with no content of its own: kept out of the index (links still followed).
useSeoMeta({ title: () => `${t('auth.loginTitle')} — ${t('brand')}`, robots: 'noindex, follow' })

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
    error.value = e?.data?.turnstile || e?.data?.detail || 'Invalid credentials.'
    captcha.value?.reset()
    turnstileToken.value = ''
    authLoading.stop()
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
          <h1 class="mt-4 text-2xl font-extrabold tracking-tight text-fg">{{ t('auth.loginTitle') }}</h1>
          <p class="mt-1.5 text-sm text-muted">Welcome back — sign in to your dashboard.</p>
        </div>

        <!-- Social first -->
        <div class="mt-7"><GoogleButton /></div>
        <div class="my-5 flex items-center gap-3 text-xs text-muted">
          <span class="h-px flex-1 bg-line" /> {{ t('auth.or') }} <span class="h-px flex-1 bg-line" />
        </div>

        <form class="space-y-4" @submit.prevent="submit">
          <div>
            <label class="text-sm font-medium text-muted">{{ t('auth.email') }}</label>
            <input v-model="email" type="email" required class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" />
          </div>
          <div>
            <div class="flex items-center justify-between">
              <label class="text-sm font-medium text-muted">{{ t('auth.password') }}</label>
              <NuxtLink :to="localePath('/forgot-password')" class="text-xs text-brand hover:underline">{{ t('auth.forgot') }}</NuxtLink>
            </div>
            <input v-model="password" type="password" required class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" />
          </div>
          <TurnstileWidget ref="captcha" v-model="turnstileToken" class="pt-1" />
          <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
          <button type="submit" :disabled="loading || (needCaptcha && !turnstileToken)" class="btn-primary w-full !py-3 disabled:opacity-60">
            {{ loading ? '…' : t('auth.loginCta') }}
          </button>
        </form>

        <p class="mt-6 text-center text-sm text-muted">
          {{ t('auth.noAccount') }}
          <NuxtLink :to="localePath('/register')" class="font-semibold text-brand hover:underline">{{ t('auth.signUp') }}</NuxtLink>
        </p>
      </div>
      <div class="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-muted">
        <span class="inline-flex items-center gap-1"><AppIcon name="ban" class="h-3 w-3" /> No KYC</span>
        <span class="inline-flex items-center gap-1"><AppIcon name="lock" class="h-3 w-3" /> No activity logs</span>
        <span class="inline-flex items-center gap-1"><CoinIcon slug="bitcoin" class="h-3.5 w-3.5" /> Crypto welcome</span>
      </div>
    </div>
  </div>
</template>
