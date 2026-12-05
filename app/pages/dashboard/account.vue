<script setup lang="ts">
definePageMeta({ layout: 'dashboard', middleware: 'auth' })
const { t } = useI18n()
const localePath = useLocalePath()
const auth = useAuthStore()
useSeoMeta({ title: () => `${t('panel.account')} — ${t('brand')}` })
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-fg">{{ t('panel.account') }}</h1>
    <div class="mt-6 card max-w-xl space-y-4">
      <div>
        <div class="text-xs text-muted">{{ t('auth.email') }}</div>
        <div class="text-fg">{{ auth.user?.email }}</div>
      </div>
      <div v-if="auth.user?.display_name">
        <div class="text-xs text-muted">{{ t('auth.displayName') }}</div>
        <div class="text-fg">{{ auth.user?.display_name }}</div>
      </div>
      <div class="flex flex-wrap gap-3 pt-2">
        <NuxtLink :to="localePath('/forgot-password')" class="btn-ghost text-sm">{{ t('auth.resetTitle') }}</NuxtLink>
        <button class="btn-ghost text-sm" @click="auth.logout(); $router.push(localePath('/'))">{{ t('panel.logout') }}</button>
      </div>
    </div>
  </div>
</template>
