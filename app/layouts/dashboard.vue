<script setup lang="ts">
import { SITE } from '~/data/site'

const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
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
// Dismiss the "preparing your dashboard" interstitial once we're here.
// Approved resellers belong in the reseller panel, not the retail dashboard —
// bounce them to /reseller (catch-all for reload / bookmark / Google login).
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

onMounted(async () => {
  useAuthLoading().stop()
  const { load } = useResellerStatus()
  const s = await load()
  if (s?.approved) router.replace(localePath('/reseller'))
})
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
          <LogoMark :size="30" alt="ProxyPal" />
          <span class="font-mono text-[17px] font-bold tracking-tight text-fg">proxy<span class="text-brand">pal</span></span>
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
        <!-- Review reward, the same offer and words as ipsterr's sidebar: 5★ on Trustpilot + a support
             ticket → $2 credit (existing depositors only; credited by hand). Links to this site's own profile. -->
        <div class="rounded-xl border border-brand/30 bg-gradient-to-br from-brand/10 to-transparent p-3">
          <div class="flex items-center gap-1.5 text-sm font-bold text-fg">
            <span class="tracking-tight text-brand">★★★★★</span>
            <span>Earn $2 credit</span>
          </div>
          <p class="mt-1 text-xs leading-relaxed text-muted">
            Leave a 5-star review, then open a
            <NuxtLink :to="localePath('/dashboard/support')" class="font-semibold text-brand hover:underline">support ticket</NuxtLink>
            to claim — we’ll add <strong class="text-fg">$2</strong> to your wallet.
          </p>
          <a
            :href="SITE.trustpilot" target="_blank" rel="noopener"
            class="mt-2 flex items-center justify-center gap-1.5 rounded-lg bg-brand/15 px-3 py-1.5 text-xs font-semibold text-brand transition hover:bg-brand/25"
          >
            Review on Trustpilot →
          </a>
          <p class="mt-1.5 text-[10px] leading-tight text-muted/70">Valid for existing customers who’ve topped up before.</p>
        </div>
        <a
          href="https://t.me/sterrtech" target="_blank" rel="noopener"
          class="flex items-center gap-3 rounded-xl border border-[#229ED9]/30 bg-[#229ED9]/10 px-4 py-2.5 text-sm font-medium text-[#229ED9] transition hover:bg-[#229ED9]/20"
        >
          <TelegramIcon class="h-4 w-4" /> {{ t('nav.community') }}
        </a>
        <button
          class="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted transition hover:bg-surface-2 hover:text-fg"
          @click="logout"
        >
          🚪 {{ t('panel.logout') }}
        </button>
        <OperatorLine />
      </div>
    </aside>

    <!-- Backdrop (mobile) -->
    <div v-if="open" class="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden" @click="open = false" />

    <!-- Main -->
    <div class="flex min-h-screen flex-1 flex-col">
      <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-bg/80 px-5 backdrop-blur">
        <button class="btn-ghost h-10 w-10 !p-0 lg:hidden" @click="open = !open">☰</button>

        <!-- Balance chip -->
        <NuxtLink
          :to="localePath('/dashboard/balance')"
          class="group flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm transition hover:border-brand/50"
        >
          <span class="text-muted">{{ t('panel.balanceChip') }}</span>
          <span class="font-bold" :class="balance === null ? 'text-muted' : (balance > 0 ? 'text-emerald-400' : 'text-amber-400')">
            <WalletAmount :value="balance" />
          </span>
          <span class="flex h-5 w-5 items-center justify-center rounded-full bg-brand/15 text-xs font-bold text-brand transition group-hover:bg-brand group-hover:text-on-brand">＋</span>
        </NuxtLink>

        <div class="flex items-center gap-2">
          <span class="hidden text-sm text-muted md:block">{{ auth.user?.email }}</span>
          <ThemeToggle />
          <LangSwitcher />
        </div>
      </header>
      <main class="flex-1 p-5 lg:p-8">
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
