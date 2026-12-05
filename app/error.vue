<script setup lang="ts">
/** The error screen (404 and the rest), printed like a failed command. */
const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const code = computed(() => props.error?.statusCode || 500)
const missing = computed(() => code.value === 404)

useSeoMeta({ title: () => (missing.value ? 'Page not found | ProxyPal' : 'Something went wrong | ProxyPal'), robots: 'noindex' })
const home = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="console flex min-h-screen flex-col items-center justify-center px-5 py-16">
    <div class="flex w-full max-w-xl flex-col gap-6">
      <div class="flex items-center gap-3">
        <LogoMark :size="38" />
        <span class="font-mono text-[22px] font-bold leading-none tracking-tight">proxy<span class="text-pal-coral">pal</span></span>
      </div>
      <div class="box overflow-hidden">
        <div class="box-head"><span>{{ missing ? 'route not found' : 'request failed' }}</span><span>exit {{ missing ? 44 : 50 }}</span></div>
        <pre class="cmd"><span class="k">$</span> open {{ missing ? 'this-page' : 'this-request' }}
<span class="k">error:</span> HTTP {{ code }}
<span class="c">{{ missing ? '# nothing is published at this address' : '# the fault is on our side, not in your request' }}</span></pre>
      </div>
      <p class="lead">
        {{ missing ? 'This address has no page. The link may be old, or mistyped.' : 'Please try again shortly. If it keeps failing, open a ticket from your dashboard and we will look into it.' }}
      </p>
      <button type="button" class="btn-pal self-start" @click="home">cd ~ (back to the start)</button>
    </div>
  </div>
</template>
