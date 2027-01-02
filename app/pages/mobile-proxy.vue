<script setup lang="ts">
/**
 * Phone addresses, for somebody who has never bought a proxy. Searches that belong to this page:
 * mobile proxy, proxy for mobile, 4G / 5G / LTE proxy in every form (buy, cheap, rotating, price,
 * private, unlimited, provider). Setting a proxy up on a phone is /proxy-settings: the first
 * section sends the readers there who only want that.
 */
import { kindOffer } from '~/data/kind-offer'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor, firstGb, firstPages } = usePricing()
const { origin } = useSiteURL()
const price = computed(() => usd(floor('mobile')))

const title = 'Buy a mobile proxy: a phone’s address on 4G or 5G | CozyProxy'
const description = computed(() => `What a mobile proxy shows to websites, why its address changes about once a minute, which pages are worth it, and how to buy one from ${price.value} a GB.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
useJsonLd(() => kindOffer({ origin, path: '/mobile-proxy', name: 'Mobile proxy', description: 'Web pages opened through an address from a 4G or 5G phone network, paid by the gigabyte.', from: floor('mobile') }))

/** 100 web pages of 2.9 MB (HTTP Archive, 1 December 2026), in gigabytes */
const HUNDRED = 0.29
/** ten such pages a day, for thirty days */
const MONTH = 3 * HUNDRED

const wishes = [
  { want: 'The browser on your phone should show another country', need: 'Any of our three kinds. A server or a home address does it for less than a phone address.', links: [{ to: '/proxy-settings#iphone', text: 'On an iPhone' }, { to: '/proxy-settings#android', text: 'On Android' }] },
  { want: 'A website should see a phone network, even if you sit at a laptop', need: 'A phone address. That is what shops call a mobile proxy, and the rest of this page is about it.', links: [{ to: '/proxy-settings', text: 'On your computer' }] },
  { want: 'The whole phone should show another country, out on the street too', need: 'No proxy. A phone keeps ours together with one Wi-Fi network. What you want is a VPN app, and we do not sell one.', links: [] },
]

const advert = [
  { word: 'Unlimited', text: '“Mobile proxy, unlimited bandwidth” means that nobody counts the gigabytes. Unlimited mobile proxies still have a limit somewhere: ask about the speed, and how many pages you may open at once. We sell no unlimited mobile proxy, here every gigabyte is counted. If you only read pages through mobile proxies, unlimited bandwidth would not change much for you anyway: it matters for films and big downloads.' },
  { word: 'Premium', text: 'Premium mobile proxies come out of phone networks, as all the others do. Ask what you would get that an ordinary customer does not.' },
  { word: 'Rotating', text: 'Our 4G rotating proxies do that by themselves, after about a minute at the latest. Mobile proxies rotating at the press of a button are single modems that dial in again. Before you buy rotating mobile proxy access in another shop, ask which of the two it is.' },
  { word: 'Private', text: 'A login can be private. A phone address cannot, because the network gives each one to many people at once. So shared 4G proxies are the normal case, not the cheap version. Private mobile proxies from another 4G proxy service are often a whole modem for one customer. If you need such a private mobile proxy, we are the wrong shop.' },
  { word: '4G LTE', text: 'The same thing said twice. A mobile LTE proxy, a 4G LTE mobile proxy, a 4G IP proxy and a 4G mobile proxy are one and the same.' },
  { word: 'Carrier', text: 'The company that runs a phone network. Carrier mobile proxies are mobile proxies, there is no other sort. Here you pick the country, often the city, but not the carrier.' },
  { word: 'Fast speed', text: 'A phone network is quicker at some hours than at others, so an advert cannot promise fast mobile proxies. Ask a fast mobile proxy service in which country it was fast, and at what time. The better word for a “fast speed mobile proxy” is a near one. What helps to get a fast mobile proxy is a short way: pick a country close to the website.' },
  { word: 'Cheap', text: 'Per what? A mobile proxy site can mean a gigabyte, a day or a whole phone, so with cheap 4G proxies the first thing to read is the small word after the price. Cheap rotating 4G proxies by the day are expensive if you need them for ten minutes.' },
]

const faq = computed<Question[]>(() => [
  { q: 'How much do mobile proxies cost if I open ten pages a day?', a: `Ten ordinary web pages a day are about ${MONTH.toFixed(2)} GB in a month, and that is ${usd(MONTH * floor('mobile'))} at the lowest price. In small amounts a gigabyte costs more, but even so the first $${FACTS.minCrypto} is ${firstGb('mobile', FACTS.minCrypto)} GB and covers that month.` },
  { q: 'Where to buy mobile proxy access: from my phone company?', a: `No. A phone company sells you a SIM card, and with it a website sees that one network, in one country. A shop like this one sends your pages through phone networks in ${FACTS.mobileCountries} countries, and your phone contract stays as it is.` },
  { q: 'Mobile proxy server: do I have to run one myself?', a: 'No, and no modem and no SIM card either. The mobile proxy server stands with us. You type its address into your settings, it passes your request on into a phone network, and the website reads an address from there.' },
  { q: 'Can I use a mobile proxy online, without installing anything?', a: 'Yes. There is no app to install, and when you order mobile proxies online, nothing comes by post either. You type four details into the settings of your browser or your device, and pages come through the phone network from then on.', more: { to: '/proxy-settings', text: 'Where to type them' } },
  { q: 'What is behind a button that says “Proxy mobile, buy now”?', a: 'One of two things. Either pages through the address of a phone, which is what this page sells, or a proxy to use on your own phone, and for that any kind will do. If the shop does not say which, ask.' },
  { q: 'What comes out of a phone proxy: mobile IPv4 or IPv6?', a: 'IPv4, the older form with four numbers. Every website can read it.' },
  { q: 'Best mobile proxies: is there a list I can trust?', a: `No list knows the pages you need. Put in $${FACTS.minCrypto}, open ten of them, and see what you get. There is no contract, so you can leave it at that.` },
  { q: 'Does a mobile proxy work when I am out, without Wi-Fi?', a: 'Not with the ordinary settings. iPhones and Android phones keep the proxy together with a Wi-Fi network. Once you are out on mobile data, your phone uses its own address again.', more: { to: '/proxy-settings#not-here', text: 'Where else a proxy does not work' } },
  { q: 'Does the website send me its phone version?', a: 'That depends on your browser, not on your address. If you want to see what people on a phone see, open the page on a phone, through a phone address.' },
  { q: 'Is an anonymous proxy, mobile or not, really anonymous?', a: 'The website does not get your own address. It still knows you when you log in. We keep a few things too, your email and how much data you used among them, and there is a full list.', more: { to: '/legal/privacy', text: 'What we store' } },
  { q: 'Do mobile rotating SOCKS5 proxies cost more?', a: 'No. A 4G SOCKS5 proxy has the same price as one for the browser: 4G rotating SOCKS5 proxies are the same phone addresses, reached in another language. Choose SOCKS5 in your dashboard only if a program asks for it.', more: { to: '/socks5-proxy', text: 'Which programs do' } },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Mobile proxy" />
          <h1 class="pp-h1">Mobile proxies: go online with the address of a phone</h1>
          <p class="pp-lead">A proxy fetches web pages for you and signs with its own address instead of yours. A mobile IP proxy signs with one from a phone network, the kind a phone has when its Wi-Fi is off. Websites read that phone network, even if you sit at a laptop.</p>
          <StartForm id="start-mobile" />
          <ul class="pp-facts">
            <li>from <b>{{ price }}</b> a GB</li>
            <li><b>4G and 5G</b> networks</li>
            <li><b>{{ FACTS.mobileCountries }}</b> countries</li>
          </ul>
        </div>
        <PhoneMinute />
      </div>
    </section>

    <section id="which" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Proxy for mobile: what should it do for you?</h2>
          <p class="pp-lead">People type the same words with three different wishes. So before you ask how to buy mobile proxy access, find yours in the table: only one of the three needs a phone address.</p>
        </div>
        <table class="pp-table">
          <thead><tr><th scope="col">What you want</th><th scope="col">What you need</th><th scope="col">Where it goes</th></tr></thead>
          <tbody>
            <tr v-for="w in wishes" :key="w.want"><th scope="row">{{ w.want }}</th><td data-l="You need">{{ w.need }}</td><td data-l="It goes"><span v-if="w.links.length" class="go"><NuxtLink v-for="l in w.links" :key="l.to" :to="l.to" class="pp-link">{{ l.text }}</NuxtLink></span><span v-else>Nowhere, please do not buy it for this</span></td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="networks" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">4G proxy, 5G proxy, LTE proxy: is there a difference?</h2>
          <p class="pp-lead">Not for the website. 4G and 5G are two generations of phone network, and LTE is the technical name of 4G. An address tells a website which company runs the network. It does not tell which G the phone had at that moment.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">What do I buy: 4G proxy or 5G proxy?</h3>
            <p class="pp-soft">An address from a phone network in the country you choose. Ireland, Belgium, Singapore and Hong Kong are not on the list: for those, take a home address. There is no separate mobile 4G proxy on our shelf: you open one mobile proxy, 5G one minute and 4G the next. The network decides.</p>
          </div>
          <div>
            <h3 class="pp-h3">4G mobile proxies and 5G mobile proxies cost the same here</h3>
            <p class="pp-soft">To a website, a 5G mobile proxy and a 4G one look alike, so our 4G proxy price is our 5G price. If a mobile IP proxy provider has one button “Buy 4G mobile proxy” and a dearer one “Buy proxy: mobile 5G”, ask what a website reads that is different with 5G proxies. And if you buy LTE proxies, you buy 4G proxies: two names for one network.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="minute" class="pp-band pp-coral">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Buy rotating mobile proxies, and an address stays for about a minute at most</h2>
          <p class="pp-lead">Behind a phone proxy, mobile IP addresses come and go. A phone network has far more phones than addresses, so it hands them around and lets many phones use the same one. A mobile proxy IP from us lasts about a minute, even if you ask it to stay.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">A 4G rotating proxy is nothing extra</h3>
            <p class="pp-soft">With a mobile proxy, rotating comes by itself. On Rotating, every new connection gets another phone address. On Sticky, you keep one for about a minute, and then the network moves you on. If you want a rotating mobile proxy, buy an ordinary one: here they all rotate. A shop that sells a mobile rotating proxy next to an ordinary one, or a “rotating 4G proxy” at a higher price, should be able to say what is different. <NuxtLink to="/rotating-proxy" class="pp-link">How the other kinds change</NuxtLink></p>
          </div>
          <div>
            <h3 class="pp-h3">When a minute is too short</h3>
            <p class="pp-soft">Mobile rotating proxies are the wrong choice for a login, a basket or a long form. These want the same address from beginning to end. <NuxtLink to="/residential-proxy" class="pp-link">A home address can stay for up to two hours</NuxtLink>, and it costs less than half.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="worth" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Cheap mobile proxies: pay for a phone address only where it counts</h2>
          <p class="pp-lead">Are mobile proxies cheap? No. From {{ price }} a GB, a phone address is the most expensive of our three kinds. Still, a hundred web pages take about 0.29 GB, and that is {{ usd(HUNDRED * floor('mobile')) }} at the lowest price. Your first ${{ FACTS.minCrypto }} is good for about {{ firstPages('mobile', FACTS.minCrypto) }} pages. What turns it into a cheap mobile proxy is using it for the right pages and for nothing else.</p>
        </div>
        <div class="pp-see">
          <div class="pp-hid">
            <h3 class="pp-h3">Buy mobile proxies for these pages</h3>
            <ul class="plain">
              <li>Search results in another city or country<small>they change from place to place</small></li>
              <li>Social pages, your own posts and ads there<small>the way somebody on a phone gets them</small></li>
              <li>The phone version of a shop<small>open it on a phone, through a phone address</small></li>
            </ul>
          </div>
          <div class="pp-vis">
            <h3 class="pp-h3">Take something cheaper for the rest</h3>
            <ul class="plain">
              <li>Shops, travel, news<small>a home address, less than half the price</small></li>
              <li>Your own website, price lists<small><NuxtLink to="/datacenter-proxy" class="pp-link">a server address, about a quarter</NuxtLink></small></li>
              <li>Films, updates, backups<small>no proxy at all</small></li>
            </ul>
            <p class="pp-soft mt-5">If a page opens just as well without mobile proxies, buy inexpensive gigabytes for it, from a server or a home. If it needs a phone address, try it once through a 4G proxy. Buy more when you have seen it open, and not before. All three kinds come out of one balance.</p>
          </div>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Mobile 4G proxies: price by the gigabyte, not by the day</h3>
            <p class="pp-soft">Elsewhere you often buy mobile proxy access by the day or by the phone. “Buy mobile IP proxy” on a sign can mean either. This mobile proxy service counts gigabytes, and all our mobile proxies, 4G and 5G alike, have one price. A small top-up starts on a higher step than the lowest price, and you see your number before you pay. <NuxtLink to="/pricing#falls" class="pp-link">How the steps work</NuxtLink></p>
          </div>
          <div>
            <h3 class="pp-h3">When you compare the cheapest mobile proxies</h3>
            <p class="pp-soft">If you want to buy cheap mobile proxy access, put two offers next to each other, but mobile proxy pricing only compares if everybody counts the same thing. The cheapest mobile proxy by the month is expensive for one afternoon, and a cheap 4G proxy by the gigabyte is expensive for films. To decide where to buy mobile proxies, work out what your own week would cost at both. Whoever comes out lower and lets you start small is the best mobile proxy provider for that week.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="advert" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What does a mobile proxy provider mean by “private”, “LTE” or “unlimited”?</h2>
          <p class="pp-lead">An advert on a mobile proxy website often sounds like the one below. Here is what stands behind each word.</p>
        </div>
        <div class="read">
          <div class="pp-card pp-paper ad">
            <p class="pp-tiny">A made-up advert, not our offer</p>
            <p class="big">Unlimited rotating mobile proxy</p>
            <p>Premium. Private 4G LTE mobile proxies. Real carrier. Fast speed. Cheap.</p>
          </div>
          <dl class="pp-rows">
            <div v-for="a in advert" :key="a.word"><dt>{{ a.word }}</dt><dd>{{ a.text }}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section id="steps" class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to buy 4G proxies, from email to the first page</h2>
          <p class="pp-lead">You buy 4G mobile proxies the same way as the other kinds: one account, one balance, no contract. If you have never used rotating mobile proxies, buy one gigabyte first. Once you know 4G proxies, buy as many gigabytes as your phone pages need, and take a cheaper kind for the rest.</p>
        </div>
        <ol class="pp-steps">
          <li><span class="pp-n" aria-hidden="true">1</span><h3 class="pp-h3">Your email and a password</h3><p class="pp-soft">That is the whole account. We do not ask for a phone number, not even for a phone address.</p></li>
          <li><span class="pp-n" aria-hidden="true">2</span><h3 class="pp-h3">${{ FACTS.minCrypto }} with crypto or ${{ FACTS.minCard }} by card</h3><p class="pp-soft">With the {{ FACTS.firstTopUpBonusPct }}% we add the first time, that is {{ firstGb('mobile', FACTS.minCrypto) }} GB or {{ firstGb('mobile', FACTS.minCard) }} GB through a phone network. A bigger top-up later lowers the price.</p></li>
          <li><span class="pp-n" aria-hidden="true">3</span><h3 class="pp-h3">Mobile, a country, four details</h3><p class="pp-soft">Choose Mobile and a country in your dashboard. The four details you find there (host, port, username, password) go <NuxtLink to="/proxy-settings" class="pp-link">into your laptop or phone</NuxtLink>. Now you have a mobile proxy, 4G or 5G, whichever the network gives you.</p></li>
        </ol>
      </div>
    </section>

    <section id="questions" class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Short answers about phone addresses</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <h2 class="pp-h1">Look at a page the way a phone abroad does</h2>
        <StartForm id="start-mobile-end" cta="Pick my country" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.go { display: flex; flex-wrap: wrap; gap: 6px 22px; }
@media (min-width: 860px) { .pp-table tbody th { width: 34%; } .pp-table td:last-child { width: 22%; } }
.plain li { display: block; }
.read { display: grid; gap: 34px 60px; margin-top: 36px; align-items: start; }
.ad { max-width: 430px; }
.ad .big { margin-top: 12px; font-size: 34px; font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; text-wrap: balance; }
.ad .big + p { margin-top: 14px; font-size: 20px; color: var(--rust); font-weight: 500; }
@media (min-width: 760px) { .read .pp-rows > div { grid-template-columns: 130px minmax(0, 1fr); } }
@media (min-width: 980px) { .read { grid-template-columns: minmax(0, 0.75fr) minmax(0, 1.25fr); } .ad { position: sticky; top: 110px; } }
</style>
