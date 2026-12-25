<script setup lang="ts">
/** What an account is closed for, and where to report something. */
const title = 'Acceptable use: what a proxy is not for | ProxyPal'
const description = 'The short list of things nobody may do through ProxyPal, what happens to an account that does them, and how to report something that came from one of our addresses.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
</script>

<template>
  <LawSheet trail="Acceptable use" title="What our proxies are not for" changed="25 December 2026">
    <template #short>Use them for whatever the law allows and nobody is harmed by. What stands in the list below gets an account closed.</template>

    <p>These rules are part of the <NuxtLink to="/legal/terms" class="pp-link">terms of service</NuxtLink>. Everybody here shares the same pool of addresses, so one person’s misuse is everybody’s problem.</p>

    <h2>Never, and not even as an attempt</h2>
    <ul>
      <li>Anything that is against the law where you are, where the system you reach is, or in a country whose law applies to it.</li>
      <li>Scams and other tricks to get at people’s money or data, phishing, and spreading harmful software.</li>
      <li>Entering or disturbing a network, a system or an account without permission.</li>
      <li>Sexual abuse material involving children. Not looking at it, not storing it, not sending it, not asking for it. We tolerate none of it, and it is reported to the authorities.</li>
      <li>Attacks that bring a website down, and floods of requests that a website cannot carry.</li>
      <li>Spam, and any other mass message that nobody asked for.</li>
    </ul>
    <p>Helping somebody else to do any of this counts the same.</p>

    <h2>What happens then</h2>
    <p>We can look into it, block the account or close it. Gigabytes already used are not paid back. When an authority sends us a lawful request, we cooperate as the law requires.</p>

    <h2>If something came to you from one of our addresses</h2>
    <p>Please tell us, through <SupportLink kind="abuse" />. Give us the IP address, the day and the hour in UTC, and a few words on what happened. A line from your log helps a lot.</p>
  </LawSheet>
</template>
