<script setup lang="ts">
/**
 * Dashboard → Invoices: a receipt for every payment that reached the wallet
 * (card or crypto), newest first. Each opens a printable receipt.
 */
definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t, locale } = useI18n()
useSeoMeta({ title: () => `${t('invoices.title')} — ${t('brand')}` })

const { data, status } = useReceipts()
const receipts = computed(() => data.value?.receipts || [])

function day(d: string) {
  return new Date(d).toLocaleDateString(locale.value, { year: 'numeric', month: 'short', day: 'numeric' })
}
function method(r: Receipt) {
  return r.method === 'card' ? t('invoices.card') : `${t('invoices.crypto')}${r.currency ? ' · ' + receiptCurrency(r.currency) : ''}`
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">🧾 {{ t('invoices.title') }}</h1>
    <p class="mt-1 text-sm text-muted">{{ t('invoices.subtitle') }}</p>

    <div class="card mt-6">
      <Spinner v-if="status === 'pending' && !data" :pad="false" />
      <p v-else-if="!receipts.length" class="text-sm text-muted">{{ t('invoices.empty') }}</p>
      <!-- Phones: one tappable row per receipt -->
      <div v-else class="divide-y divide-line sm:hidden">
        <NuxtLink v-for="r in receipts" :key="r.id" :to="`/dashboard/invoices/${r.id}`" class="flex items-center justify-between gap-3 py-3">
          <span class="min-w-0">
            <span class="block text-sm font-semibold text-fg">{{ day(r.paid_at) }}</span>
            <span class="block truncate text-xs text-muted">{{ method(r) }} · {{ r.number }}</span>
          </span>
          <span class="shrink-0 text-right">
            <span class="block text-sm font-bold tabular-nums text-fg">{{ receiptUsd(r.paid_usd) }}</span>
            <span
              class="mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold"
              :class="r.status === 'paid' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'"
            >{{ t(RECEIPT_STATUS_KEY[r.status]) }}</span>
          </span>
        </NuxtLink>
      </div>
      <div v-if="receipts.length" class="-mx-2 hidden overflow-x-auto sm:block">
        <table class="w-full min-w-[560px] text-sm">
          <thead>
            <tr class="border-b border-line text-left text-xs uppercase tracking-wide text-muted">
              <th class="px-2 py-2 font-semibold">{{ t('invoices.number') }}</th>
              <th class="px-2 py-2 font-semibold">{{ t('invoices.date') }}</th>
              <th class="px-2 py-2 font-semibold">{{ t('invoices.method') }}</th>
              <th class="px-2 py-2 text-right font-semibold">{{ t('invoices.amount') }}</th>
              <th class="px-2 py-2 font-semibold">{{ t('invoices.status') }}</th>
              <th class="px-2 py-2" />
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr v-for="r in receipts" :key="r.id">
              <td class="whitespace-nowrap px-2 py-3 font-mono text-xs text-fg">{{ r.number }}</td>
              <td class="whitespace-nowrap px-2 py-3 text-fg">{{ day(r.paid_at) }}</td>
              <td class="whitespace-nowrap px-2 py-3 text-muted">{{ method(r) }}</td>
              <td class="whitespace-nowrap px-2 py-3 text-right font-semibold tabular-nums text-fg">{{ receiptUsd(r.paid_usd) }}</td>
              <td class="whitespace-nowrap px-2 py-3">
                <span
                  class="rounded-full px-2 py-0.5 text-xs font-semibold"
                  :class="r.status === 'paid' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'"
                >{{ t(RECEIPT_STATUS_KEY[r.status]) }}</span>
              </td>
              <td class="px-2 py-3 text-right">
                <NuxtLink :to="`/dashboard/invoices/${r.id}`" class="btn-ghost rounded-lg border border-line px-3 py-1.5 text-xs">{{ t('invoices.view') }}</NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
