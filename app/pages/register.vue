<script setup lang="ts">
import { API, API_BASE } from '~/config/api'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const router = useRouter()
const { track } = useGtag()
const authLoading = useAuthLoading()
const route = useRoute()

// A ?next=/path returns the user where they came from (e.g. the reseller
// landing CTA → /reseller/apply). Only internal absolute paths are honoured.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])\S*$/.test(s) ? s : null
}

// Somebody who began on a public page need not type it twice (components/StartForm.vue says how it gets here).
const email = ref(useState('start-email', () => '').value.slice(0, 254))
const password = ref('')
const displayName = ref('')
const error = ref('')
const loading = ref(false)
const turnstileToken = ref('')
const captcha = ref<{ reset: () => void } | null>(null)
const { data: signin } = await useSignin()
const needCaptcha = computed(() => !!signin.value?.turnstileSiteKey)
// Arrived with an offer from an advert (composables/useOffer.ts): the sign-up carries the
// offer, and the form says so. Client-only (it lives in this browser's storage).
const offers = useOffer()
const offerCode = ref('')
const offerCap = ref('')

// A form with no content of its own: kept out of the index (links still followed).
useSeoMeta({ title: () => `${t('auth.registerTitle')} | ${t('brand')}`, robots: 'noindex, follow' })

onMounted(async () => {
  if (auth.isAuthenticated) { router.replace(safeNext() || localePath('/dashboard')); return }
  // Say "offer attached" only when the API confirms it is still open: the note
  // is a promise, and the sign-up carries the code either way.
  const held = offers.current(route.query.offer)
  if (!held) return
  try {
    const o = await $fetch<{ code: string; open: boolean; cap_usd?: string }>(
      API.billing.offer(held), { baseURL: API_BASE, timeout: 6000 })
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
    error.value = data?.turnstile || data?.email?.[0] || data?.password?.[0] || data?.detail || 'The account could not be opened. Please try once more.'
    captcha.value?.reset()
    turnstileToken.value = ''
    authLoading.stop()
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <DoorCard :title="t('auth.registerTitle')" :text="locale === 'en' ? 'An email and a password are enough.' : undefined">
    <p v-if="offerCode" class="pp-good mt-5">{{ t('offer.signupNote', { cap: offerCap }) }}</p>
    <GoogleButton />
    <form class="mt-5 grid gap-5" @submit.prevent="submit">
      <div>
        <label for="door-email">{{ t('auth.email') }}</label>
        <input id="door-email" v-model="email" type="email" autocomplete="email" inputmode="email" required>
      </div>
      <div>
        <label for="door-name">{{ t('auth.displayName') }}</label>
        <input id="door-name" v-model="displayName" type="text" autocomplete="nickname">
      </div>
      <div>
        <label for="door-password">{{ t('auth.password') }}</label>
        <input id="door-password" v-model="password" type="password" autocomplete="new-password" minlength="8" required>
      </div>
      <TurnstileWidget ref="captcha" v-model="turnstileToken" />
      <p v-if="error" class="pp-err" role="alert">{{ error }}</p>
      <button type="submit" class="pp-btn" :disabled="loading || (needCaptcha && !turnstileToken)">{{ loading ? '…' : t('auth.registerCta') }}</button>
      <!-- What is agreed to, right under the button that does it -->
      <div class="text-base text-soft">
        <p>{{ locale === 'en' && !signin?.googleClientId ? 'By creating an account, you accept the four pages below.' : t('auth.consentLine') }}</p>
        <p class="mt-2 flex flex-wrap gap-x-5 gap-y-1" lang="en">
          <NuxtLink to="/legal/terms" class="pp-link">Terms</NuxtLink><NuxtLink to="/legal/privacy" class="pp-link">Privacy</NuxtLink><NuxtLink to="/legal/refunds" class="pp-link">Refunds</NuxtLink><NuxtLink to="/legal/acceptable-use" class="pp-link">Acceptable use</NuxtLink>
        </p>
      </div>
    </form>
    <p class="pp-soft mt-6">{{ t('auth.haveAccount') }} <NuxtLink :to="{ path: localePath('/login'), query: safeNext() ? { next: safeNext() } : {} }" class="pp-link">{{ t('auth.signIn') }}</NuxtLink></p>
  </DoorCard>
</template>
