<script setup lang="ts">
const { t } = useI18n()
const auth = useAuthStore()
const localePath = useLocalePath()
const router = useRouter()
const authLoading = useAuthLoading()
const { track } = useGtag()
const route = useRoute()
const offers = useOffer()

// Honour a ?next=/path (e.g. the reseller CTA → /reseller/apply) after a Google
// sign-in; only internal absolute paths are allowed.
function safeNext(): string | null {
  const raw = route.query.next
  const s = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  return s && /^\/(?![/\\])\S*$/.test(s) ? s : null
}

const loading = ref(false)
const error = ref('')
const { data: signin, status } = useSignin()
const clientId = computed(() => signin.value?.googleClientId || '')
/** No Google id set for this shop: no button, and no "or" under it either. */
const offered = computed(() => !!clientId.value || status.value !== 'success')

let tokenClient: any = null

function loadGsi(): Promise<void> {
  return new Promise((resolve, reject) => {
    if ((window as any).google?.accounts?.oauth2) return resolve()
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.defer = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Failed to load Google script'))
    document.head.appendChild(s)
  })
}

async function signIn() {
  error.value = ''
  if (!clientId.value) {
    error.value = 'Google sign-in is not configured.'
    return
  }
  loading.value = true
  try {
    await loadGsi()
    tokenClient = (window as any).google.accounts.oauth2.initTokenClient({
      client_id: clientId.value,
      scope: 'email profile',
      callback: async (resp: any) => {
        try {
          if (resp.error) throw new Error(resp.error)
          // The offer / campaign tags ride along; the API uses them only when
          // this sign-in creates the account (see composables/useOffer.ts).
          const data = await auth.googleLogin(resp.access_token, offers.payload(route.query.offer))
          // Backend flags a brand-new account (created) so we can tell a Google
          // sign-UP apart from a returning sign-IN; falls back to 'login'.
          if (data?.created) {
            track('sign_up', { method: 'google', offer: data?.offer || undefined })
            offers.clear()
          } else {
            track('login', { method: 'google' })
          }
          authLoading.start(t('auth.loadingDashboard'))
          await router.push(safeNext() || localePath('/dashboard'))
        } catch (e: any) {
          error.value = e?.data?.detail || 'Google sign-in failed.'
          authLoading.stop()
        } finally {
          loading.value = false
        }
      },
      // Fires when the user closes/cancels the Google popup (or it's blocked).
      // Google does NOT call the success `callback` on cancel, so without this the
      // button stays stuck in `loading` and can't be reopened without a refresh.
      error_callback: (err: any) => {
        loading.value = false
        if (err?.type === 'popup_failed_to_open') {
          error.value = 'Your browser blocked the Google window. Allow pop-ups for this site and try again.'
        }
        // popup_closed (user cancelled) → reset silently so they can retry instantly.
      },
    })
    tokenClient.requestAccessToken()
  } catch (e: any) {
    error.value = e?.message || 'Google sign-in failed.'
    loading.value = false
  }
}
</script>

<template>
  <div v-if="offered" class="mt-6">
    <button type="button" class="gbtn" :disabled="loading" @click="signIn">
      <span class="gbtn-ico">
        <svg viewBox="0 0 24 24" class="h-[18px] w-[18px]" aria-hidden="true">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.19 3.32v2.77h3.54c2.08-1.92 3.29-4.74 3.29-8.1z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.54-2.77c-.98.66-2.23 1.06-3.74 1.06-2.87 0-5.3-1.94-6.16-4.55H2.18v2.86A11 11 0 0 0 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.08a6.6 6.6 0 0 1 0-4.16V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.86z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.07.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.86C6.7 7.32 9.13 5.38 12 5.38z"/>
        </svg>
      </span>
      <span>{{ loading ? '…' : t('auth.google') }}</span>
    </button>
    <p v-if="error" class="pp-err mt-2" role="alert">{{ error }}</p>
    <p class="mt-5 flex items-center gap-3 text-base text-muted"><span class="h-px flex-1 bg-line" />{{ t('auth.or') }}<span class="h-px flex-1 bg-line" /></p>
  </div>
</template>

<style scoped>
.gbtn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  border-radius: 0.9rem;
  border: 1px solid rgb(var(--c-line));
  background: rgb(var(--c-surface-2));
  padding: 0.72rem 1rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: rgb(var(--c-fg));
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}
.gbtn:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: rgb(var(--c-fg) / 0.22);
  box-shadow: 0 10px 22px -12px rgb(0 0 0 / 0.4);
}
.gbtn:active:not(:disabled) { transform: translateY(0); }
.gbtn:disabled { opacity: 0.6; cursor: default; }
/* Google asks for its mark on white. */
.gbtn-ico {
  display: grid;
  place-items: center;
  height: 24px;
  width: 24px;
  border-radius: 6px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.06);
}
</style>
