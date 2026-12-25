<script setup lang="ts">
/**
 * The layout of the public pages, always in the site's own dark-and-paper look, whatever theme
 * the dashboard is set to (assets/css/post.css, loaded here and in error.vue only).
 *
 * The pages are English. Somebody who chose another language in the dashboard gets
 * <html lang="fa" dir="rtl"> from i18n, so the content says lang="en" dir="ltr" itself, as
 * header and footer do. Native-language pages set their own inside it. The sign-in pages are
 * translated and follow the language of the dashboard.
 */
const route = useRoute()
const TRANSLATED = /^\/(login|register|forgot-password|reset-password)(\/|$)/
const english = computed(() => !TRANSLATED.test(route.path))
</script>

<template>
  <div class="pp">
    <SiteHeader />
    <main :lang="english ? 'en' : undefined" :dir="english ? 'ltr' : undefined"><slot /></main>
    <SiteFooter />
  </div>
</template>

<style src="~/assets/css/post.css"></style>
