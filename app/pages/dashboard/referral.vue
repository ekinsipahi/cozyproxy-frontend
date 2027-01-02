<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
const api = useApi()
useSeoMeta({ title: () => `${t('panel.referral')} — ${t('brand')}` })

interface Referral { code: string; link: string; referred_count: number; earned_usd: string; rate: string }
const { data: referral, status: refStatus } = useCachedData<Referral>('referral', () => api.get<Referral>(API.auth.referral))
const loading = computed(() => refStatus.value === 'pending' && !referral.value)

const copied = ref(false)
async function copy() {
  if (!referral.value?.link) return
  try { await navigator.clipboard.writeText(referral.value.link); copied.value = true; setTimeout(() => (copied.value = false), 1500) } catch {}
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.referral') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('referralPage.subtitle', { rate: referral?.rate || '10' }) }}</p>

    <div v-if="loading" class="mt-6 card"><Spinner /></div>
    <div v-else class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div class="card">
        <div class="text-sm text-muted">{{ t('referralPage.referred') }}</div>
        <div class="mt-1 text-3xl font-extrabold text-fg">{{ referral?.referred_count ?? '…' }}</div>
      </div>
      <div class="card">
        <div class="text-sm text-muted">{{ t('referralPage.earned') }}</div>
        <div class="mt-1 text-3xl font-extrabold text-brand">{{ referral?.earned_usd == null ? '…' : '$' + Number(referral?.earned_usd).toFixed(2) }}</div>
      </div>
      <div class="card">
        <div class="text-sm text-muted">{{ t('referralPage.code') }}</div>
        <div class="mt-1 text-3xl font-extrabold tracking-widest text-fg">{{ referral?.code }}</div>
      </div>
    </div>

    <div v-if="!loading" class="mt-6 card max-w-2xl">
      <div class="text-sm text-muted">{{ t('referralPage.yourLink') }}</div>
      <div class="mt-2 flex items-center gap-2">
        <code class="flex-1 truncate rounded-lg border border-line bg-bg px-3 py-2 text-sm text-fg">{{ referral?.link }}</code>
        <button class="btn-primary px-4 py-2 text-sm" @click="copy">{{ copied ? t('builder.copied') : t('builder.copy') }}</button>
      </div>
      <p class="mt-3 text-xs text-muted">{{ t('referralPage.how', { rate: referral?.rate || '10' }) }}</p>
    </div>
  </div>
</template>
