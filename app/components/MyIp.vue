<script setup lang="ts">
/**
 * "Your IP right now": asks /api/whoami which address this browser came from
 * and prints it with its country. Opened through a proxy, it shows the
 * proxy's address, which is how a visitor checks that the proxy works. The
 * box keeps its height while it waits, so nothing below it moves.
 */
const props = defineProps<{ title: string; country: string; note: string; wait: string; fail: string; lang: string }>()
const state = ref<'wait' | 'ok' | 'fail'>('wait')
const ip = ref('')
const place = ref('')

onMounted(async () => {
  try {
    const r = await $fetch<{ ip: string; country: string }>('/api/whoami')
    if (!r.ip) throw new Error('no address')
    ip.value = r.ip
    if (r.country) {
      try { place.value = new Intl.DisplayNames([props.lang], { type: 'region' }).of(r.country) || r.country }
      catch { place.value = r.country }
    }
    state.value = 'ok'
  }
  catch { state.value = 'fail' }
})
</script>

<template>
  <div class="card-pal w-full max-w-xl p-5" aria-live="polite">
    <p class="text-sm text-pal-muted">{{ props.title }}</p>
    <p class="mt-2 min-h-[2.6rem] break-all font-mono text-[clamp(1.35rem,4.2vw,2.1rem)] font-semibold leading-tight text-pal-coral" dir="ltr">
      {{ state === 'ok' ? ip : state === 'wait' ? props.wait : '·' }}
    </p>
    <p class="mt-1 min-h-[1.6rem] text-pal-soft">
      <template v-if="state === 'ok' && place">{{ props.country }}: <strong class="text-pal-fg">{{ place }}</strong></template>
      <template v-else-if="state === 'fail'">{{ props.fail }}</template>
    </p>
    <p class="mt-3 text-sm text-pal-muted">{{ props.note }}</p>
  </div>
</template>
