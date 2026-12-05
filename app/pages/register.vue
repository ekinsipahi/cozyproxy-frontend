<script setup lang="ts">
import { API } from '~/config/api'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const router = useRouter()
const { track } = useGtag()
const authLoading = useAuthLoading()
const config = useRuntimeConfig()
const route = useRoute()

// A ?next=/path returns the user where they came from (e.g. the reseller
// landing CTA → /reseller/apply). Only internal absolute paths are honoured.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])/.test(s) ? s : null
}

// The public site's start prompt hands the address over as ?email=…
const email = ref(typeof route.query.email === 'string' ? route.query.email.slice(0, 254) : '')
const password = ref('')
const displayName = ref('')
const error = ref('')
const loading = ref(false)
const turnstileToken = ref('')
const captcha = ref<{ reset: () => void } | null>(null)
const needCaptcha = computed(() => !!config.public.turnstileSiteKey)
// Arrived through an offer landing page (/welcome/*): the sign-up carries the
// offer, and the form says so. Client-only (it lives in this browser's storage).
const offers = useOffer()
const offerCode = ref('')
const offerCap = ref('')

// A form with no content of its own: kept out of the index (links still followed).
useSeoMeta({ title: () => `${t('auth.registerTitle')} — ${t('brand')}`, robots: 'noindex, follow' })

onMounted(async () => {
  if (auth.isAuthenticated) { router.replace(safeNext() || localePath('/dashboard')); return }
  // Say "offer attached" only when the API confirms it is still open: the note
  // is a promise, and the sign-up carries the code either way.
  const held = offers.current(route.query.offer)
  if (!held) return
  try {
    const o = await $fetch<{ code: string; open: boolean; cap_usd?: string }>(
      API.billing.offer(held), { baseURL: config.public.apiBase as string, timeout: 6000 })
    const cap = Number(o?.cap_usd)
    if (o?.open && cap > 0) {
      offerCap.value = '$' + cap.toLocaleString('en-US', { maximumFractionDigits: 0 })
      offerCode.value = o.code
    }
  } catch { /* API unreachable: no note, the sign-up still sends the code */ }
})

async function submit() {
  error.value = ''
  loading.value = true
  try {
    const data = await auth.register({
      email: email.value,
      password: password.value,
      display_name: displayName.value,
      locale: locale.value,
      ref: String(useRoute().query.ref || ''),
      turnstile_token: turnstileToken.value,
      ...offers.payload(route.query.offer),
    } as any)
    track('sign_up', { method: 'email', referred: !!useRoute().query.ref, offer: data?.offer || undefined })
    offers.clear()
    authLoading.start(t('auth.creatingAccount'))
    await router.push(safeNext() || localePath('/dashboard'))
  } catch (e: any) {
    const data = e?.data
    error.value = data?.turnstile || data?.email?.[0] || data?.password?.[0] || data?.detail || 'Could not create account.'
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
          <h1 class="mt-4 text-2xl font-extrabold tracking-tight text-fg">{{ t('auth.registerTitle') }}</h1>
          <p class="mt-1.5 text-sm text-muted">Email only — no ID, no KYC. Live in minutes.</p>
        </div>

        <p v-if="offerCode" class="mt-5 flex items-start gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-2.5 text-sm text-fg">
          <AppIcon name="gift" class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
          <span>{{ t('offer.signupNote', { cap: offerCap }) }}</span>
        </p>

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
            <label class="text-sm font-medium text-muted">{{ t('auth.displayName') }}</label>
            <input v-model="displayName" type="text" class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" />
          </div>
          <div>
            <label class="text-sm font-medium text-muted">{{ t('auth.password') }}</label>
            <input v-model="password" type="password" required minlength="8" class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" />
          </div>
          <TurnstileWidget ref="captcha" v-model="turnstileToken" class="pt-1" />
          <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
          <button type="submit" :disabled="loading || (needCaptcha && !turnstileToken)" class="btn-primary w-full !py-3 disabled:opacity-60">
            {{ loading ? '…' : t('auth.registerCta') }}
          </button>
          <!-- Consent + legal, right under the action it applies to -->
          <p class="text-center text-[11px] leading-relaxed text-muted">
            Spin up your account and you’re good with our
            <NuxtLink :to="localePath('/terms-of-service')" class="text-brand hover:underline">Terms</NuxtLink>,
            <NuxtLink :to="localePath('/privacy-policy')" class="text-brand hover:underline">Privacy&nbsp;Policy</NuxtLink> and
            <NuxtLink :to="localePath('/refund-policy')" class="text-brand hover:underline">Refund&nbsp;Policy</NuxtLink>. No spam, no catches.
          </p>
        </form>

        <p class="mt-6 text-center text-sm text-muted">
          {{ t('auth.haveAccount') }}
          <NuxtLink :to="localePath('/login')" class="font-semibold text-brand hover:underline">{{ t('auth.signIn') }}</NuxtLink>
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
