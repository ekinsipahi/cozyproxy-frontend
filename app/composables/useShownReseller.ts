/**
 * The reseller's account as a page may print it: null until the page has started in the browser, like the
 * signed-in person in useShownUser.ts. The gate (middleware/reseller.ts) has the answer before the page
 * starts and the server never has it, but both have to draw the same thing first.
 */
export function useShownReseller() {
  const { summary } = useResellerStatus()
  const started = ref(false)
  onMounted(() => { started.value = true })
  return computed(() => (started.value ? summary.value : null))
}
