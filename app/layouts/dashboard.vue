<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const me = useShownUser()
const router = useRouter()

const nav = computed(() => [
  { to: '/dashboard', icon: '📊', label: t('panel.dashboard') },
  { to: '/dashboard/create', icon: '➕', label: t('panel.create'), highlight: true },
  { to: '/dashboard/proxies', icon: '🌐', label: t('panel.myProxies') },
  { to: '/dashboard/balance', icon: '💳', label: t('panel.balance') },
  { to: '/dashboard/invoices', icon: '🧾', label: t('panel.invoices') },
  { to: '/dashboard/traffic', icon: '📈', label: t('panel.traffic') },
  { to: '/dashboard/api', icon: '🧩', label: t('panel.apiDocs') },
  { to: '/dashboard/referral', icon: '🎁', label: t('panel.referral') },
  { to: '/dashboard/support', icon: '💬', label: t('panel.support') },
  { to: '/dashboard/account', icon: '👤', label: t('panel.account') },
  { to: '/dashboard/faq', icon: '❓', label: t('panel.faq') },
])

// Balance chip in the header — always visible = spend feels frictionless.
// One wallet shared with every page (composables/useWallet.ts). `balance` is
// null until the API has answered: the chip then shows a loading shimmer, never
// "$0.00" — a zero that is really "not loaded yet" reads as "my money is gone".
const { balance } = useWallet()

const open = ref(false)
// Top-ups not reported to analytics yet (see composables/useConversions.ts):
// asked on every load, and again when the customer comes back to the tab —
// which is what someone who just paid from a wallet app does. At most once a
// minute, so tab-switching costs nothing.
const { report: reportConversions } = useConversions()
let lastConversionCheck = 0
function checkConversions() {
  if (document.visibilityState !== 'visible' || Date.now() - lastConversionCheck < 60_000) return
  lastConversionCheck = Date.now()
  reportConversions()
}
onMounted(() => {
  checkConversions()
  document.addEventListener('visibilitychange', checkConversions)
})
onBeforeUnmount(() => document.removeEventListener('visibilitychange', checkConversions))

// Dismiss the "preparing your dashboard" interstitial once we're here.
// An approved reseller who comes in by the front door (Google sign-in, a bookmark) belongs in the reseller panel. Whoever
// comes over from there, or opens a page further in, stays: their own lines and the support are only here.
const { load, isApprovedReseller } = useResellerStatus()
onMounted(async () => {
  useAuthLoading().stop()
  const from = String(router.options.history.state.back || '')
  const s = await load()
  if (s?.approved && router.currentRoute.value.path === localePath('/dashboard') && !/^\/(?:reseller|dashboard)(?:[/?]|$)/.test(from)) router.replace(localePath('/reseller'))
})
/** What could not be loaded, also not after a few tries (composables/useCachedData.ts). */
const missing = useState<string[]>('panel_missing', () => [])
// A session that ends on its own (not through a Log out button) goes to sign-in.
useSessionGuard()
function logout() {
  auth.logout()
  router.push(localePath('/'))
}
</script>

<template>
  <div class="min-h-screen bg-bg text-fg lg:flex">
    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-64 -translate-x-full flex-col border-r border-line bg-surface transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
      :class="{ 'translate-x-0': open }"
    >
      <div class="flex h-16 items-center border-b border-line px-5">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-2.5">
          <LogoMark :size="30" alt="CozyProxy" />
          <span class="text-[18px] font-bold tracking-tight text-fg">Cozy<span class="text-brand">Proxy</span></span>
        </NuxtLink>
      </div>

      <nav class="dash-scroll flex flex-col gap-1 overflow-y-auto p-3">
        <NuxtLink
          v-for="item in nav"
          :key="item.to"
          :to="localePath(item.to)"
          class="group flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition"
          :class="item.highlight
            ? 'btn-primary !justify-start !rounded-xl !px-4 !py-2.5'
            : 'text-muted hover:bg-surface-2 hover:text-fg'"
          active-class="!bg-brand/10 !text-brand !shadow-none"
          @click="open = false"
        >
          <span class="transition group-hover:scale-110">{{ item.icon }}</span> {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="mt-auto space-y-2 border-t border-line p-3">
        <NuxtLink v-if="isApprovedReseller" :to="localePath('/reseller')" class="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted transition hover:bg-surface-2 hover:text-fg" @click="open = false">🔁 {{ t('reseller.openPanel') }}</NuxtLink>
        <button
          class="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted transition hover:bg-surface-2 hover:text-fg"
          @click="logout"
        >
          🚪 {{ t('panel.logout') }}
        </button>
      </div>
    </aside>

    <!-- Backdrop (mobile) -->
    <div v-if="open" class="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden" @click="open = false" />

    <!-- Main -->
    <div class="flex min-h-screen flex-1 flex-col">
      <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-bg/80 px-5 backdrop-blur">
        <!-- shrink-0: without it a narrow phone squeezes the button to a line nobody can tap -->
        <button type="button" class="btn-ghost h-10 w-10 shrink-0 !p-0 lg:hidden" aria-label="Menu" :aria-expanded="open" @click="open = !open">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        </button>

        <!-- Balance chip -->
        <NuxtLink
          :to="localePath('/dashboard/balance')"
          class="group flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm transition hover:border-brand/50"
        >
          <span class="sr-only text-muted sm:not-sr-only">{{ t('panel.balanceChip') }}</span>
          <span class="font-bold" :class="balance === null ? 'text-muted' : (balance > 0 ? 'text-emerald-400' : 'text-amber-400')">
            <WalletAmount :value="balance" />
          </span>
          <span class="flex h-5 w-5 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand transition group-hover:bg-brand group-hover:text-on-brand">＋</span>
        </NuxtLink>

        <div class="flex items-center gap-2">
          <span class="hidden max-w-[14rem] truncate text-sm text-muted md:block">{{ me?.email }}</span>
          <ThemeToggle />
          <LangSwitcher />
        </div>
      </header>
      <main class="flex-1 p-5 pb-24 lg:p-8 lg:pb-24">
        <p v-if="missing.length" role="alert" class="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-semibold text-fg">{{ t('panel.notLoaded') }}<button type="button" class="text-brand underline underline-offset-4" @click="refreshNuxtData([...missing])">{{ t('panel.tryAgain') }}</button></p>
        <slot />
      </main>
    </div>

    <!-- AI agent chatbox — floating, on every dashboard page -->
    <AssistantChat />
  </div>
</template>

<style scoped>
/* Slim, themed scrollbar for the sidebar drawer (was the default chunky one) */
.dash-scroll { scrollbar-width: thin; scrollbar-color: rgb(var(--c-line)) transparent; }
.dash-scroll::-webkit-scrollbar { width: 6px; }
.dash-scroll::-webkit-scrollbar-track { background: transparent; }
.dash-scroll::-webkit-scrollbar-thumb { background: rgb(var(--c-line)); border-radius: 999px; }
.dash-scroll:hover::-webkit-scrollbar-thumb { background: rgb(var(--c-muted)); }
</style>
