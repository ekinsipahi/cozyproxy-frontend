<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const localePath = useLocalePath()
const api = useApi()
const router = useRouter()

useSeoMeta({ title: () => `${t('panel.create')} — ${t('brand')}` })

interface Tier { min_gb: string; price_per_gb: string }
interface ProxyType { slug: string; name: string; tagline: string; tiers: Tier[]; min_open_usd?: string }

const { data: proxyTypes, status: typesStatus } = useCachedData<ProxyType[]>('ptypes', () => api.get<ProxyType[]>(API.billing.proxyTypes))
const { data: avail } = useCachedData<{ available: string[] }>('avail-types', () =>
  api.get<{ available: string[] }>(API.proxies.availableTypes).catch(() => ({ available: [] as string[] })),
)
// Shared wallet (composables/useWallet.ts). Until it is known this page shows
// a spinner: "add credit first" must never be said to someone who has credit.
const { balance: walletBalance, known: walletKnown } = useWallet()
const available = computed(() => avail.value?.available || [])
const balance = computed(() => walletBalance.value ?? 0)
// A line is funded from wallet credit, so require a positive balance first.
const hasCredit = computed(() => balance.value > 0)

// Whole-GB types (mobile/datacenter) need at least ~1 GB's worth of free balance
// to open; the backend enforces it, we mirror it here so the button is disabled
// and we say exactly how much to add.
const minOpen = (pt: ProxyType) => Number(pt.min_open_usd || 0)
const canOpen = (pt: ProxyType) => balance.value >= minOpen(pt)
const shortfall = (pt: ProxyType) => Math.max(minOpen(pt) - balance.value, 0)
const money = (n: number) => '$' + n.toFixed(2)

const META: Record<string, { icon: string; descKey: string; labelKey: string }> = {
  residential: { icon: '🏠', descKey: 'panel.residentialDesc', labelKey: 'panel.residential' },
  datacenter: { icon: '⚡', descKey: 'panel.datacenterDesc', labelKey: 'panel.datacenter' },
  mobile: { icon: '📱', descKey: 'panel.mobileDesc', labelKey: 'panel.mobile' },
  // Our own residential network: only listed once the backend marks it
  // active + available (NETWORK_ENABLED), so this is inert until launch.
  network: { icon: '🌐', descKey: 'panel.networkDesc', labelKey: 'panel.network' },
}
const types = computed(() =>
  (proxyTypes.value || []).filter(p => META[p.slug] && available.value.includes(p.slug)),
)

function rate(pt: ProxyType) {
  const one = pt.tiers.find(tr => Number(tr.min_gb) <= 1) || pt.tiers[0]
  return one ? Number(one.price_per_gb).toFixed(2) : '—'
}

const { track } = useGtag()
const endpointName = ref('')
const creating = ref('')
const error = ref('')
async function create(slug: string) {
  error.value = ''; creating.value = slug
  try {
    const acc = await api.post<{ id: string }>(API.proxies.enable, {
      proxy_type: slug,
      name: endpointName.value,
    })
    track('create_proxy', { proxy_type: slug })
    await router.push(localePath(`/dashboard/proxy/${acc.id}`))
  } catch (e: any) {
    error.value = e?.data?.detail || e?.data?.error || e?.data?.message || 'Could not create the proxy line.'
    creating.value = ''
  }
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.chooseType') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('panel.chooseTypeHelp') }}</p>

    <div class="mt-5 max-w-sm">
      <label class="text-xs text-muted">{{ t('panel.endpointName') }}</label>
      <input v-model="endpointName" type="text" :placeholder="t('panel.endpointNamePh')" class="mt-1 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none focus:border-brand" />
      <p class="mt-1 text-xs text-muted">{{ t('panel.multiTypeHint') }}</p>
    </div>

    <p v-if="error" class="mt-3 text-sm text-red-400">{{ error }}</p>

    <!-- Must load credit before a line can be provisioned -->
    <div v-if="walletKnown && !hasCredit" class="mt-6 card max-w-lg">
      <div class="flex items-start gap-3">
        <span class="text-2xl">💳</span>
        <div>
          <h2 class="font-bold text-fg">{{ t('panel.needCreditTitle') }}</h2>
          <p class="mt-1 text-sm text-muted">{{ t('panel.needCreditBody') }}</p>
          <NuxtLink :to="localePath('/dashboard/balance')" class="btn-primary mt-4 inline-block">
            {{ t('panel.addCredit') }}
          </NuxtLink>
        </div>
      </div>
    </div>

    <div v-if="!walletKnown || (typesStatus === 'pending' && !proxyTypes)" class="mt-8 card"><Spinner /></div>

    <div v-else-if="!types.length" class="mt-8 card max-w-lg text-center">
      <div class="text-3xl">🛠️</div>
      <p class="mt-2 text-muted">{{ t('panel.noTypes') }}</p>
    </div>

    <div v-else class="mt-8 grid gap-5 md:grid-cols-3">
      <div v-for="pt in types" :key="pt.slug" class="card card-hover flex flex-col text-center">
        <div class="text-4xl">{{ META[pt.slug].icon }}</div>
        <h2 class="mt-3 text-xl font-bold text-fg">{{ t(META[pt.slug].labelKey) }}</h2>
        <!-- Own pool is in a closed admin test: say so on the card. -->
        <span v-if="pt.slug === 'network'" class="badge-gold mx-auto mt-2">🧪 {{ t('panel.testBadge') }}</span>
        <p class="mt-2 flex-1 text-sm text-muted">{{ t(META[pt.slug].descKey) }}</p>
        <p v-if="minOpen(pt) >= 0.1" class="mt-3 text-xs text-muted">🔒 {{ t('panel.minToOpen', { amount: money(minOpen(pt)) }) }}</p>

        <!-- Affordable → create. Not affordable (ANY type, residential included) →
             a clear 'Add credit / Add $X more' CTA, never a mystery greyed button. -->
        <button v-if="canOpen(pt)" :disabled="creating === pt.slug" class="btn-primary mt-3 w-full disabled:opacity-60" @click="create(pt.slug)">
          {{ creating === pt.slug ? t('panel.creating') : t('panel.configure2') }}
        </button>
        <NuxtLink v-else :to="localePath('/dashboard/balance')" class="btn-ghost mt-3 w-full border border-line !bg-surface-2">
          💳 {{ balance <= 0 ? t('panel.addCredit') : t('panel.insufficientForType', { amount: money(shortfall(pt)) }) }}
        </NuxtLink>
      </div>

      <!-- Premium residential — not implemented yet: blurred, coming-soon teaser.
           Not clickable; shows a ✕ on hover to signal it can't be opened. -->
      <div
        class="card group relative flex min-h-[16rem] cursor-not-allowed select-none flex-col overflow-hidden text-center"
        :aria-label="t('panel.premium') + ' — ' + t('panel.comingSoon')"
        role="note"
      >
        <div class="pointer-events-none opacity-60 blur-[3px]">
          <div class="text-4xl">💎</div>
          <h2 class="mt-3 text-xl font-bold text-fg">{{ t('panel.premium') }}</h2>
          <p class="mt-2 flex-1 text-sm text-muted">{{ t('panel.premiumDesc') }}</p>
          <div class="btn-primary mt-3 w-full">{{ t('panel.configure2') }}</div>
        </div>
        <div class="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span class="badge-gold">🚀 {{ t('panel.comingSoon') }}</span>
          <span class="hidden text-6xl font-thin text-red-400/70 group-hover:block">✕</span>
        </div>
      </div>
    </div>
  </div>
</template>
