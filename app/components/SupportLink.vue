<script setup lang="ts">
/**
 * How to reach support, as one inline link: the configured address
 * (NUXT_PUBLIC_SUPPORT_EMAIL, or NUXT_PUBLIC_ABUSE_EMAIL for kind="abuse")
 * when there is one, the ticket system in the dashboard otherwise. Used in the
 * legal pages, so they never print an address nobody reads.
 */
const props = withDefaults(defineProps<{ kind?: 'support' | 'abuse' }>(), { kind: 'support' })
const config = useRuntimeConfig()
const localePath = useLocalePath()
const email = computed(() => String((props.kind === 'abuse' ? config.public.abuseEmail : '') || config.public.supportEmail || ''))
</script>

<template>
  <a v-if="email" :href="`mailto:${email}`" class="text-brand underline">{{ email }}</a>
  <NuxtLink v-else :to="localePath('/dashboard/support')" class="text-brand underline">a support ticket in your dashboard</NuxtLink>
</template>
