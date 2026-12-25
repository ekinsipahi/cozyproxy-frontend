/**
 * The signed-in person as a page may print them: null until the page has started in the browser.
 * The server does not know who is signed in (plugins/auth.client.ts asks before the page starts),
 * so printing auth.user directly gives the browser another text than the server sent.
 */
export function useShownUser() {
  const auth = useAuthStore()
  const started = ref(false)
  onMounted(() => { started.value = true })
  return computed(() => (started.value ? auth.user : null))
}
