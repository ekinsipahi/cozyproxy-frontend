<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'default', middleware: ['auth', 'reseller'] })

const { t } = useI18n()
const localePath = useLocalePath()
const router = useRouter()
const api = useApi()
const { summary: state, load } = useResellerStatus()
const summary = useShownReseller()

useSeoMeta({ title: () => `${t('reseller.applyTitle')} — ${t('brand')}` })

const companyName = ref('')
const note = ref('')
const submitting = ref(false)
useSessionGuard() // no panel around this page, so it looks after the end of the session itself
const error = ref('')

/** Asked, with or without an answer. Until then neither the form nor a verdict stands here. */
const asked = ref(false)
const status = computed(() => summary.value?.status || (asked.value ? 'none' : ''))

onMounted(async () => {
  const known = await load(true)
  asked.value = true
  if (known?.approved) router.replace(localePath('/reseller'))
})

async function submit() {
  submitting.value = true
  error.value = ''
  try {
    // What the server says about it stands at once. Were only the question after it to fail, the form would still be here.
    state.value = await api.post<ResellerSummary>(API.reseller.apply, { company_name: companyName.value, note: note.value })
    await load(true)
  } catch (e: any) {
    error.value = e?.data?.detail || 'Could not submit your application.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="mx-auto max-w-2xl px-5 py-16">
    <div class="text-center">
      <span class="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand/20 to-accent/20 px-3 py-1 text-xs font-bold text-brand">
        🤝 {{ t('reseller.badge') }}
      </span>
      <h1 class="mt-4 text-3xl font-extrabold tracking-tight text-fg">{{ t('reseller.applyTitle') }}</h1>
      <p class="mx-auto mt-2 max-w-lg text-sm text-muted">{{ t('reseller.applyIntro') }}</p>
    </div>

    <!-- Approved (edge: middleware normally redirects first) -->
    <Spinner v-if="!status" />
    <div v-else-if="status === 'approved'" class="mt-8 card text-center">
      <p class="text-fg">{{ t('reseller.applyApproved') }}</p>
      <NuxtLink :to="localePath('/reseller')" class="btn-primary mt-4 inline-block px-5 py-2.5">{{ t('reseller.openPanel') }}</NuxtLink>
    </div>

    <!-- Pending review -->
    <div v-else-if="status === 'pending'" class="mt-8 card text-center">
      <div class="text-4xl">⏳</div>
      <h2 class="mt-3 text-lg font-bold text-fg">{{ t('reseller.applyPendingTitle') }}</h2>
      <p class="mx-auto mt-2 max-w-md text-sm text-muted">{{ t('reseller.applyPendingBody') }}</p>
      <NuxtLink :to="localePath('/dashboard')" class="btn-ghost mt-4 inline-block px-5 py-2.5">{{ t('reseller.toDashboard') }}</NuxtLink>
    </div>

    <!-- Suspended -->
    <div v-else-if="status === 'suspended'" class="mt-8 card text-center">
      <div class="text-4xl">⛔</div>
      <h2 class="mt-3 text-lg font-bold text-fg">{{ t('reseller.applySuspendedTitle') }}</h2>
      <p class="mx-auto mt-2 max-w-md text-sm text-muted">{{ t('reseller.applySuspendedBody') }}</p>
    </div>

    <!-- Application form -->
    <div v-else class="mt-8">
      <div class="grid gap-3 sm:grid-cols-3">
        <div class="card text-center">
          <div class="text-2xl">💵</div>
          <div class="mt-1 text-sm font-bold text-fg">{{ t('reseller.perkRateTitle') }}</div>
          <p class="mt-1 text-xs text-muted">{{ t('reseller.perkRateBody') }}</p>
        </div>
        <div class="card text-center">
          <div class="text-2xl">⚙️</div>
          <div class="mt-1 text-sm font-bold text-fg">{{ t('reseller.perkApiTitle') }}</div>
          <p class="mt-1 text-xs text-muted">{{ t('reseller.perkApiBody') }}</p>
        </div>
        <div class="card text-center">
          <div class="text-2xl">📊</div>
          <div class="mt-1 text-sm font-bold text-fg">{{ t('reseller.perkUsageTitle') }}</div>
          <p class="mt-1 text-xs text-muted">{{ t('reseller.perkUsageBody') }}</p>
        </div>
      </div>

      <form class="mt-6 card space-y-4" @submit.prevent="submit">
        <div>
          <label class="text-sm font-medium text-muted">{{ t('reseller.companyName') }}</label>
          <input v-model="companyName" type="text" maxlength="120" class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" />
        </div>
        <div>
          <label class="text-sm font-medium text-muted">{{ t('reseller.applyNote') }}</label>
          <textarea v-model="note" rows="4" class="mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg outline-none transition focus:border-brand" :placeholder="t('reseller.applyNotePh')" />
        </div>
        <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
        <button type="submit" :disabled="submitting" class="btn-primary w-full !py-3 disabled:opacity-60">
          {{ submitting ? '…' : t('reseller.applyCta') }}
        </button>
      </form>
    </div>
  </div>
</template>
