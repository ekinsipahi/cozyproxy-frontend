<script setup lang="ts">
/**
 * How to reach a person. Tickets in the dashboard are the way; an email address is printed only
 * when one is configured (NUXT_PUBLIC_SUPPORT_EMAIL), so the page never names a mailbox that
 * nobody reads.
 */
const config = useRuntimeConfig()
const email = String(config.public.supportEmail || '')

const title = 'Contact CozyProxy: how to reach a person'
const description = 'Where to write when something does not work, what to put into the message so that the first answer already helps, and what never to send.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

const write = [
  { h3: 'A page does not open', text: 'Which device and browser, which country you picked, the exact words of the error, and the time with your time zone. A screenshot tells us the most.' },
  { h3: 'A payment is missing', text: 'Paid with crypto? Send the transaction ID and say which coin and which network it was. Paid by card? The amount and the time are enough. We never need the number of your card.' },
  { h3: 'You want money back', text: 'Which top-up it was and what went wrong. The rules are on the page about refunds.' },
  { h3: 'You do not know which one to buy', text: 'Write what you want to do and in which country, in your own words. No technical terms needed.' },
]
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Contact" />
          <h1 class="pp-h1">How to reach a person at CozyProxy</h1>
          <p class="pp-lead">There is no phone queue and no form that ends nowhere. You write from your dashboard, somebody from our team reads it, and every answer lands in the same place.</p>
          <div class="flex flex-wrap gap-3">
            <NuxtLink to="/dashboard/support" class="pp-btn">Write a ticket</NuxtLink>
            <a v-if="email" :href="`mailto:${email}`" class="pp-btn2">{{ email }}</a>
          </div>
        </div>
        <div class="pp-card pp-paper !max-w-none">
          <h2 class="pp-h3">No account yet?</h2>
          <p class="pp-soft mt-3">Open one with an email and a password. It costs nothing and does not oblige you to buy, and it gives your question a place where the answer can find you.</p>
          <NuxtLink to="/register" class="pp-btn mt-5">Open an account</NuxtLink>
          <p class="pp-soft mt-5">Cannot log in any more? <NuxtLink to="/forgot-password" class="pp-link">Get a new password</NuxtLink> first.</p>
        </div>
      </div>
    </section>

    <section class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What to write, so that the first answer already helps</h2>
          <p class="pp-lead">When a ticket needs a second round, it is usually for one missing detail. These are the details.</p>
        </div>
        <ul class="pp-uses"><li v-for="w in write" :key="w.h3"><h3 class="pp-h3">{{ w.h3 }}</h3><p class="pp-soft">{{ w.text }}</p></li></ul>
        <p class="pp-lead mt-10">Two answers are already written down: <NuxtLink to="/proxy-settings#trouble" class="pp-link">what to do when a page does not open</NuxtLink>, and <NuxtLink to="/legal/refunds" class="pp-link">when you get your money back</NuxtLink>.</p>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in pp-pair !mt-0">
        <div>
          <h2 class="pp-h2">What never to send</h2>
          <p class="pp-lead mt-3">Your password, a full card number, the secret words of a crypto wallet, a copy of your ID. Nobody at CozyProxy asks for them. If somebody does and uses our name, it is not us.</p>
        </div>
        <div>
          <h2 class="pp-h2">Something bad came from one of our addresses?</h2>
          <p class="pp-lead mt-3">Tell us: <SupportLink kind="abuse" />. Send the IP address, the day and the hour in UTC, what happened, and a line from a log if you have one. <NuxtLink to="/legal/acceptable-use" class="pp-link">What is not allowed here</NuxtLink></p>
        </div>
      </div>
    </section>
  </div>
</template>
