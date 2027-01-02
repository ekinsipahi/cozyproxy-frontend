<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
const me = useShownUser()
const router = useRouter()
const summary = useShownReseller()
const { load } = useResellerStatus()

const nav = computed(() => [
  { to: '/reseller', icon: '📊', label: t('reseller.navOverview') },
  { to: '/reseller/subusers', icon: '👥', label: t('reseller.navSubusers'), highlight: true },
  { to: '/reseller/usage', icon: '📈', label: t('reseller.navUsage') },
  { to: '/reseller/balance', icon: '💳', label: t('reseller.navBalance') },
  { to: '/reseller/api', icon: '🧩', label: t('reseller.navApi') },
])

// null = not known yet: the chip shows a shimmer then, never "$0.00" (see composables/useWallet.ts)
const balance = computed(() => (summary.value ? Number(summary.value.balance_usd || 0) : null))
const rate = computed(() => summary.value?.rate_per_gb || '—')
const open = ref(false)

/** What could not be loaded, also not after a few tries (composables/useCachedData.ts). */
const missing = useState<string[]>('panel_missing', () => [])
// The first page of a visit comes without a check (middleware/reseller.ts): it is made here, and made again while there is
// no answer. Who is not approved goes to the application page.
let here = true
const lost = ref(false) // no answer, also not after these tries
onMounted(async () => {
  for (const wait of [0, 1500, 3000, 6000, 12000]) {
    if (wait) await new Promise(done => setTimeout(done, wait))
    const known = here && await load()
    if (!here || known) {
      if (known && !known.approved) router.replace(localePath('/reseller/apply'))
      return
    }
  }
  lost.value = true
})
onBeforeUnmount(() => { here = false })

// Their money also moves without them: a top-up put on by hand, GB bought through the API. So it is asked again when the tab
// is looked at, like the lists of these pages (composables/useCachedData.ts). Else a new top-up stands in the list, and the
// old balance above it.
let looked = Date.now()
function look() {
  if (document.visibilityState !== 'visible' || Date.now() - looked < 15_000) return
  looked = Date.now()
  load(true).then((known) => { if (here && known && !known.approved) router.replace(localePath('/reseller/apply')) })
}
onMounted(() => {
  document.addEventListener('visibilitychange', look)
  window.addEventListener('focus', look)
})
onBeforeUnmount(() => {
  document.removeEventListener('visibilitychange', look)
  window.removeEventListener('focus', look)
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
    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-64 -translate-x-full flex-col border-r border-line bg-surface transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
      :class="{ 'translate-x-0': open }"
    >
      <div class="flex h-16 items-center border-b border-line px-5">
        <NuxtLink :to="localePath('/reseller')" class="flex items-center gap-2.5">
          <LogoMark :size="30" alt="CozyProxy" />
          <span class="text-[18px] font-bold tracking-tight text-fg">Cozy<span class="text-brand">Proxy</span></span>
        </NuxtLink>
      </div>

      <div class="border-b border-line px-5 py-3">
        <span class="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand/20 to-accent/20 px-3 py-1 text-xs font-bold text-brand">
          🤝 {{ t('reseller.badge') }}
        </span>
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
        <NuxtLink
          :to="localePath('/dashboard')"
          class="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted transition hover:bg-surface-2 hover:text-fg"
        >
          🔁 {{ t('reseller.toDashboard') }}
        </NuxtLink>
        <button
          class="flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm text-muted transition hover:bg-surface-2 hover:text-fg"
          @click="logout"
        >
          🚪 {{ t('panel.logout') }}
        </button>
      </div>
    </aside>

    <div v-if="open" class="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden" @click="open = false" />

    <div class="flex min-h-screen flex-1 flex-col">
      <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-line bg-bg/80 px-5 backdrop-blur">
        <!-- shrink-0: without it a narrow phone squeezes the button to a line nobody can tap -->
        <button type="button" class="btn-ghost h-10 w-10 shrink-0 !p-0 lg:hidden" aria-label="Menu" :aria-expanded="open" @click="open = !open">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18" /></svg>
        </button>

        <div class="flex items-center gap-2">
          <NuxtLink
            :to="localePath('/reseller/balance')"
            class="group flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm transition hover:border-brand/50"
          >
            <span class="sr-only text-muted sm:not-sr-only">{{ t('reseller.balanceChip') }}</span>
            <span class="font-bold" :class="balance === null ? 'text-muted' : (balance > 0 ? 'text-emerald-400' : 'text-amber-400')"><WalletAmount :value="balance" /></span>
          </NuxtLink>
          <span class="hidden items-center gap-1 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted sm:inline-flex">
            {{ t('reseller.rateChip') }} <span class="font-bold text-fg">${{ rate }}/GB</span>
          </span>
        </div>

        <div class="flex items-center gap-2">
          <span class="hidden max-w-[14rem] truncate text-sm text-muted lg:block">{{ me?.email }}</span>
          <ThemeToggle />
          <LangSwitcher />
        </div>
      </header>
      <main class="flex-1 p-5 pb-24 lg:p-8 lg:pb-24">
        <p v-if="missing.length || (lost && !summary)" role="alert" class="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-semibold text-fg">{{ t('panel.notLoaded') }}<button type="button" class="text-brand underline underline-offset-4" @click="refreshNuxtData([...missing]); load(!summary)">{{ t('panel.tryAgain') }}</button></p>
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
.dash-scroll { scrollbar-width: thin; scrollbar-color: rgb(var(--c-line)) transparent; }
.dash-scroll::-webkit-scrollbar { width: 6px; }
.dash-scroll::-webkit-scrollbar-track { background: transparent; }
.dash-scroll::-webkit-scrollbar-thumb { background: rgb(var(--c-line)); border-radius: 999px; }
.dash-scroll:hover::-webkit-scrollbar-thumb { background: rgb(var(--c-muted)); }
</style>
