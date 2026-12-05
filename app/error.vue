<script setup lang="ts">
/** The error screen (404 and the rest), in plain words. */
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
        <span class="text-[22px] font-bold leading-none tracking-tight">Proxy<span class="text-pal-coral">Pal</span></span>
      </div>
      <h1 class="h-hero">{{ missing ? 'We could not find that page.' : 'Something went wrong on our side.' }}</h1>
      <p class="text-sm text-pal-muted">Error {{ code }}</p>
      <p class="lead">
        {{ missing ? 'This address has no page. The link may be old, or mistyped.' : 'Please try again shortly. If it keeps failing, open a ticket from your dashboard and we will look into it.' }}
      </p>
      <button type="button" class="btn-pal self-start" @click="home">Back to the home page</button>
    </div>
  </div>
</template>
