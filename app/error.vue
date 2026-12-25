<script setup lang="ts">
/** The error page: a letter that came back, with the address it was meant for. */
import { SITE } from '~/data/site'

const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const code = computed(() => props.error?.statusCode || 500)
const missing = computed(() => code.value === 404)
const wanted = useRoute().path.slice(0, 60)

useSeoMeta({ title: () => (missing.value ? `Page not found | ${SITE.name}` : `Something went wrong | ${SITE.name}`), robots: 'noindex' })
const home = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="pp" lang="en" dir="ltr">
    <header class="pp-top">
      <div class="pp-in pp-bar"><button type="button" class="pp-logo" :aria-label="`${SITE.name}, to the home page`" @click="home"><LogoMark :size="40" />{{ SITE.name }}</button></div>
    </header>
    <main class="pp-hero grid items-center">
      <div class="pp-in">
        <div class="pp-say">
          <h1 class="pp-h1">{{ missing ? 'This letter came back.' : 'Something broke on our side.' }}</h1>
          <p class="pp-lead">{{ missing ? 'There is no page at this address. The link may be old, or a character got lost on the way.' : 'Please try again in a moment. If it goes on, write a ticket in your dashboard and we will look into it.' }}</p>
          <button type="button" class="pp-btn justify-self-start" @click="home">Back to the first page</button>
        </div>
        <div class="pp-env" aria-hidden="true">
          <div class="pp-from"><span class="pp-k">To</span><b class="break-all">{{ wanted }}</b><span>{{ missing ? 'unknown here' : 'not delivered' }}</span></div>
          <div class="pp-stamp"><svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#D57455" /><path d="M18 11l9 9-9 9M31 20h4" stroke="#0D1117" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none" /><circle cx="43" cy="20" r="5.4" fill="#0D1117" /></svg><b>{{ code }}</b><small>return to sender</small></div>
          <div class="pp-to"><span class="pp-k">From</span><b>you</b></div>
        </div>
      </div>
    </main>
  </div>
</template>

<style src="~/assets/css/post.css"></style>
