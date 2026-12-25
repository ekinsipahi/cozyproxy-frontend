export interface Operator { name: string; registry: string; address: string }

/**
 * The company behind the service, for signed-in customers and their receipts.
 * The browser asks our own server for it (server/api/operator.get.ts); it is
 * never written into a script that a public page loads.
 */
export function useOperator() {
  return useFetch<Operator>('/api/operator', { key: 'operator', server: false, lazy: true, dedupe: 'defer' })
}
