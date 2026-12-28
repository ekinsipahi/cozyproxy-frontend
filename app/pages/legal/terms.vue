<script setup lang="ts">
/** The agreement, for people who do not read agreements. No page names the company: whoever asks is told. */
const title = 'Terms of service in plain words | CozyProxy'
const description = 'What you agree to when you open an account at CozyProxy: who can have one, how prepaid credit works, what we promise and what we do not, and how either side ends it.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
</script>

<template>
  <LawSheet trail="Terms" title="Terms of service, in plain words" changed="26 December 2026">
    <template #short>You pay in advance and use it up by the gigabyte. Stay within the law and keep your login to yourself. We work to keep the service running, but we do not promise perfection. Either of us can stop.</template>

    <h2>Who agrees with whom</h2>
    <p>You, and the company that operates CozyProxy (“we”). We send you its name, registration and address when you ask for them: <SupportLink />. The agreement covers this website, your account and every proxy you use through it. Together we call that the service.</p>
    <p>Three more pages belong to the agreement: <NuxtLink to="/legal/privacy" class="pp-link">privacy</NuxtLink>, <NuxtLink to="/legal/refunds" class="pp-link">refunds</NuxtLink> and <NuxtLink to="/legal/acceptable-use" class="pp-link">acceptable use</NuxtLink>. If you open an account or use the service, you have read all four and accept them. If you do not accept them, please do not use it.</p>

    <h2>What you get</h2>
    <p>Access to home, phone and server addresses, which the trade calls residential, mobile and datacenter proxies. You pay in advance and by use, and you use them for lawful purposes only.</p>

    <h2>Who can have an account</h2>
    <p>You are at least 18 years old and allowed to sign contracts where you live. What you do with the service is allowed by the laws, the regulations and the sanctions that apply to you and to us.</p>

    <h2>Your login is your responsibility</h2>
    <p>Whatever is done through your account, or with the username and password of your lines, counts as done by you, even if you did not allow it. So keep both to yourself, and tell us at once if somebody else has them.</p>

    <h2>Credit and prices</h2>
    <p>You add credit to your balance first. Every gigabyte is then taken from it at the price shown at the time you use it. Every top-up has a smallest amount, and you see it before you pay. Credit does not expire.</p>
    <p>The payments themselves run through other companies, among them Stripe and NOWPayments, and their own terms apply to them. Prices are in US dollars. Taxes, duties and similar charges of your country are not included, and paying them is up to you.</p>

    <h2>What is not allowed</h2>
    <p>The page about <NuxtLink to="/legal/acceptable-use" class="pp-link">acceptable use</NuxtLink> lists it. When we have grounds to think that an account goes against those rules or the law, we can block it or close it. That is our decision, and we do not have to announce it. Gigabytes used until then are not paid back.</p>

    <h2>Money back</h2>
    <p>Only the page about <NuxtLink to="/legal/refunds" class="pp-link">refunds</NuxtLink> decides that. What you have used cannot be returned. What you have not used can be, within the limits given there.</p>

    <h2>What we do not promise</h2>
    <p>The service comes in the state it is in, and only while it is available. As far as the law lets us, we give no warranty of any kind: not a stated one, not an implied one, and not one from a statute. We work on keeping it up. That it always runs, that it is always on time, or that it is secure and free of faults is not something we promise. For slowdowns and outages that come from other companies or networks we do not answer.</p>

    <h2>How far we are liable</h2>
    <p>As far as the law lets us, there is an upper limit to everything you could claim from us over the service, on whatever legal ground and also when we were negligent. It is the total of what you paid us in the last three months before the event that the claim is about. We never pay for lost profit, revenue, data or reputation, nor for damage that is only indirect, special, incidental or consequential, nor for punitive damages.</p>

    <h2>Stopping</h2>
    <p>You may leave at any moment. On our side, access can be limited, paused or ended, in part or as a whole, after a breach of these terms or of the rules on acceptable use, when the safety of the service needs it, or when a law or an authority tells us to.</p>

    <h2>When these terms change</h2>
    <p>The new version appears on this page, and where the change matters we tell you about it. If you go on using the service after a change has come into force, you accept it.</p>

    <h2>Nothing else was agreed</h2>
    <p>Between you and us there is no other agreement about the service than this page and the three it names. They replace whatever was said before. Questions about it reach us through <SupportLink />.</p>
  </LawSheet>
</template>
