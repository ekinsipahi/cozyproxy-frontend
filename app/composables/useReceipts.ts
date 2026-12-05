import { API } from '~/config/api'

export interface Receipt {
  id: string
  number: string
  created_at: string
  paid_at: string
  method: 'card' | 'crypto'
  currency: string
  invoice_usd: string
  paid_usd: string
  bonus_usd: string
  refunded_usd: string
  status: 'paid' | 'partial' | 'refunded' | 'partly_refunded'
}
export interface ReceiptList { customer: { email: string; name: string }; receipts: Receipt[] }

/** The signed-in customer's payment receipts (GET /payments/receipts/), shared by the list and the receipt page. */
export function useReceipts() {
  const api = useApi()
  return useCachedData<ReceiptList>('receipts', () =>
    api.get<ReceiptList>(API.payments.receipts).catch(() => ({ customer: { email: '', name: '' }, receipts: [] })),
  )
}

export const RECEIPT_STATUS_KEY: Record<Receipt['status'], string> = {
  paid: 'invoices.statusPaid',
  partial: 'invoices.statusPartial',
  refunded: 'invoices.statusRefunded',
  partly_refunded: 'invoices.statusPartlyRefunded',
}

export function receiptUsd(v: string | number) {
  return `$${Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/** NowPayments coin codes as people write them: usdttrc20 → USDT (TRC20). */
export function receiptCurrency(code: string) {
  const c = (code || '').toUpperCase()
  const m = c.match(/^(USDT|USDC)(TRC20|ERC20|BSC|SOL|MATIC|ARB|OP)$/)
  return m ? `${m[1]} (${m[2]})` : c
}
