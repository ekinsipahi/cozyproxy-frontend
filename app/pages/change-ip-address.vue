<script setup lang="ts">
/**
 * Every way to change or hide an IP address, the ones that cost nothing first, with what each
 * really does. Filling in a proxy step by step belongs to /proxy-settings, "what is my IP" and
 * "what is a proxy" to the home page.
 *
 * Checked on 25 December 2026: iCloud Private Relay (support.apple.com/en-us/102602: part of
 * iCloud+, Safari only, keeps the general location or the country and time zone); VPN by Google
 * (support.google.com/pixelphone/answer/2819573: Pixel 7 and later, the location cannot be
 * chosen); Configure IP on iPhone (support.apple.com/guide/iphone/iphw5gjwl8k2); a browser asks
 * before it gives a website the device's location (support.google.com/chrome/answer/142065).
 */
import { LETTER_COUNTRIES } from '~/data/letter'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

await useIntlAlternates('change-ip')
const { floor } = usePricing()
const japan = LETTER_COUNTRIES.find(c => c.code === 'JP')!

const title = 'How to change IP address: iPhone, Android, PC, router | CozyProxy'
const description = 'How to change your IP address: mobile data, router, provider, VPN or proxy compared, what works without paying, and how to appear in another country.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

const ways = computed(() => [
  { way: 'Switch between Wi-Fi and mobile data', fresh: 'Yes, at once', abroad: 'No', price: 'Nothing', note: 'Your phone has two networks, so it has two addresses.' },
  { way: 'Airplane mode on and off', fresh: 'Often, on mobile data', abroad: 'No', price: 'Nothing', note: 'The network hands you an address when you come back, though not always a new one.' },
  { way: 'Restart the router', fresh: 'Sometimes', abroad: 'No', price: 'Nothing', note: 'Depends on your provider. Some leave you the same address for weeks.' },
  { way: 'Use another network', fresh: 'Yes', abroad: 'No', price: 'Nothing', note: 'In a library or at a friend’s you have the address of that place.' },
  { way: 'Ask your provider', fresh: 'If they agree', abroad: 'No', price: 'Depends on them', note: 'The way to go when your address never changes by itself.' },
  { way: 'iCloud Private Relay', fresh: 'Yes, in Safari', abroad: 'No, on purpose', price: 'Comes with iCloud+', note: 'Hides your address and keeps your region, or at least your country.' },
  { way: 'Tor Browser', fresh: 'Yes', abroad: 'Yes, it changes by itself', price: 'Nothing', note: 'Made for anonymity. It is slower, and some websites turn it away.' },
  { way: 'VPN', fresh: 'Yes', abroad: 'Yes', price: 'Usually a monthly price', note: 'One app moves the whole device to one place.' },
  { way: 'Proxy', fresh: 'Yes', abroad: 'Yes, you pick the country', price: `Ours by the gigabyte, from ${usd(floor('datacenter'))}`, note: 'Covers the browser or the Wi-Fi network you set it in.' },
])

const hints = [
  { h3: 'The location permission', text: 'Your browser asks before it tells a website where your device is. Say no, and take back the permissions you once gave.' },
  { h3: 'Your account', text: 'A shop or a video service often goes by the country you signed up in or pay from, whatever the address says.' },
  { h3: 'Language and clock', text: 'Your browser tells every page its language and its time zone. Both stay as they are when only the address changes.' },
  { h3: 'Cookies', text: 'A page may remember the country of your last visit. A private window starts without that memory.' },
]

const faq: Question[] = [
  { q: 'Is it legal to change my IP address?', a: 'In most countries, yes. Your provider does it to you now and then without asking. What you do afterwards still has to be legal, and a website can have rules of its own.' },
  { q: 'Does my IP address change by itself?', a: 'Often. Many providers lend an address for a while and hand out another one later, and mobile networks do so more often than home lines.' },
  { q: 'Does a private window change my IP address?', a: 'No. A private window forgets cookies and history. The address stays exactly the same, and so it does when you delete your cookies.' },
  { q: 'Do I get my old address back?', a: 'With a proxy or a VPN, yes: the moment you turn it off. After a router restart, usually not: the old address is back with your provider.' },
  { q: 'Can a website tell that I changed it?', a: 'It can guess. Lists say which addresses belong to data centers, and an address from Tokyo with a clock from Berlin looks odd. What a website makes of that is its own decision, so we promise nothing about it.' },
  { q: 'Which way is the best one?', a: 'The smallest one that does the job. Any new address: mobile data. Hiding yours in Safari: Private Relay. Another country for the whole device: a VPN. Another country in one browser, paid by use: a proxy.' },
]
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Change your IP address" />
          <h1 class="pp-h1">How to change my IP address, and what each way really does</h1>
          <p class="pp-lead">How do I change IP address without paying for anything? And how can you change IP address to another country? Those are two different questions, so this page answers them one after the other.</p>
          <nav class="pp-jump" aria-label="On this page">
            <a href="#ways">All ways compared</a><a href="#provider">New address, same country</a><a href="#phone">On the phone</a><a href="#country">Another country</a><a href="#hide">Hiding it</a>
          </nav>
        </div>
        <AddressCard title="Your address before you change anything:">Here is how: change IP address, come back, and the old and the new one stand here together.</AddressCard>
      </div>
    </section>

    <section id="which" class="pp-band pp-light">
      <div class="pp-in">
        <h2 class="pp-h2">First: which of your two addresses do you mean?</h2>
        <div class="pp-pair !mt-8">
          <div>
            <h3 class="pp-h3">The public one</h3>
            <p class="pp-soft">The number on the grey letter above. Your provider lends it to your router or your phone, and every website reads it. This page is about changing this one.</p>
          </div>
          <div>
            <h3 class="pp-h3">The private one</h3>
            <p class="pp-soft">The number in the Wi-Fi details of your device, often starting with 192.168 or 10. Your router hands it out inside your home. You can change it there as often as you like, and no website will notice.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="ways" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Every way to change IP address, compared</h2>
          <p class="pp-lead">The first four cost nothing and keep you in your own country. The last three can put you in another one.</p>
        </div>
        <table class="pp-table">
          <thead><tr><th scope="col">What you do</th><th scope="col">New address?</th><th scope="col">Another country?</th><th scope="col">Price</th><th scope="col">Good to know</th></tr></thead>
          <tbody>
            <tr v-for="w in ways" :key="w.way"><th scope="row">{{ w.way }}</th><td data-l="New address">{{ w.fresh }}</td><td data-l="Abroad">{{ w.abroad }}</td><td data-l="Price">{{ w.price }}</td><td data-l="Good to know">{{ w.note }}</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="provider" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to get a new IP address from your own provider</h2>
          <p class="pp-lead">When the country does not matter, this is all you need to get a new IP address at home, and it costs nothing.</p>
        </div>
        <div class="pp-pair !mt-8">
          <div class="pp-how">
            <h3 class="pp-h3">With the router</h3>
            <ol>
              <li><span>Look at the grey letter above and remember the last numbers.</span></li>
              <li><span>Unplug the router and leave it off for a few minutes. Some providers need longer, so a night is worth a try.</span></li>
              <li><span>Plug it in, wait until you are online, and come back to this page.</span></li>
              <li><span>Still the same number? Then your provider keeps it reserved for you, and only the provider can change that. Ask them.</span></li>
            </ol>
          </div>
          <div class="!gap-7">
            <div>
              <h3 class="pp-h3">How to get a different IP address for five minutes</h3>
              <p class="pp-soft mt-2">Turn the Wi-Fi of your phone off and use mobile data. That is another network with another address. Do what you came for, then turn the Wi-Fi on again.</p>
            </div>
            <div>
              <h3 class="pp-h3">When neither of them helps</h3>
              <p class="pp-soft mt-2">Every address you get this way comes from the same provider and points to the same area. For anything further away, something in that place has to stand in for you.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="phone" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to change IP address on my phone</h2>
          <p class="pp-lead">A phone is the easiest device of all, because it already lives in two networks.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">How do you change IP address on iPhone?</h3>
            <p class="pp-soft">In three ways. Turn the Wi-Fi off, and mobile data gives you another address. Turn airplane mode on, wait a few seconds and turn it off, and you often come back with a new one. Or put a proxy into the settings of your Wi-Fi network and pick the country yourself.</p>
            <p class="pp-soft">The entry Configure IP in the same menu is about the private address. It does not change IP address on iPhone the way a website sees it.</p>
          </div>
          <div>
            <h3 class="pp-h3">Change IP address on Android</h3>
            <p class="pp-soft">To the question “how to change IP address”, Android has the quickest answer: airplane mode on, airplane mode off. That switch is the IP changer Android brings along. On Wi-Fi it does nothing, because there the address belongs to the router.</p>
            <p class="pp-soft">For another country, the Wi-Fi network has a field for a proxy. It works for the browser. <NuxtLink to="/proxy-settings#android" class="pp-link">Where to find it</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <section id="app" class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">IP changer: an app, or a page your device already has?</h2>
          <p class="pp-lead">Search for a change IP address app and you will mostly find VPN apps. They work, they usually cost something every month, and all your traffic goes through whoever made them, so read who that is. A proxy needs no app: its page is already in your phone and your computer.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Is there a Mac IP changer?</h3>
            <p class="pp-soft">Not one that comes with the Mac. The TCP/IP page in its network settings changes the private address only. For the public one a Mac needs what every device needs: another network, a VPN or a proxy.</p>
          </div>
          <div>
            <h3 class="pp-h3">And an auto IP changer?</h3>
            <p class="pp-soft">With a proxy that is a choice, not a program. <NuxtLink to="/rotating-proxy" class="pp-link">A rotating proxy</NuxtLink> takes another address for every new connection. A sticky one holds on to one address for a while, for example until you have paid.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="country" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to change IP address location to another country</h2>
          <p class="pp-lead">Here your provider cannot help, because it only has addresses from where you live. How to change IP address to another country is always the same trick: something over there opens the page for you. With a proxy server in another country it goes like this.</p>
        </div>
        <div class="pp-pair !mt-8">
          <div class="pp-how">
            <ol>
              <li><span>Open an account and add credit. ${{ FACTS.minCrypto }} covers at least one gigabyte of any kind of address. <NuxtLink to="/buy-proxy#kinds" class="pp-link">Which kind should I buy?</NuxtLink></span></li>
              <li><span>Pick the country. Whether you want to change IP address to US, German or Japanese numbers makes no difference to the steps.</span></li>
              <li><span>Copy the four details into your device. <NuxtLink to="/proxy-settings" class="pp-link">The guide to proxy settings</NuxtLink> shows the page for each one.</span></li>
              <li><span>Come back here. The grey letter shows the new country, and below it the old address.</span></li>
            </ol>
            <p class="pp-tip">To go home again, turn the proxy off. Your own address was never gone, it was only not on the envelope.</p>
          </div>
          <figure class="pp-fig">
            <LetterArt name="shop" label="A shop inside a browser window, with the Japanese flag on top" :flag="japan.flag" />
            <figcaption class="pp-soft">What the shop in this picture reads with an address from Osaka: a visitor from Japan. It answers in its own way, with the prices and the language it has for Japan, or not at all if it wants to see an account first.</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section id="hide" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How can I hide my IP address?</h2>
          <p class="pp-lead">Not by having none: a website needs an address to send its answer to. What you can do is show it another one. A button called “hide IP address” or “mask IP address” does nothing else.</p>
        </div>
        <ul class="pp-uses">
          <li><h3 class="pp-h3">How do I hide my IP address in one browser only?</h3><p class="pp-soft">Set the proxy in Firefox. That window shows the other address, and everything else on your computer keeps yours.</p></li>
          <li><h3 class="pp-h3">How to hide my IP address on my phone</h3><p class="pp-soft">On an iPhone with iCloud+, Private Relay does it in Safari and keeps your country. A Pixel 7 or newer comes with a VPN by Google where Google offers it, without a choice of country. If the country should change as well, put a proxy into the Wi-Fi settings.</p></li>
          <li><h3 class="pp-h3">How to hide IP address and location at the same time</h3><p class="pp-soft">Pick an address in another place, and say no when a page asks for your location. Further down is the list of what else gives a place away.</p></li>
          <li><h3 class="pp-h3">Who still knows the real one?</h3><p class="pp-soft">Whoever stands in between: the VPN, Apple, or the proxy. So choose somebody you can reach, and read what they keep. <NuxtLink to="/legal/privacy" class="pp-link">Here is what we keep</NuxtLink>. A page that sets up a video or voice call can read it as well, because calls go around a proxy.</p></li>
        </ul>
        <div class="pp-stack mt-14">
          <h2 class="pp-h2">Can I make up a fake IP address?</h2>
          <p class="pp-lead">No. It is like an invented return address on a letter: the answer never reaches you, so no page opens. What people call a fake IP address is a real one on somebody else’s connection, and that is exactly what a proxy lends you.</p>
        </div>
      </div>
    </section>

    <section id="location" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to change your location on the internet</h2>
          <p class="pp-lead">The address is the first thing a website looks at. These four come right after it.</p>
        </div>
        <ul class="pp-uses">
          <li v-for="h in hints" :key="h.h3"><h3 class="pp-h3">{{ h.h3 }}</h3><p class="pp-soft">{{ h.text }}</p></li>
        </ul>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Questions about changing it</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <div class="pp-stack">
          <h2 class="pp-h2">Another country, then?</h2>
          <p class="pp-lead">Pick one of {{ FACTS.countries }}, copy four details, and pay for the gigabytes you use. <NuxtLink to="/pricing" class="pp-link">What that costs</NuxtLink></p>
        </div>
        <StartForm id="start-change" cta="Pick my country" />
      </div>
    </section>
  </div>
</template>
