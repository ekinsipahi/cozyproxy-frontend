<script setup lang="ts">
/**
 * Cloudflare Turnstile widget — the bot gate on the register + login forms.
 *
 * v-model holds the solved token. It emits the token on success and clears it on
 * expiry/error (tokens are single-use, so the parent must call reset() after a
 * failed submit to get a fresh one). Renders nothing when no site key is set, so
 * dev / unconfigured builds keep working and the backend gate is off anyway.
 */
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
defineProps<{ modelValue?: string }>()

const { data: signin } = useSignin()
const siteKey = computed(() => signin.value?.turnstileSiteKey || '')
const el = ref<HTMLElement | null>(null)
let widgetId: string | null = null

function loadScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    const w = window as any
    if (w.turnstile) return resolve()
    const existing = document.querySelector('script[data-turnstile]') as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('turnstile load failed')))
      return
    }
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.defer = true
    s.setAttribute('data-turnstile', '')
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('turnstile load failed'))
    document.head.appendChild(s)
  })
}

async function renderWidget() {
  if (!siteKey.value || !el.value) return
  try {
    await loadScript()
  } catch {
    return
  }
  const ts = (window as any).turnstile
  if (!ts || !el.value) return
  widgetId = ts.render(el.value, {
    sitekey: siteKey.value,
    // it stands on the white card of the sign-in pages, in both themes
    theme: 'light',
    // the ordinary box is 300 px wide and would stick out of the card on a small phone
    size: el.value.clientWidth < 300 ? 'compact' : 'normal',
    callback: (token: string) => emit('update:modelValue', token),
    'expired-callback': () => emit('update:modelValue', ''),
    'error-callback': () => emit('update:modelValue', ''),
  })
}

function reset() {
  const ts = (window as any).turnstile
  if (ts && widgetId !== null) {
    try { ts.reset(widgetId) } catch { /* ignore */ }
  }
  emit('update:modelValue', '')
}

onMounted(renderWidget)
// The key normally comes with the page; if it lands later, draw the widget then.
watch(siteKey, (key) => { if (key && widgetId === null) nextTick(renderWidget) })
onBeforeUnmount(() => {
  const ts = (window as any).turnstile
  if (ts && widgetId !== null) {
    try { ts.remove(widgetId) } catch { /* ignore */ }
  }
})

defineExpose({ reset })
</script>

<template>
  <div v-if="siteKey" ref="el" class="flex justify-center" />
</template>
