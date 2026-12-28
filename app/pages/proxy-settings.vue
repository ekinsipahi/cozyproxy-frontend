<script setup lang="ts">
/**
 * The "proxy settings" page: what the setting is, the four things it asks for, the steps for
 * every device (data/device-guides.ts, with the makers' sources), what each setting covers and
 * leaves out, where a proxy with a login does not work, and how to turn it off again.
 * Changing an address without a proxy belongs to /change-ip-address, what a proxy is to the
 * home page.
 *
 * Where a proxy with a login does not work, read on 25 December 2026:
 *  - PlayStation 4 and 5: playstation.com/en-us/support/connectivity/internet-connect-playstation/
 *    names a proxy server under the custom and advanced settings, but no field for a username or a password.
 *  - Xbox: learn.microsoft.com/en-us/gaming/gdk/docs/tools/tools-services/live-fiddler-inspect-web-calls
 *    ("consoles don't allow communication through a proxy").
 *  - WhatsApp: github.com/WhatsApp/proxy, questions and answers, number 5 (nothing but TCP
 *    proxying, no HTTP proxy in between).
 *  - Chromebook: see the head of data/device-guides.ts.
 */
import { DEVICE_GUIDES, ownDevice } from '~/data/device-guides'
import { FACTS, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

await useIntlAlternates('setup')
const { floor } = usePricing()

const title = 'Proxy settings: how to set up a proxy and turn it off | CozyProxy'
const description = 'How to set up proxy settings on Windows, Mac, iPhone, Android and in Chrome, Edge, Firefox and Safari, what each setting covers, and how to turn a proxy off.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

const own = ref('')
onMounted(() => { own.value = ownDevice() })

const fields = [
  { name: 'Proxy server address', value: 'HOST', text: 'Where your requests go first. Windows calls it the proxy IP address, an iPhone calls it server, Android says hostname.' },
  { name: 'Proxy port', value: 'PORT', text: 'A number. Think of it as the door to use at that address.' },
  { name: 'Username', value: 'USER', text: 'Made for you. The country you picked is written into it.' },
  { name: 'Password', value: 'PASS', text: 'So that nobody else uses up your credit.' },
]

const coverage = [
  { where: 'Windows', yes: 'Chrome, Edge and other programs that follow the Windows setting', no: 'Programs with network settings of their own; VPN connections', login: 'Asked by the browser' },
  { where: 'Mac', yes: 'Safari, Chrome and other apps that follow the network setting', no: 'Your other networks: each has its own page', login: 'Typed into the setting; Chrome asks for it' },
  { where: 'Firefox', yes: 'Firefox', no: 'Everything else on the computer', login: 'Asked by Firefox' },
  { where: 'iPhone, iPad', yes: 'Safari and other apps that follow the setting, in that one Wi-Fi network', no: 'Mobile data and every other network', login: 'Typed into the setting' },
  { where: 'Android', yes: 'The browser, in that one Wi-Fi network', no: 'Mobile data, and many other apps', login: 'Asked by the browser' },
]

const trouble = [
  { sign: 'The window for the username and password keeps coming back', cause: 'One character is missing or one space too many came along. Copy both again with the copy button.' },
  { sign: 'The browser says it cannot reach the proxy', cause: 'Chrome writes ERR_PROXY_CONNECTION_FAILED, Firefox “The proxy server is refusing connections”. The address or the port is wrong, or the network you are in does not let the port through. Compare both fields, then try another network.' },
  { sign: 'It worked, and now every page stops', cause: 'Most likely your credit is used up. Turn the proxy off and your pages are back at once; add credit when you want to go on.' },
  { sign: 'The grey letter still shows your own country', cause: 'The setting belongs to another network, or the browser has a setting of its own. Close the browser completely, open it again and check once more.' },
]

const faq = computed<Question[]>(() => [
  { q: 'What is a proxy server address?', a: 'The place your device sends its requests to before they go anywhere else: a name or an IP address, always together with a port. It is the proxy’s own entrance. The address that websites see afterwards is another one, the exit.' },
  { q: 'How do I find proxy server address and port on a computer that already uses one?', a: 'Open the same page as for setting one up. On Windows that is Settings, Network & internet, Proxy; on a Mac it is System Settings, Network, Details, Proxies. If the fields are empty, the computer uses none.' },
  { q: 'What is “Proxy settings” in my browser’s menu?', a: 'A shortcut. Chrome, Edge and Safari have no proxy page of their own: the entry opens the one of your computer. Only Firefox can keep settings for itself.' },
  { q: 'What is a proxy server for WiFi, and do I need one?', a: 'At home, no: your Wi-Fi works without one, and an empty field is the normal state. A school or a company sometimes demands its own proxy in its Wi-Fi, and then its administrator gives you the address.' },
  { q: 'Do I have to do this every day?', a: 'No. Set proxy settings once, and the device remembers them until you turn them off. To change proxy settings later, for another country, copy the new username. On an iPhone, and on a Mac for Safari, paste it into the same page. Chrome, Edge, Firefox and the browser on Android keep the old one until you close them completely. Open the browser again, and it asks for the login: paste the new username there.' },
  { q: 'Does everything on my device go through the proxy then?', a: 'No, and the table above says what does. A browser is the safe assumption, everything else you should check.' },
  { q: 'Can I use one proxy on two devices?', a: 'Yes, at the same time. Both draw on the same credit.' },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Proxy settings" />
          <h1 class="pp-h1">Proxy settings on your phone and computer, one device at a time</h1>
          <p class="pp-lead">Configuring proxy settings sounds like a job for an expert. It is one page where your device remembers which proxy to use, and it asks for four things: an address, a port, a username and a password. Some browsers ask for the last two again each time you start them.</p>
          <nav class="pp-jump" aria-label="Your device">
            <a v-for="g in DEVICE_GUIDES" :key="g.id" :href="`#${g.id}`" :class="{ 'pp-yours': g.id === own }">{{ g.name }}<span v-if="g.id === own" class="text-sm font-medium">yours</span></a>
          </nav>
        </div>
        <AddressCard title="Your address right now, as websites see it:">Set the proxy up, come back to this page, and this letter shows the new country when it works.</AddressCard>
      </div>
    </section>

    <section id="four" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">The four things every device asks for</h2>
          <p class="pp-lead">Proxy settings, definition in one sentence: the place in a device or a program that says “send every request to this other computer first”. The words differ, the four things are the same everywhere.</p>
        </div>
        <dl class="pp-four">
          <div v-for="f in fields" :key="f.name"><dt>{{ f.name }}</dt><dd class="pp-v">{{ f.value }}</dd><dd>{{ f.text }}</dd></div>
        </dl>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">How to find proxy server address, port, username and password</h3>
            <p class="pp-soft">Nobody can look them up for you: they come from whoever runs the proxy. How to get proxy server address and login from us: open an account, add credit, open a line, and all four stand on its page in your dashboard, each with a copy button. <NuxtLink to="/buy-proxy#steps" class="pp-link">Your first proxy, click by click</NuxtLink></p>
          </div>
          <div>
            <h3 class="pp-h3">What is “WiFi proxy settings” on my phone?</h3>
            <p class="pp-soft">The same page under another name. A phone keeps the proxy together with one Wi-Fi network: it uses it at home and forgets it in the café. So the setting is hidden behind the network’s name, not in the main menu.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="devices" class="pp-band pp-light !pt-0">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to set up a proxy server on your device</h2>
          <p class="pp-lead">Every guide uses the words on the screen of the device, so that you can follow with your finger.</p>
        </div>
        <div class="pp-devices">
          <article v-for="g in DEVICE_GUIDES" :id="g.id" :key="g.id" class="pp-how">
            <h3 class="pp-h3">{{ g.h3 }}<span v-if="g.id === own" class="pp-badge">your device</span></h3>
            <p class="pp-soft mt-3">{{ g.intro }}</p>
            <ol><li v-for="s in g.steps" :key="s"><span v-html="s" /></li></ol>
            <p class="pp-tip" v-html="g.tip" />
          </article>
        </div>
      </div>
    </section>

    <section id="covers" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What each setting covers, and what it leaves out</h2>
          <p class="pp-lead">A proxy often disappoints for one reason: the setting was right, and the app never looked at it.</p>
        </div>
        <table class="pp-table">
          <thead><tr><th scope="col">Set on</th><th scope="col">Goes through the proxy</th><th scope="col">Does not</th><th scope="col">Username and password</th></tr></thead>
          <tbody>
            <tr v-for="c in coverage" :key="c.where"><th scope="row">{{ c.where }}</th><td data-l="Goes through">{{ c.yes }}</td><td data-l="Does not">{{ c.no }}</td><td data-l="Login">{{ c.login }}</td></tr>
          </tbody>
        </table>
        <p class="pp-soft mt-7">On a server, proxy settings usually go into the program itself, as one line: <span class="pp-code">http://USER:PASS@HOST:PORT</span>. If the program wants SOCKS5 instead, <NuxtLink to="/socks5-proxy" class="pp-link">this is how a SOCKS5 proxy is filled in</NuxtLink>.</p>
      </div>
    </section>

    <section id="not-here" class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Where our proxy does not work</h2>
          <p class="pp-lead">Better to read it here than to find out after paying. Our proxies ask for a username and a password, and these places have no room for them.</p>
        </div>
        <ul class="pp-uses">
          <li>
            <h3 class="pp-h3">What is a proxy server on PS4, PS5 and Xbox?</h3>
            <p class="pp-soft">On a PlayStation it is a field in the network setup, meant for networks that demand a proxy. Sony’s own guide knows no username and no password there, so a proxy for PS4 or a proxy for PS5 has nowhere to put yours. A proxy for Xbox is no option at all: Microsoft writes that its consoles do not communicate through one.</p>
          </li>
          <li>
            <h3 class="pp-h3">Is there a proxy for WhatsApp?</h3>
            <p class="pp-soft">WhatsApp has a proxy field, but it expects a special WhatsApp proxy that somebody runs for this one purpose. Its own guide says that an ordinary HTTP proxy, like ours, does not work there.</p>
          </li>
          <li>
            <h3 class="pp-h3">And a proxy for email?</h3>
            <p class="pp-soft">If you read your mail in the browser, it goes through the proxy like any other page. Mail programs are another matter: each has network settings of its own, and our proxies do not carry outgoing mail.</p>
          </li>
          <li>
            <h3 class="pp-h3">A proxy for mobile data, or for a Chromebook?</h3>
            <p class="pp-soft">On a phone the setting ends where the Wi-Fi ends: out on the street it uses its own address again. And a Chromebook does not accept a proxy with a login.</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="use" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to use a proxy server once it is set up</h2>
          <p class="pp-lead">There is nothing to start and nothing to keep open. You browse as always, and three habits help.</p>
        </div>
        <div class="pp-pair pp-trio">
          <div>
            <h3 class="pp-h3">Look first: am I using a proxy?</h3>
            <p class="pp-soft">The grey letter at the top of this page is your proxy tester. If it shows the country you picked, this browser is using the proxy, and other websites read an address from there too. If it shows your own, the proxy is not in use.</p>
          </div>
          <div>
            <h3 class="pp-h3">Keep one address while it matters</h3>
            <p class="pp-soft">Logging in, filling a basket, paying: stay with one address for that. <NuxtLink to="/residential-proxy" class="pp-link">A home address</NuxtLink> stays for {{ FACTS.stickyMinMinutes }} to {{ FACTS.stickyMaxMinutes }} minutes if you ask it to, unless that home goes offline first. For reading around, let it change.</p>
          </div>
          <div>
            <h3 class="pp-h3">Switch it off for the heavy things</h3>
            <p class="pp-soft">Films, updates and backups eat gigabytes, and they do not care which country you are in. Turn the proxy off for them, or keep it in Firefox only.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="trouble" class="pp-band pp-light">
      <div class="pp-in">
        <h2 class="pp-h2">When a page does not open</h2>
        <dl class="pp-rows mt-9">
          <div v-for="t in trouble" :key="t.sign"><dt>{{ t.sign }}</dt><dd>{{ t.cause }}</dd></div>
        </dl>
      </div>
    </section>

    <section id="off" class="pp-band pp-light !pt-0">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to turn off proxy settings</h2>
          <p class="pp-lead">The way out is the way in: it is the page where the proxy was set. Your own address is back the moment you turn off proxy settings; nothing has to be restarted, and your credit stays where it is.</p>
        </div>
        <dl class="pp-rows mt-9">
          <div v-for="g in DEVICE_GUIDES" :key="g.id"><dt>{{ g.name }}</dt><dd v-html="g.off" /></div>
        </dl>
        <p class="pp-soft mt-9">A proxy is switched on, and you never set one? On a computer from work or school, ask whoever looks after it before you change anything. On your own, a program most likely put it there: turn it off and see whether your pages still open.</p>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Questions about proxy settings</h2>
        <QuestionList :items="faq" />
        <p class="pp-lead mt-12">Not sure that you need a proxy? <NuxtLink to="/change-ip-address" class="pp-link">There are other ways to a new address</NuxtLink>, and some of them cost nothing. New to all of this? <NuxtLink to="/#what" class="pp-link">Start with what a proxy is</NuxtLink>.</p>
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <div class="pp-stack">
          <h2 class="pp-h2">No proxy to fill in yet?</h2>
          <p class="pp-lead">Pick a country, and the four things above are ready to copy. From {{ usd(floor('datacenter')) }} a GB, and the credit does not expire.</p>
        </div>
        <StartForm id="start-settings" />
      </div>
    </section>
  </div>
</template>
