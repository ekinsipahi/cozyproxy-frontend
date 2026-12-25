<script setup lang="ts">
/**
 * One payment receipt, laid out to print: the operator (seller), the customer,
 * the number and date, what was paid and how, the first-deposit bonus and any
 * refund. "Print / Save as PDF" uses the browser's print dialog; the print
 * stylesheet below hides the dashboard around the receipt.
 */
definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t, locale } = useI18n()
const route = useRoute()
const { data, status } = useReceipts()
const { data: operator } = useOperator()

const receipt = computed(() => (data.value?.receipts || []).find(r => r.id === String(route.params.id)))
const customer = computed(() => data.value?.customer)

useSeoMeta({ title: () => `${receipt.value?.number || t('invoices.receipt')} — ${t('brand')}` })

function day(d: string) {
  return new Date(d).toLocaleDateString(locale.value, { year: 'numeric', month: 'long', day: 'numeric' })
}
const method = computed(() => {
  const r = receipt.value
  if (!r) return ''
  return r.method === 'card' ? t('invoices.card') : `${t('invoices.crypto')}${r.currency ? ' · ' + receiptCurrency(r.currency) : ''}`
})
function printIt() {
  window.print()
}
</script>

<template>
  <div>
    <div class="receipt-actions flex flex-wrap items-center justify-between gap-3">
      <NuxtLink to="/dashboard/invoices" class="text-sm text-muted hover:text-fg">← {{ t('invoices.back') }}</NuxtLink>
      <button v-if="receipt && operator" type="button" class="btn-primary" @click="printIt">🖨 {{ t('invoices.print') }}</button>
    </div>

    <Spinner v-if="status === 'pending' && !data" class="mt-6" :pad="false" />
    <p v-else-if="!receipt" class="card mt-6 text-sm text-muted">{{ t('invoices.notFound') }}</p>

    <article v-else class="receipt card mt-6 max-w-3xl">
      <header class="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <div class="text-xl font-extrabold text-fg">{{ t('brand') }}</div>
          <div class="mt-1 text-sm text-muted">{{ t('invoices.receipt') }}</div>
        </div>
        <div class="sm:text-right">
          <div class="font-mono text-sm font-semibold text-fg">{{ receipt.number }}</div>
          <div class="mt-1 text-sm text-muted">{{ t('invoices.paidOn') }} {{ day(receipt.paid_at) }}</div>
          <span
            class="mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold"
            :class="receipt.status === 'paid' ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'"
          >{{ t(RECEIPT_STATUS_KEY[receipt.status]) }}</span>
        </div>
      </header>

      <div class="grid gap-6 border-b border-line py-5 sm:grid-cols-2">
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-muted">{{ t('invoices.seller') }}</div>
          <div class="mt-1 text-sm text-fg">{{ operator?.name }}</div>
          <div class="text-sm text-muted">{{ operator?.registry }}</div>
          <div class="text-sm text-muted">{{ operator?.address }}</div>
        </div>
        <div>
          <div class="text-xs font-semibold uppercase tracking-wide text-muted">{{ t('invoices.buyer') }}</div>
          <div v-if="customer?.name" class="mt-1 text-sm text-fg">{{ customer.name }}</div>
          <div class="text-sm" :class="customer?.name ? 'text-muted' : 'mt-1 text-fg'">{{ customer?.email }}</div>
        </div>
      </div>

      <table class="w-full text-sm">
        <tbody class="divide-y divide-line">
          <tr>
            <td class="py-3 pr-4 text-fg">{{ t('invoices.item') }}</td>
            <td class="py-3 text-right tabular-nums text-fg">{{ receiptUsd(receipt.invoice_usd) }}</td>
          </tr>
          <tr>
            <td class="py-3 pr-4 font-bold text-fg">{{ t('invoices.total') }}</td>
            <td class="py-3 text-right text-lg font-extrabold tabular-nums text-fg">{{ receiptUsd(receipt.paid_usd) }} USD</td>
          </tr>
          <tr>
            <td class="py-3 pr-4 text-muted">{{ t('invoices.method') }}</td>
            <td class="py-3 text-right text-muted">{{ method }}</td>
          </tr>
          <tr v-if="Number(receipt.bonus_usd) > 0">
            <td class="py-3 pr-4 text-muted">{{ t('invoices.bonus') }}</td>
            <td class="py-3 text-right tabular-nums text-muted">+{{ receiptUsd(receipt.bonus_usd) }}</td>
          </tr>
          <tr v-if="Number(receipt.refunded_usd) > 0">
            <td class="py-3 pr-4 text-muted">{{ t('invoices.refunded') }}</td>
            <td class="py-3 text-right tabular-nums text-muted">−{{ receiptUsd(receipt.refunded_usd) }}</td>
          </tr>
        </tbody>
      </table>

      <p class="mt-5 border-t border-line pt-4 text-xs text-muted">{{ t('invoices.note', { brand: t('brand') }) }}</p>
    </article>
  </div>
</template>

<style>
/* Print only the receipt: the dashboard around it (sidebar, header, chat) is hidden. */
@media print {
  body * { visibility: hidden !important; }
  .receipt, .receipt * { visibility: visible !important; }
  .receipt { position: absolute; inset: 0 auto auto 0; width: 100%; max-width: none; box-shadow: none; border: 0; background: #fff; color: #111; }
  .receipt .text-muted { color: #555 !important; }
  .receipt .text-fg { color: #111 !important; }
  .receipt-actions { display: none !important; }
}
</style>
