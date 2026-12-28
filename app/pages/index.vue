<script setup lang="ts">
/**
 * Home: the visitor's own address first, then what a proxy is, told as a letter with a
 * sender's address. Searches that belong to this page: what is my ip and its family, what is
 * a proxy server, what does a proxy do, types of proxy servers, online proxy service.
 * How to set a proxy up is /proxy-settings, every way to change an address is
 * /change-ip-address, buying one is /buy-proxy, each kind has a page of its own: here all of
 * them stay short and link there, so that the pages do not compete.
 */
import { LETTER_COUNTRIES } from '~/data/letter'
import { FACTS, PAY_WITH, usd } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

await useIntlAlternates('home')
const { floor } = usePricing()
const { now, before, place, placeBefore, state, asking, ask } = useMyAddress()
const country = shallowRef(LETTER_COUNTRIES[0]!)

const title = 'What is my IP address? See it, then change it | CozyProxy'
const description = computed(() => `What is my IP? See the address every website reads from you, then change it to another country with a proxy. ${FACTS.countries} countries, from ${usd(floor('datacenter'))} a GB.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

/** What the browser itself tells every website. Read here, shown here, sent nowhere. */
const mine = reactive({ language: '', clock: '' })
onMounted(() => {
  mine.language = navigator.language || ''
  try { mine.clock = new Intl.DateTimeFormat().resolvedOptions().timeZone || '' } catch { /* stays empty */ }
})

const kinds = computed(() => [
  {
    slug: 'residential' as const, art: 'home' as const, h3: 'Home: a residential IP address',
    text: 'An address that an internet provider gave to somebody’s home. A website sees an ordinary household.',
    rows: [
      ['Good for', 'Shops, travel sites and most everyday pages'],
      ['You choose', 'The country, and a city if you like'],
      ['Stays the same', `${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes if you ask for it, less when that home goes offline`],
    ],
    more: { to: '/residential-proxy', text: 'What a residential proxy is like day to day' },
  },
  {
    slug: 'mobile' as const, art: 'phone' as const, h3: 'Phone proxy: a mobile IP address',
    text: 'An address from a 4G or 5G network, the kind a phone uses away from Wi-Fi. Many people sit behind the same one, and websites are used to that.',
    rows: [
      ['Good for', 'Social pages, search results and mobile websites'],
      ['You choose', 'The country, and a city if you like'],
      ['Stays the same', 'About a minute, then the network moves it on'],
    ],
    more: { to: '/mobile-proxy', text: 'Where a mobile proxy is worth its price' },
  },
  {
    slug: 'datacenter' as const, art: 'rack' as const, h3: 'Server proxy: a data center IP',
    text: 'An address on a server in a data center, at the lowest price of the three. Some websites notice that nobody lives there.',
    rows: [
      ['Good for', 'Your own website, price lists, pages that do not mind a server'],
      ['You choose', 'The country'],
      ['Stays the same', 'About ten minutes, and that cannot be set'],
    ],
    more: { to: '/datacenter-proxy', text: 'When a datacenter proxy is enough' },
  },
])

/** Where a "proxy service" can sit: in a website, in a program, in the settings of the device. */
const shapes = [
  { h3: 'A page with an address bar of its own', text: 'A proxy service website opens other pages inside itself. Nothing to set up, and for one quick look that can be enough. But a website proxy service covers one tab only, many pages look broken in it, and its owner can read along while you type.' },
  { h3: 'An app on your device', text: 'Mostly a VPN. It has to be installed, and it moves the whole phone or computer to another place at once. We do not sell one.' },
  { h3: 'A setting your device already has', text: 'This is what you get here: four details that you paste into one page of your phone, computer or browser. Nothing to install, and one switch turns it off again.' },
]

const uses = [
  { h3: 'A proxy for Amazon and other shops', text: 'Stores change prices, stock and delivery from place to place. Open the page through that country and look at what a shopper there gets. Where the shop asks for a delivery address, set that as well.' },
  { h3: 'A proxy for work', text: 'A customer abroad says the checkout is broken? Open it from their country: their language, their currency, their version of the page.' },
  { h3: 'A proxy for Facebook pages and ads', text: 'Selling somewhere else? Look at your page, your ad and the page behind it through an address there, the way your customers do.' },
  { h3: 'Search results in another city', text: 'Results are local. With a phone address from the city your customers live in, you see where your own company stands there. Not every city is on the list.' },
  { h3: 'Is it the website or is it me?', text: 'A page will not open? Try it through an address somewhere else. If it loads there, the trouble is on your side of the line.' },
  { h3: 'One proxy for phone and laptop', text: 'The same four details work on your phone and your laptop at the same time. Both draw on the same credit.' },
]

const house = computed(() => [
  { q: 'What do I pay for?', a: 'Data, counted in gigabytes (GB). One GB is about 350 ordinary web pages.', more: { to: '/pricing', text: 'What that costs for you' } },
  { q: 'What is the smallest start?', a: `$${FACTS.minCrypto} with crypto, $${FACTS.minCard} by card. We add ${FACTS.firstTopUpBonusPct}% to the first top-up.` },
  { q: 'Is there a subscription?', a: 'No. Nothing renews by itself, and credit does not expire.' },
  { q: 'What do you keep about me?', a: 'Your email, your top-ups, how many gigabytes each line used, the IP addresses of your sign-up, your last sign-in and your last use, and the messages you send us. Not the websites you open.', more: { to: '/legal/privacy', text: 'The full list' } },
  { q: 'Who helps when I am stuck?', a: 'A person. You write a ticket from your dashboard, and every answer lands there too.' },
  { q: 'What is not on the shelf?', a: 'An address that is yours for good, flat rates, VPN apps. For any of these, another shop is the right one.' },
])

const faq = computed<Question[]>(() => [
  { q: 'Are proxies legal?', a: 'In most countries, yes: they are an ordinary part of the internet, and companies use them every day. What you do through one still has to be legal, and every website’s own rules still count.' },
  { q: 'What is the difference between proxy and VPN?', a: 'With a VPN the whole device moves to one place, and the way there is encrypted. A proxy covers the browser or the Wi-Fi network you set it in, and it does not encrypt anything itself. We sell proxies, not a VPN.' },
  { q: 'Is a proxy safe?', a: 'On websites whose address starts with https, a proxy passes your pages on but cannot read them. Keep private things to such websites, with or without a proxy, and only use a proxy whose owner you can reach.' },
  { q: 'What is “proxy” in everyday English?', a: 'Somebody who acts for somebody else. A proxy vote is cast for a person who cannot come; a proxy server does the same with your request.' },
  { q: 'What is “proxy server” in my Wi-Fi settings?', a: 'The place where your device remembers which proxy to go through. If you never filled it in, it is empty or switched off, and that is how it should be.', more: { to: '/proxy-settings', text: 'What the setting does' } },
  { q: 'What is a proxy server in networking?', a: 'The same thing in a technician’s words: a host that accepts a connection from a client and opens a new one on the client’s behalf. A forward proxy, like ours, stands in front of people. A reverse proxy stands in front of websites.' },
  { q: 'How does a proxy server work without an app?', a: 'Your phone or computer already has a page for it. You fill in four fields once, and from then on the browser asks the proxy first.' },
  { q: 'Does it work in WhatsApp, on a PlayStation or on an Xbox?', a: 'No. None of the three has room for a username and a password, and ours needs both.', more: { to: '/proxy-settings#not-here', text: 'What their makers say' } },
  { q: 'Can I try it without paying?', a: `No. $${FACTS.minCrypto} is the smallest start, and whatever you do not use waits in your account.` },
  { q: 'Can I see which address I am using at any moment?', a: 'Yes. Open this page: the grey letter at the top always shows the address you come from, with or without a proxy.' },
])
</script>

<template>
  <div>
    <section class="pp-hero">
      <div class="pp-in">
        <div class="pp-say">
          <h1 class="pp-h1">See your IP address. Change it to another country.</h1>
          <p class="pp-now" data-nosnippet>
            <span>Yours right now</span>
            <b :class="{ 'pp-six': now?.version === 6 }">{{ state === 'ok' ? now!.ip : state === 'wait' ? 'reading it…' : 'not readable just now' }}</b>
            <span v-if="state === 'ok' && place">{{ place }}</span>
          </p>
          <p class="pp-lead">Every website you open reads your IP address, like the sender on a letter. CozyProxy lends you an address in the country you pick, and the website meets a visitor from there.</p>
          <StartForm id="start" />
          <ul class="pp-facts">
            <li><b>{{ FACTS.countries }}</b> countries</li>
            <li><b>{{ FACTS.pool }}</b> home addresses</li>
            <li>from <b>{{ usd(floor('datacenter')) }}</b> a GB</li>
          </ul>
        </div>
        <LetterDemo v-model:country="country" />
      </div>
    </section>

    <section id="my-ip" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">IP address lookup: what does mine say about me?</h2>
          <p class="pp-lead">Less than most people think. A website needs an address to send its answer to, so it always gets yours. Then it can look that address up, and this is the IP info that comes back for you:</p>
        </div>
        <dl class="pp-rows mt-8" data-nosnippet aria-live="polite">
          <div><dt>IP address</dt><dd><b class="pp-code">{{ state === 'ok' ? now!.ip : '…' }}</b><template v-if="state === 'ok'"> (IPv{{ now!.version }})</template></dd></div>
          <div><dt>IP location</dt><dd><b>{{ state === 'ok' ? place || 'not given away' : '…' }}</b>, going by the address alone</dd></div>
          <div><dt>Time zone of the address</dt><dd>{{ state === 'ok' ? now!.zone.replaceAll('_', ' ') || 'not given away' : '…' }}</dd></div>
          <div v-if="before"><dt>Before that</dt><dd><span class="pp-code">{{ before.ip }}</span><template v-if="placeBefore">, {{ placeBefore }}</template></dd></div>
          <div><dt>Your name, your street</dt><dd>Not in there. Only your internet provider knows who used an address, and it does not tell websites.</dd></div>
        </dl>
        <button type="button" class="pp-btn2 mt-6" :disabled="asking" @click="ask()">Check my IP again</button>
        <div class="pp-pair pp-trio">
          <div>
            <h3 class="pp-h3">What is my IP location, and who sees it?</h3>
            <p class="pp-soft">Every website and every app you connect to can look it up. An IP address location is an estimate: the country is right most of the time, the town often is not, because providers hand out addresses by area. So “where is my IP located?” has a fair answer: near a hub of your provider, not at your door.</p>
          </div>
          <div>
            <h3 class="pp-h3">How to find my IP address</h3>
            <p class="pp-soft">Read it off the top of this page. That is your public address, the one websites see. The number in the Wi-Fi details of your phone or computer, often starting with 192.168, is a private one: it is valid between you and your router only, and no website ever sees it.</p>
          </div>
          <div>
            <h3 class="pp-h3">An IP checker for before and after</h3>
            <p class="pp-soft">Note the country, change what you want to change, and come back here. The page checks once more when you return, and shows the old and the new address side by side. An IP address checker has no more to do than that.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="what" class="pp-band pp-coral">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What is a proxy server, and what does it do?</h2>
          <p class="pp-lead">The word proxy means a stand-in. A proxy server is a computer that stands between you and the internet: you ask it for a page, it passes the request on from its own address and hands you the answer. The website reads the proxy’s IP address and country, not yours.</p>
        </div>
        <p class="mt-10 font-semibold">A proxy explained in three pictures:</p>
        <div class="pp-trip">
          <figure>
            <LetterArt name="house" class="pp-art" label="A house with somebody at the window" />
            <figcaption><b>You</b>You open a website, the same way as always.</figcaption>
          </figure>
          <div class="pp-hop">
            <svg viewBox="0 0 54 24" fill="none" stroke="#0D1117" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h46M40 4l9 8-9 8" /></svg>
            <span>sender</span><b>your own address</b>
          </div>
          <figure>
            <LetterArt name="post" class="pp-art" label="A small post office with the CozyProxy sign" />
            <figcaption><b>The proxy server</b>It puts its own address on the envelope and sends your request on.</figcaption>
          </figure>
          <div class="pp-hop">
            <svg viewBox="0 0 54 24" fill="none" stroke="#0D1117" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h46M40 4l9 8-9 8" /></svg>
            <span>sender</span><b>198.51.100.{{ country.last }}</b>
          </div>
          <figure>
            <LetterArt name="shop" class="pp-art" label="A shop inside a browser window, with a flag on top" :flag="country.flag" />
            <figcaption><b>The website</b>It reads: a visitor from {{ country.the }}. The page comes back the same way.</figcaption>
          </figure>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">How does a proxy work, step by step?</h3>
            <ol class="pp-list">
              <li><span>You type an address or tap a link, as usual.</span></li>
              <li><span>Your browser hands the request to the proxy first, together with your username and password.</span></li>
              <li><span>The proxy connects to the website from its own IP address.</span></li>
              <li><span>The website answers that address, and the proxy hands the page to you. The detour takes a moment longer than the straight way.</span></li>
            </ol>
          </div>
          <div class="!gap-6">
            <div>
              <h3 class="pp-h3">The proxy server, explained with a letter</h3>
              <p class="pp-soft mt-2">It works like a friend abroad who posts a letter for you. The stamp and the return address are theirs, the words inside are still yours. The answer goes to your friend, and your friend passes it on.</p>
            </div>
            <div>
              <h3 class="pp-h3">Proxy server meaning, in one line</h3>
              <p class="pp-soft mt-2">A computer that goes to a website for you, under its own address.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Three steps, and a website sees another country</h2>
          <p class="pp-lead">Nothing to install: the setting is already in your phone or computer. If you can copy and paste, you can do this.</p>
        </div>
        <ol class="pp-steps">
          <li>
            <div class="pp-shot" aria-hidden="true"><div><span>email</span><b>you@example.com</b></div><div><span>ID</span><b>not asked</b></div></div>
            <span class="pp-n" aria-hidden="true">1</span>
            <h3 class="pp-h3">Open an account</h3>
            <p class="pp-soft">All it takes is an email and a password. Nobody asks for your ID or your phone number.</p>
          </li>
          <li>
            <div class="pp-shot" aria-hidden="true"><div><span>top-up</span><b>${{ FACTS.minCrypto.toFixed(2) }}</b></div><div><span>first-time extra</span><b class="pp-up">+ ${{ (FACTS.minCrypto * FACTS.firstTopUpBonusPct / 100).toFixed(2) }}</b></div></div>
            <span class="pp-n" aria-hidden="true">2</span>
            <h3 class="pp-h3">Add a little credit</h3>
            <p class="pp-soft">With crypto or by card. It pays for the data you use, and it does not run out by date.</p>
          </li>
          <li>
            <div class="pp-shot" aria-hidden="true"><div><span>country</span><b>{{ country.name }}</b></div><div><span>address</span><b>HOST</b></div><div><span>port</span><b>PORT</b></div></div>
            <span class="pp-n" aria-hidden="true">3</span>
            <h3 class="pp-h3">Pick a country, copy four details</h3>
            <p class="pp-soft">Paste them into the proxy page of your device. Open this page again: it shows the new country when it works.</p>
          </li>
        </ol>
        <div class="pp-pair">
          <NuxtLink to="/proxy-settings" class="pp-go">
            <h3 class="pp-h3">Where do I paste the four details?</h3>
            <span>On a page your device already has. The guide goes through it for Windows, Mac, iPhone, Android and the browsers, and shows how to switch it off again.</span>
            <b>Proxy settings, device by device</b>
          </NuxtLink>
          <NuxtLink to="/change-ip-address" class="pp-go">
            <h3 class="pp-h3">Do I need a proxy at all?</h3>
            <span>Sometimes not. Moving from Wi-Fi to mobile data already gives you a different address, only not one in another country. The guide compares every way and starts with the ones that cost nothing.</span>
            <b>All the ways to a new address</b>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section id="kinds" class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Three types of proxy servers, and what each looks like to a website</h2>
          <p class="pp-lead">You set them up the same way and pay from the same balance. What differs is whose address the website reads.</p>
        </div>
        <ul class="pp-kinds">
          <li v-for="k in kinds" :key="k.slug">
            <LetterArt :name="k.art" />
            <div class="pp-body">
              <h3 class="pp-h3">{{ k.h3 }}</h3>
              <p class="pp-soft">{{ k.text }}</p>
              <p class="pp-price"><strong>{{ usd(floor(k.slug)) }}</strong> <small>a GB and up</small></p>
              <dl><div v-for="[dt, dd] in k.rows" :key="dt"><dt>{{ dt }}</dt><dd>{{ dd }}</dd></div></dl>
              <p><NuxtLink :to="k.more.to" class="pp-link">{{ k.more.text }}</NuxtLink></p>
            </div>
          </li>
        </ul>
        <p class="pp-lead mt-9">Not sure? Take a home address for ordinary pages, a phone address for social pages and search results, and a server address when the price matters most.</p>
        <div class="pp-pair pp-trio">
          <NuxtLink to="/buy-proxy" class="pp-go">
            <h3 class="pp-h3">Never bought one?</h3>
            <span>Three questions find the right kind, and the guide goes with you through every click until the first page opens.</span>
            <b>How to buy a proxy for the first time</b>
          </NuxtLink>
          <NuxtLink to="/rotating-proxy" class="pp-go">
            <h3 class="pp-h3">Should the address change by itself?</h3>
            <span>All three kinds can do that. Every new connection then leaves with another sender, and you do nothing.</span>
            <b>What a rotating proxy does</b>
          </NuxtLink>
          <NuxtLink to="/socks5-proxy" class="pp-go">
            <h3 class="pp-h3">Does a program ask for SOCKS5?</h3>
            <span>That is a second language for programs that are not browsers. Every proxy here speaks it as well.</span>
            <b>When to use a SOCKS5 proxy</b>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What is a proxy server used for?</h2>
          <p class="pp-lead">Six proxy server examples from ordinary days. None of them needs a specialist.</p>
        </div>
        <ul class="pp-uses pp-trio">
          <li v-for="u in uses" :key="u.h3"><h3 class="pp-h3">{{ u.h3 }}</h3><p class="pp-soft">{{ u.text }}</p></li>
        </ul>
      </div>
    </section>

    <section id="sees" class="pp-band !pt-0">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What does a proxy do to what websites see?</h2>
          <p class="pp-lead">It swaps the sender on the envelope. It cannot change what you write inside. Here is the honest list, filled in for you as you came to this page.</p>
        </div>
        <div class="pp-see" data-nosnippet>
          <div class="pp-hid">
            <h3 class="pp-h3">Changes with a proxy</h3>
            <ul>
              <li><EyeMark shut /><span>Your IP address<small>{{ now?.ip || 'yours, read above' }}</small></span></li>
              <li><EyeMark shut /><span>The country and town it points to<small>{{ place || 'as far as the address gives it away' }}</small></span></li>
              <li><EyeMark shut /><span>The name of your internet provider<small>it is registered for the address</small></span></li>
            </ul>
          </div>
          <div class="pp-vis">
            <h3 class="pp-h3">Stays as it is</h3>
            <ul>
              <li><EyeMark /><span>Your browser’s language<small>{{ mine.language || 'whatever you have set' }}</small></span></li>
              <li><EyeMark /><span>The clock of your device<small>{{ mine.clock.replaceAll('_', ' ') || 'whatever you have set' }}</small></span></li>
              <li><EyeMark /><span>Accounts you are logged in to<small>log out, or use a second browser</small></span></li>
              <li><EyeMark /><span>Cookies from earlier visits<small>a private window starts without them</small></span></li>
              <li><EyeMark /><span>Your own address, when a page sets up a call<small>video and voice go around the proxy</small></span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Proxy service online: a page, an app or a setting?</h2>
          <p class="pp-lead">With any proxy service, web or app, ask first where it sits: in a website, in an extra program, or in the settings your device already has.</p>
        </div>
        <ul class="pp-uses pp-trio">
          <li v-for="s in shapes" :key="s.h3"><h3 class="pp-h3">{{ s.h3 }}</h3><p class="pp-soft">{{ s.text }}</p></li>
        </ul>
      </div>
    </section>

    <section class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">An online proxy service that fits on one page</h2>
          <p class="pp-lead">CozyProxy is a proxy server service for people who have never used one. Picture a small proxy shop: three kinds of address on the shelf and one balance to pay from. Here are six things worth asking a proxy company before it gets your money, and what we say to each. Put them to any other proxy provider too.</p>
        </div>
        <dl class="pp-rows mt-9">
          <div v-for="h in house" :key="h.q"><dt>{{ h.q }}</dt><dd>{{ h.a }} <NuxtLink v-if="h.more" :to="h.more.to" class="pp-link">{{ h.more.text }}</NuxtLink></dd></div>
        </dl>
        <ul class="pp-coins" aria-label="Ways to pay">
          <li v-for="c in PAY_WITH" :key="c.slug"><CoinIcon :slug="c.slug" />{{ c.name }} <small v-if="c.note">{{ c.note }}</small></li>
        </ul>
      </div>
    </section>

    <section id="questions" class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">Ten questions before the first proxy</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <h2 class="pp-h1">Where would you like to appear?</h2>
        <StartForm id="start-end" cta="Pick my country" :note="`${FACTS.countries} countries. Start with $${FACTS.minCrypto}.`" />
      </div>
    </section>
  </div>
</template>
