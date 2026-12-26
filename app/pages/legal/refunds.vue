<script setup lang="ts">
/** When unused credit goes back, and when not. */
const title = 'Refunds: when you get your money back | ProxyPal'
const description = 'Credit you have not used can go back within 14 days of the top-up. What happens after a fault on our side, when we say no, and how to ask.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
</script>

<template>
  <LawSheet trail="Refunds" title="When you get your money back" changed="25 December 2026">
    <template #short>Unused credit can go back to you if you ask no later than 14 days after the top-up. What you have used is spent. If something broke on our side, tell us, also within 14 days.</template>

    <p>This page is part of the <NuxtLink to="/legal/terms" class="pp-link">terms of service</NuxtLink>. The company behind ProxyPal is named in your dashboard.</p>

    <h2>How the credit works</h2>
    <p>You pay first, and the money becomes credit on your balance. Every gigabyte (GB) that travels through your proxies takes something off it. Credit does not expire, so there is no hurry to use it up.</p>

    <h2>Credit you have not used</h2>
    <p>You have <strong>14 days</strong> after a top-up to ask for whatever is <strong>not used</strong> of it. If we approve it, the money goes back the way it came, to the same payment method. Fees of the payment company that we do not get back ourselves can be taken off.</p>

    <h2>Gigabytes you have used</h2>
    <p>They have been delivered, so they <strong>cannot be returned</strong>. Your dashboard shows how many there were.</p>

    <h2>A fault on our side</h2>
    <p>Something you had paid for did not work because of a technical fault on our side? Tell us within 14 days. We check it honestly, and if the fault turns out to be ours, you get the amount concerned as credit or as a refund, whichever fits.</p>

    <h2>When a refund can be refused</h2>
    <p>We can say no, or wait until we have looked into it, if the payment was not genuine, if somebody misuses a chargeback, or if the rules on <NuxtLink to="/legal/acceptable-use" class="pp-link">acceptable use</NuxtLink> were broken.</p>

    <h2>Where to send your request</h2>
    <p>Write to us from the account it is about, through <SupportLink />, and name the top-up. We aim to answer within 3 business days.</p>

    <p>If the law of your country gives you consumer rights that no contract can take away, this page does not touch them.</p>
  </LawSheet>
</template>
