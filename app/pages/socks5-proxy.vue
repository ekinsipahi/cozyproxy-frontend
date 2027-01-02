<script setup lang="ts">
/**
 * SOCKS5, for somebody whose program asks for it. Searches that belong to this page: SOCKS5 proxy
 * and SOCKS proxy in every form (server, software, service, buy, rotating, private, ssh).
 *
 * Checked on 26 December 2026:
 *  - Telegram for Android names its fields Server, Port, Username, Password and offers "SOCKS5 Proxy"
 *    next to "MTProto Proxy" (source texts, github.com/DrKLO/Telegram, values/strings.xml);
 *    core.telegram.org/api/links lists server, port, user and pass for a SOCKS5 proxy.
 *    The ways there stand on core.telegram.org/proxy: Android "Settings > Data and Storage > Proxy
 *    Settings", iOS "Settings > Data and Storage > Proxy", Desktop "Settings > Advanced > Connection Type".
 *  - Mac: "SOCKS proxy" with "Proxy server requires password", user name and password,
 *    support.apple.com/guide/mac-help/mchlp2591 (macOS 27). Apple does not say which programs use it,
 *    so the page says neither yes nor no.
 *  - Chrome cannot log in to a SOCKS5 proxy: chromium.org, net/docs/proxy.md. Firefox neither:
 *    bugzilla.mozilla.org/show_bug.cgi?id=122752 (open).
 *  - ssh -D: "ssh will act as a SOCKS server", man.openbsd.org/ssh.1.
 */
import { kindOffer } from '~/data/kind-offer'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor } = usePricing()
const { origin } = useSiteURL()

const title = 'SOCKS5 proxy for the program that asks you for one | CozyProxy'
const description = computed(() => `A program wants a SOCKS5 proxy? What that is, what goes into each of its four fields, where SOCKS5 does not work, and how to get one from ${usd(floor('datacenter'))} a GB.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
useJsonLd(() => kindOffer({ origin, path: '/socks5-proxy', name: 'SOCKS5 proxy', description: 'A proxy for programs that ask for SOCKS5, with a home, phone or server address, paid by the gigabyte.', from: floor('datacenter') }))

const fields = [
  { name: 'Type', value: 'SOCKS5', text: 'If the program offers more than one kind, take exactly this one. The older SOCKS4 does not work here, and the MTProto that Telegram shows next to it is something else.' },
  { name: 'Server', value: 'HOST', text: 'Our entrance. In your dashboard it is called Host. It is not the SOCKS5 proxy IP that websites read: they see the exit, an address in the country you chose.' },
  { name: 'Port', value: 'PORT', text: 'The number of the door. It can be another one than for HTTP, so copy it again after you switched to SOCKS5.' },
  { name: 'Username', value: 'USER', text: 'Yours alone, and the country is written into it. Copy it as it is, without a space at either end.' },
  { name: 'Password', value: 'PASS', text: 'A program without a field for it cannot use our proxies. That is worth a look before you pay.' },
]

const places = [
  { where: 'Telegram', works: 'Yes', text: 'Has a proxy page with all the fields above. In the program for computers it is under Settings, Advanced, Connection type.' },
  { where: 'Programs with a SOCKS5 field and a login', works: 'Yes', text: 'Scripts, tools for the command line, some download managers.' },
  { where: 'Mac network settings', works: 'Maybe', text: 'The entry is called SOCKS proxy and has room for a username and a password, but every program decides for itself whether it looks there. For browsers, take the web proxy entries next to it.' },
  { where: 'Chrome, Edge, Firefox', works: 'No', text: 'They know SOCKS5, but their settings have no place for a username and a password. Take HTTP.' },
  { where: 'Wi-Fi settings of iPhone and Android', works: 'No', text: 'Made for an HTTP proxy only.' },
  { where: 'Games and video calls', works: 'No', text: 'They send their data in a way (UDP) that our proxies do not carry.' },
  { where: 'Mail programs', works: 'No', text: 'The doors for sending mail are closed here.' },
]

const faq = computed<Question[]>(() => [
  { q: 'SOCKS5 proxy: best with a home, a phone or a server address?', a: 'A cheap SOCKS5 proxy with a server address is enough for most programs. When you log in somewhere, take a residential SOCKS5 proxy, that is a home address, because it can stay for up to two hours. For social pages, take a phone address.', more: { to: '/buy-proxy#kinds', text: 'Three questions that decide it' } },
  { q: 'Where to buy SOCKS5 proxy online: in the program itself, or in a shop?', a: 'In a shop. A program like Telegram has the fields for a proxy, but it does not come with one. From a shop like ours you get what belongs in them: host, port, username and password. They are on your screen a moment after you open a line. Only the payment can take longer, above all with a coin: its network has to confirm it first.' },
  { q: 'I want to purchase SOCKS5 proxy access for one program. What do I order?', a: 'Nothing special. Some shops have one button for “buy proxy SOCKS 5” and one for HTTP. Here every proxy speaks both. So the answer to “how to buy SOCKS5 proxy” is short: add credit, open a proxy, choose SOCKS5 where the four details stand, and copy them into the program.' },
  { q: 'Does a SOCKS5 proxy encrypt what I send?', a: 'No. It carries what the program hands over. Websites that start with https and most chat programs encrypt by themselves, and then the proxy cannot read along. What is sent openly stays open.' },
  { q: 'What should the best SOCKS5 proxy service be able to answer?', a: 'Three things. A SOCKS5 proxy provider should be able to say whether SOCKS5 costs extra, how long an address can stay, and what does not go through. Here it costs nothing extra, a home stays for up to two hours, and sending mail is closed. Check your program first, though: it needs room for a username and a password.' },
  { q: 'Private SOCKS5 proxy: what is yours alone?', a: 'The login and the gigabytes. The addresses behind them are shared with other customers.', more: { to: '/buy-proxy#private', text: 'What private means here' } },
  { q: 'SOCKS5 or HTTP: which of them is faster?', a: 'You would not notice a difference, both go the same way. If speed matters, the best SOCKS5 proxy server is a near one: pick a country close to the service you use.' },
  { q: 'Unlimited rotating SOCKS5 proxy: why is there none here?', a: 'Because every gigabyte is counted, from ' + usd(floor('datacenter')) + '. How often the address changes is not, so a script may change it as often as it likes.' },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="SOCKS5 proxy" />
          <h1 class="pp-h1">SOCKS5 proxy server: what it is, and when you need one</h1>
          <p class="pp-lead">A proxy is a computer that sends your requests on under its own address. SOCKS5 is one of two ways a program can hand them over. Browsers use the other one, HTTP. So you need SOCKS5 only when a program asks for it by name.</p>
          <StartForm id="start-socks5" />
          <ul class="pp-facts">
            <li>from <b>{{ usd(floor('datacenter')) }}</b> a GB</li>
            <li><b>{{ FACTS.countries }}</b> countries</li>
          </ul>
        </div>
        <TwoWindows />
      </div>
    </section>

    <section class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">An HTTP/SOCKS proxy has two windows: one for letters, one for parcels</h2>
          <p class="pp-lead">Think of a post office. The HTTP window takes letters: it knows what a web page looks like. SOCKS5 proxy servers take parcels: whatever a program hands over is sent on, and nobody asks what is inside. Behind both windows the same address goes on the envelope, and the price is the same.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Go to the HTTP window</h3>
            <p class="pp-soft">With every browser, on a computer or a phone. <NuxtLink to="/proxy-settings" class="pp-link">Proxy settings for your device</NuxtLink> shows where the four details go.</p>
          </div>
          <div>
            <h3 class="pp-h3">Go to the SOCKS5 window</h3>
            <p class="pp-soft">With a program that has a proxy page of its own and says SOCKS5 or SOCKS proxy on it. If you are not sure, try HTTP first.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="fields" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">SOCKS5 proxies in a program: the setting, field by field</h2>
          <p class="pp-lead">Before a SOCKS5 proxy purchase, open the settings of your program and look for these fields. In Telegram they are at the bottom of Settings, Data and Storage. The entry is called Proxy Settings on Android and Proxy on an iPhone.</p>
        </div>
        <dl class="set">
          <div v-for="f in fields" :key="f.name">
            <dt><span>{{ f.name }}</span><b>{{ f.value }}</b></dt>
            <dd>{{ f.text }}</dd>
          </div>
        </dl>
        <p class="pp-soft mt-8">Some programs want everything in one line instead: <span class="pp-code">socks5://USER:PASS@HOST:PORT</span></p>
      </div>
    </section>

    <section id="where" class="pp-band pp-light">
      <div class="pp-in">
        <h2 class="pp-h2">Where SOCKS5 works, and where another way is better</h2>
        <dl class="pp-rows places mt-9">
          <div v-for="p in places" :key="p.where"><dt>{{ p.where }}</dt><dd><b :class="p.works.toLowerCase()">{{ p.works }}</b> <span>{{ p.text }}</span></dd></div>
        </dl>
      </div>
    </section>

    <section id="software" class="pp-band pp-coral">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">SOCKS5 proxy software: usually it is already in your program</h2>
          <p class="pp-lead">If your program has a proxy page with SOCKS5 on it, everything is built in, and no SOCKS proxy service should ask you to install anything. Only a program without such a page needs a helper: software that catches its connections and sends them through the proxy. We neither make nor sell one.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Look for a shorter way first</h3>
            <p class="pp-soft">Does the same service also open in a browser? Then set an ordinary proxy there, and you need no extra program at all.</p>
          </div>
          <div>
            <h3 class="pp-h3">An SSH SOCKS5 proxy, if you rent a server</h3>
            <p class="pp-soft">Then you already have one. The command <span class="pp-code">ssh -D 1080 you@your-server</span> turns your own computer into the parcel window, and what you hand in there leaves under the address of that server. That is one address in one country. A SOCKS5 rotating proxy service like ours is for people who need many, or another country.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="buy" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Buy SOCKS5 proxies or HTTP ones: it is the same line</h2>
          <p class="pp-lead">Some shops have one button “Buy proxy: SOCKS5” and another one for HTTP. When you buy proxies, SOCKS5 and HTTP come together here. You do not buy SOCKS5 proxy access on its own, it is a switch on every line. A line is our word for one proxy with its own login. What you pay for a gigabyte depends on the kind of address.</p>
        </div>
        <ol class="pp-steps">
          <li><span class="pp-n" aria-hidden="true">1</span><h3 class="pp-h3">Add credit</h3><p class="pp-soft">The least is ${{ FACTS.minCrypto }} with crypto, ${{ FACTS.minCard }} by card. It does not expire.</p></li>
          <li><span class="pp-n" aria-hidden="true">2</span><h3 class="pp-h3">Open a line</h3><p class="pp-soft">For a first SOCKS5 proxy, buy the <NuxtLink to="/datacenter-proxy" class="pp-link">server kind</NuxtLink>, from {{ usd(floor('datacenter')) }} a GB. A <NuxtLink to="/residential-proxy" class="pp-link">home address</NuxtLink> is from {{ usd(floor('residential')) }}, a <NuxtLink to="/mobile-proxy" class="pp-link">phone address</NuxtLink> from {{ usd(floor('mobile')) }}. You choose the country, out of {{ FACTS.countries }} for a home address and {{ FACTS.mobileCountries }} for a phone address.</p></li>
          <li><span class="pp-n" aria-hidden="true">3</span><h3 class="pp-h3">Switch to SOCKS5</h3><p class="pp-soft">Under Protocol, on the page of your line. Then copy the four details into your program.</p></li>
        </ol>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">A rotating SOCKS5 proxy for lists and scripts</h3>
            <p class="pp-soft">Every new connection has another address, which some shops call a rotating SOCKS proxy. Cheap rotating SOCKS5 proxies are the ones with a server address, and a script that only reads public pages rarely needs more.</p>
          </div>
          <div>
            <h3 class="pp-h3">One address for chats and logins</h3>
            <p class="pp-soft">Set the line to Sticky, best with a home address. As long as a connection stays open, its address stays anyway. <NuxtLink to="/rotating-proxy#stay" class="pp-link">How long an address can stay</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <section id="questions" class="pp-band !pt-0">
      <div class="pp-in">
        <h2 class="pp-h2">Questions about SOCKS5</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <h2 class="pp-h1">The program has four empty fields. Fill them.</h2>
        <StartForm id="start-socks5-end" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.set { display: grid; gap: 12px; margin-top: 38px; }
.set > div { display: grid; gap: 10px 36px; align-items: center; }
.set dt { display: grid; grid-template-columns: 104px minmax(0, 1fr); gap: 14px; align-items: center; padding: 13px 18px; border-radius: 14px; background: var(--raise); }
.set dt span { font-size: 17px; color: var(--soft); }
.set dt b { padding: 7px 13px; border-radius: 9px; background: var(--bg); color: #F0B9A6; font: 600 18px/1.3 "IBM Plex Mono", ui-monospace, monospace; }
.set dd { max-width: 68ch; color: var(--soft); }
.places dd { display: grid; grid-template-columns: 62px minmax(0, 1fr); gap: 12px; align-items: baseline; }
.places b { padding: 1px 0; border-radius: 99px; font-size: 15px; font-weight: 600; text-align: center; }
.places .yes { background: #DDF3E2; color: #14532D; }
.places .no { background: #F5DDD5; color: #7E3219; }
.places .maybe { background: #FBEBC4; color: #6B4A00; }
@media (max-width: 859px) { .set > div + div { margin-top: 12px; } }
@media (min-width: 860px) { .set > div { grid-template-columns: 380px minmax(0, 1fr); } .places > div { grid-template-columns: 320px minmax(0, 1fr); } }
</style>
