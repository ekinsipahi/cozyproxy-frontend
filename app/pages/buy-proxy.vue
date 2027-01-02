<script setup lang="ts">
/**
 * The guide for somebody who buys a proxy for the first time: which of the three kinds, what the
 * words on the box mean, every click until a page opens, what the money is for, how to judge a
 * shop, and what private, shared, premium and anonymous stand for. Prices and coins are
 * explained on /pricing, each kind has a page of its own, the device pages are /proxy-settings:
 * here they stay short and link there.
 * The steps name the buttons as they stand in pages/dashboard. Change them here when they change there.
 */
import { FACTS, usd, type PoolSlug } from '~/data/site'
import type { Question } from '~/components/QuestionList.vue'

const { floor, firstGb } = usePricing()

const title = 'Buy proxy servers without the jargon, step by step | CozyProxy'
const description = computed(() => `Buy a proxy for the first time: which of the three kinds you need, every click until a page opens, and how to judge a proxy provider. From ${usd(floor('datacenter'))} a GB.`)
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })

// ── Three questions, and the note they fill in ──
const KINDS: Record<PoolSlug, { name: string; plain: string; button: string; to: string }> = {
  residential: { name: 'Residential proxy', plain: 'a home address', button: 'Residential', to: '/residential-proxy' },
  mobile: { name: 'Mobile proxy', plain: 'a phone address', button: 'Mobile', to: '/mobile-proxy' },
  datacenter: { name: 'Datacenter proxy', plain: 'a server address', button: 'Datacenter', to: '/datacenter-proxy' },
}
const OPENS = [
  { id: 'shop', label: 'A shop or a travel site', kind: 'residential' },
  { id: 'social', label: 'A social page', kind: 'mobile' },
  { id: 'results', label: 'Search results', kind: 'mobile' },
  { id: 'own', label: 'My own website', kind: 'datacenter' },
  { id: 'unsure', label: 'I do not know yet', kind: 'residential' },
] as const
const opens = ref<(typeof OPENS)[number]['id']>('shop')
const stays = ref(true)
const city = ref(false)
const note = computed(() => {
  const wish: PoolSlug = OPENS.find(o => o.id === opens.value)!.kind
  const slug: PoolSlug = wish === 'datacenter' && city.value ? 'residential' : wish
  const setting = !stays.value
    ? 'Rotating: a new address with every new connection'
    : { residential: `Sticky: any number from ${FACTS.stickyMinMinutes} to ${FACTS.stickyMaxMinutes} minutes`, mobile: 'Sticky: about a minute', datacenter: 'Sticky: about ten minutes, which cannot be set' }[slug]
  const word = wish !== slug
    ? 'Server addresses go by country. For a city it has to be a home address.'
    : slug === 'mobile' && stays.value
      ? `A phone address moves on after about a minute. If yours has to stay longer, take a home address: up to ${FACTS.stickyMaxMinutes} minutes.`
      : slug === 'residential' && stays.value
        ? 'It can leave earlier, when that home goes offline.'
        : opens.value === 'unsure'
          ? 'A home address suits most pages. If it turns out to be the wrong kind, delete that proxy and open another kind: the credit it has not used is free again.'
          : 'If a page does not open with this kind, delete that proxy and try another kind: the credit it has not used is free again.'
  return { ...KINDS[slug], slug, setting, word, place: city.value ? 'A country, then a city' : 'A country' }
})

const words = [
  { dt: 'Proxy server', dd: 'A computer that opens websites for you, under its own address. You do not get the computer. You get a login that lets your pages travel through it.' },
  { dt: 'Proxy IP address', dd: 'The number a website reads when you arrive through the proxy. Some shops rent these out one by one, a month each. Here you pay for the data instead and change the address as often as you like.' },
  { dt: 'HTTP proxy', dd: 'HTTP is the language web pages travel in, and HTTPS is the same thing with a lock on it. Phones, computers and browsers ask for an HTTP proxy, so this is the word you will meet most.' },
  { dt: 'SOCKS5 proxy', dd: 'The same proxy in another language. Your browser does not need it, but some other programs do, and they say so.', more: { to: '/socks5-proxy', text: 'When that is the case' } },
  { dt: 'Proxy service', dd: 'All of it together: the addresses, the login and somebody to ask. Some write IP proxy service and mean the same. If you buy proxy service by the gigabyte, as here, you load an amount and use it up, and nothing runs on by itself.' },
  { dt: 'Proxy provider', dd: 'The shop. You will also read proxy company, proxy vendor, provider proxy or proxies provider, and it is always the one you pay.' },
]

const steps = [
  { h3: 'Open an account', shot: [['Email', 'you@example.com'], ['Password', '••••••••']], text: 'An email address and a password are enough. The field for a name can stay empty. No ID, no phone number.' },
  { h3: 'Add a little credit', shot: [['Balance', 'Card | Crypto'], ['Amount', `$${FACTS.minCrypto}.00`]], text: `Choose Balance, then Card or Crypto, then the amount. The least is $${FACTS.minCrypto} with crypto and $${FACTS.minCard} by card, and your first top-up counts for ${FACTS.firstTopUpBonusPct}% more.` },
  { h3: 'Choose the kind', shot: [['Create proxy', ''], ['Residential', 'home'], ['Mobile', 'phone'], ['Datacenter', 'server']], text: 'Press Create proxy, then Configure under the kind from your note. A proxy opens when your balance covers about one gigabyte of its kind, and the smallest top-up does. The four details are there a moment later.' },
  { h3: 'Choose the country', shot: [['Country', 'Canada'], ['City', 'Any'], ['Session mode', 'Sticky']], text: 'Say which country the address should be in, and which city if that matters. Session mode starts on Rotating, a new address with every connection. That is fine for reading. Before you log in anywhere or fill a basket, set it to Sticky. On a phone address that holds for about a minute only, on a home address for as long as you set it, up to two hours.' },
  { h3: 'Copy four details', shot: [['Host', 'HOST'], ['Port', 'PORT'], ['Username', '••••'], ['Password', '••••']], text: 'Press Test proxy settings first. If it answers with an address, your proxy works. The pages you open will usually show another address in the country you chose, so do not compare the two. Then copy the four, one button each, and paste them into the proxy page of your phone or computer. If you change something in the dashboard later, copy them again, and close the browser completely before you use them: it remembers the old username until then.', more: { to: '/proxy-settings#devices', text: 'Where that page is' } },
  { h3: 'Open your first page', shot: [['Before', 'your country'], ['Now', 'Canada']], text: 'Start with our own front page: the letter at the top shows the country you arrive from. Then go to the page you wanted. Finished? Switch the proxy off where you switched it on. The credit stays.' },
]

const compare = computed(() => [
  ['Who runs it', 'Somebody you cannot ask', 'A company with terms, a privacy page and a person who answers'],
  ['Who uses it with you', 'Everybody who found the same list', 'Other paying customers'],
  ['The country', 'The one it happens to stand in', 'The one you choose'],
  ['When it stops working', 'You look for the next one', 'You take another address, and the credit is the same'],
  ['What it costs', 'Nothing in money', `Here from ${usd(floor('datacenter'))} a gigabyte`],
])

const signs = [
  { b: 'It names the kind.', text: 'Home, phone or server. “High quality IPs” is not a kind.' },
  { b: 'The price is on the page.', text: 'If a proxy server provider wants your phone number first, you are talking to a salesperson, not to a shop.' },
  { b: 'You can start small.', text: 'The best proxy buy is one you can walk away from.' },
  { b: 'It says what happens to the rest.', text: 'Does unused credit run out? Can you get it back? Here it does not run out, and what is left of a top-up can be asked back for 14 days.', more: { to: '/legal/refunds', text: 'How that works' } },
  { b: 'It leaves the website’s decisions to the website.', text: 'No shop can know whether a certain page will let you in, and a reliable proxy service says so.' },
]

const faq = computed<Question[]>(() => [
  { q: 'Who is the best proxy provider for a beginner?', a: 'The one whose pages you understand without looking anything up, and where trying costs little. That is what we aim for. The test with three pages and one hour, further up, works on us too.' },
  { q: 'What should I buy: proxy, HTTP proxy or SOCKS5?', a: 'You do not have to decide that when you pay. Every proxy here speaks HTTP, HTTPS and SOCKS5, and you choose when you fill in the setting. For a phone, a computer or a browser it is HTTP.', more: { to: '/socks5-proxy', text: 'When SOCKS5 is the right one' } },
  { q: 'I need very little. Where can I buy proxies in small amounts?', a: `For a first try, the best proxy services are the ones without a monthly package. Look for the words “pay as you go”: proxies sold like that are paid by use. This shop is one of them, and $${FACTS.minCrypto} is the smallest top-up.`, more: { to: '/pricing', text: 'What a gigabyte is and what it costs' } },
  { q: 'Can I buy residential and mobile proxies with one top-up?', a: `Yes, one balance pays for both. You create one proxy of each kind, and each of them sets the credit for about one gigabyte aside. That is why a first top-up of $${FACTS.minCrypto} opens only one of the two at a time, while $${FACTS.minCard} opens both next to each other.`, more: { to: '/pricing#first', text: 'What the first top-up buys' } },
  { q: 'I searched for “buy proxy Stripe”. Do you take it?', a: `Yes. Cards are charged on a page run by Stripe, from $${FACTS.minCard}, and we never see the full number. Coins go through a page of their own.`, more: { to: '/pricing#pay', text: 'Every way to pay' } },
  { q: 'Is it safe to buy proxies online?', a: 'As safe as any shop you do not know yet. Pay a small amount first, read what it stores about you, and do not hand over more than it needs. Ours needs an email address and a payment.' },
  { q: 'I was looking for a VPN. Is a proxy the same thing?', a: 'No. A VPN app takes everything your device sends, encrypts it and brings it to one place. A proxy passes on what one browser or one program sends, under another address, and does not encrypt anything itself. Pages that start with https are encrypted already. If the whole phone should move, a VPN is the right thing to buy, and we do not sell one.' },
  { q: 'Can a proxy server provider see what I do?', a: 'It can see which websites you open, as your internet provider can. What you type on a page whose address starts with https stays between you and that page. We store how much data you use, not where you go.' },
  { q: 'Is a proxy server paid per month, per piece or by use?', a: 'Shops do all three. A proxy subscription takes its money every month, even if you did not open a single page. Here you pay by use, and a month without a proxy costs nothing.' },
  { q: 'Can I buy proxies in bulk?', a: 'Bulk proxies usually means a long list of addresses. We do not sell lists, and bulk private proxies are another shop’s business. You may not need them: one login on Rotating gives every new connection another address. What does get cheaper in bulk here is the data.', more: { to: '/pricing#falls', text: 'How the price falls' } },
  { q: 'I would like to sell proxies myself. What is the best proxy reseller program?', a: 'One where you can see what each of your customers has used, and where you can start with a few of them. Here you open an ordinary account first and apply inside it, and somebody reads the application. To buy a proxy for yourself you need none of this.' },
  { q: 'Is a US proxy service or a UK proxy service something special?', a: 'No. It is the same proxy with another country chosen, and the best UK proxy service is simply a good one that has British addresses. “Buy proxy: USA” is a choice here, not a product of its own: to buy US proxy server access, add credit and pick United States. Tomorrow you want a Japan proxy service? Pick Japan, the credit is the same.' },
  { q: 'Do I need the best proxy server for YouTube, or is any enough?', a: 'To see whether a video plays in another country, an ordinary home address there is enough, and a minute of watching tells you. For whole evenings, take none that is paid by the gigabyte: one hour of HD can eat 3 GB.', more: { to: '/pricing#gigabyte', text: 'Work it out for your own month' } },
])
</script>

<template>
  <div>
    <section class="pp-hero pp-small">
      <div class="pp-in">
        <div class="pp-say">
          <PageTrail name="Buy a proxy" />
          <h1 class="pp-h1">How to buy proxies when you have never used one</h1>
          <p class="pp-lead">You want to buy a proxy, and every shop talks as if you had done it before. This page does not. It helps you pick a kind, explains the words on the box, shows how to tell where to buy proxies and where not to, and goes with you until the first page opens.</p>
          <StartForm id="start-buy" />
        </div>
        <div class="pp-card pp-paper !max-w-none">
          <h2 class="pp-h3">The whole guide in four lines</h2>
          <ol class="pp-list !mb-0">
            <li><span>Take a home address if you do not know better. <NuxtLink to="#kinds" class="pp-link">Three questions, if you do</NuxtLink></span></li>
            <li><span>Open an account with your email and add ${{ FACTS.minCrypto }}, which is a few hundred web pages at least. <NuxtLink to="#steps" class="pp-link">Every click</NuxtLink></span></li>
            <li><span>Choose a country, and copy four details into your phone or computer.</span></li>
            <li><span>Open our front page. It shows the new country when it works.</span></li>
          </ol>
        </div>
      </div>
    </section>

    <section id="kinds" class="pp-band pp-dim">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Three questions, and you know the best proxy to buy</h2>
          <p class="pp-lead">There is no best proxy server for everything, just as there is no best shoe. A button that says “Buy best proxy” has not asked you a single question. There is one that suits the page you want to open. Answer the three, and the note fills itself in.</p>
        </div>
        <div class="pp-ask">
          <ol>
            <li>
              <h3 id="ask-1" class="pp-h3">What do you want to open?</h3>
              <p class="pp-soft">Social pages and search results are used to phones, so a phone address suits them. A shop, a travel site and most other pages expect somebody at home. Your own website does not mind a server, so take the cheapest.</p>
              <div class="pp-opts" role="group" aria-labelledby="ask-1">
                <button v-for="o in OPENS" :key="o.id" type="button" class="pp-pick" :aria-pressed="opens === o.id" @click="opens = o.id">{{ o.label }}</button>
              </div>
            </li>
            <li>
              <h3 id="ask-2" class="pp-h3">How long should the address stay the same?</h3>
              <p class="pp-soft">While you only read, it may change all the time: shops call that <NuxtLink to="/rotating-proxy" class="pp-link">a rotating proxy</NuxtLink>. As soon as you log in, fill a basket or write into a form, it should stay for a while, and that is called a sticky one. If you cannot tell yet, let it stay. A home address can stay for {{ FACTS.stickyMinMinutes }} to {{ FACTS.stickyMaxMinutes }} minutes, a server address for about ten, a phone address for about one.</p>
              <div class="pp-opts" role="group" aria-labelledby="ask-2">
                <button type="button" class="pp-pick" :aria-pressed="stays" @click="stays = true">It should stay</button>
                <button type="button" class="pp-pick" :aria-pressed="!stays" @click="stays = false">It may change</button>
              </div>
            </li>
            <li>
              <h3 id="ask-3" class="pp-h3">Is the country enough, or must it be a city?</h3>
              <p class="pp-soft">You choose the country for every kind: out of {{ FACTS.countries }} for home addresses, out of {{ FACTS.mobileCountries }} for phone addresses. Home and phone addresses can also be narrowed down to a city where there are some. Server addresses go by country.</p>
              <div class="pp-opts" role="group" aria-labelledby="ask-3">
                <button type="button" class="pp-pick" :aria-pressed="!city" @click="city = false">The country is enough</button>
                <button type="button" class="pp-pick" :aria-pressed="city" @click="city = true">It must be a city</button>
              </div>
            </li>
          </ol>
          <div class="pp-card pp-paper" aria-live="polite">
            <p class="pp-tiny">Your note for the shop</p>
            <p class="pp-h2 mt-1">{{ note.name }}</p>
            <p class="pp-soft">{{ note.plain }}, from {{ usd(floor(note.slug)) }} a gigabyte</p>
            <dl class="pp-rows mt-5">
              <div class="!grid-cols-1"><dt>Take</dt><dd>{{ note.button }}</dd></div>
              <div class="!grid-cols-1"><dt>Choose</dt><dd>{{ note.place }}</dd></div>
              <div class="!grid-cols-1"><dt>Set it to</dt><dd>{{ note.setting }}</dd></div>
            </dl>
            <p class="pp-soft mt-4">{{ note.word }}</p>
            <p class="mt-4"><NuxtLink :to="note.to" class="pp-link">More about {{ note.plain }}</NuxtLink></p>
          </div>
        </div>
        <p class="pp-lead mt-10">Still not sure? The best proxies to buy for a first try are <NuxtLink to="/residential-proxy" class="pp-link">home addresses, or residential proxies</NuxtLink>: they suit the most pages and cost less than <NuxtLink to="/mobile-proxy" class="pp-link">phone addresses</NuxtLink>. Nobody has to buy premium proxies or a big package for that. If every cent counts and the page is easygoing, begin with <NuxtLink to="/datacenter-proxy" class="pp-link">a server address</NuxtLink>.</p>
      </div>
    </section>

    <section id="names" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">“Buy proxy server”, “buy proxy IP address”, “buy HTTP proxy”: one thing, three names</h2>
          <p class="pp-lead">Shops put different words on the same box. This is what each of them means for you.</p>
        </div>
        <dl class="pp-rows mt-9">
          <div v-for="w in words" :key="w.dt"><dt>{{ w.dt }}</dt><dd>{{ w.dd }} <NuxtLink v-if="w.more" :to="w.more.to" class="pp-link">{{ w.more.text }}</NuxtLink></dd></div>
        </dl>
        <p class="pp-lead mt-8">Every shop bends these words a little. If a page uses one it does not explain, ask before you pay.</p>
      </div>
    </section>

    <section id="steps" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">How to buy proxy server credit and use it: every click until a page opens</h2>
          <p class="pp-lead">These are the clicks at CozyProxy, with the words you will find on the buttons. In another shop the words differ, the order hardly does.</p>
        </div>
        <ol class="pp-steps">
          <li v-for="(s, i) in steps" :key="s.h3">
            <div class="pp-shot" aria-hidden="true"><div v-for="[k, v] in s.shot" :key="k"><span>{{ k }}</span><b>{{ v }}</b></div></div>
            <span class="pp-n" aria-hidden="true">{{ i + 1 }}</span>
            <h3 class="pp-h3">{{ s.h3 }}</h3>
            <p class="pp-soft">{{ s.text }} <NuxtLink v-if="s.more" :to="s.more.to" class="pp-link">{{ s.more.text }}</NuxtLink></p>
          </li>
        </ol>
        <div class="pp-pair pp-trio">
          <div>
            <h3 class="pp-h3">How much should the first purchase be?</h3>
            <p class="pp-soft">Small. If you are new to proxy servers, buy the least a shop sells and see what happens. Here the first ${{ FACTS.minCrypto }} is {{ firstGb('residential', FACTS.minCrypto) }} GB through a home address, {{ firstGb('mobile', FACTS.minCrypto) }} GB through a phone or {{ firstGb('datacenter', FACTS.minCrypto) }} GB through a server, and one GB is about 350 web pages. <NuxtLink to="/pricing#gigabyte" class="pp-link">Work out what a month needs</NuxtLink></p>
          </div>
          <div>
            <h3 class="pp-h3">Will it work on my device?</h3>
            <p class="pp-soft">In the browser of a Windows computer, a Mac, an iPhone or an Android phone, yes. A phone remembers it for one Wi-Fi network and does without it on mobile data. It does not work on a Chromebook, a PlayStation or an Xbox, and not in WhatsApp. <NuxtLink to="/proxy-settings#not-here" class="pp-link">Look here before you pay</NuxtLink></p>
          </div>
          <div>
            <h3 class="pp-h3">And if the page stays empty?</h3>
            <p class="pp-soft">Press Test proxy settings once more. If the test fails, try another country, or the same one a minute later. If the test works and nothing opens, one of the four details went in wrong. If only this one page stays empty, it may not like that kind of address, and another kind is worth a try. <NuxtLink to="/proxy-settings#trouble" class="pp-link">Everything else that can go wrong</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <section id="paid" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">What are you paying for with a paid proxy?</h2>
          <p class="pp-lead">Not for the trick itself. The web is full of lists of open proxies that anybody may use without paying, and they change the sender of a letter just as the best paid proxies do. You pay for everything around it.</p>
        </div>
        <h3 class="pp-h3 mt-10">Paid proxy servers and open ones, side by side</h3>
        <table class="pp-table !mt-5">
          <thead><tr><th scope="col"><span class="sr-only">What to compare</span></th><th scope="col">An open proxy from a list</th><th scope="col">A paid proxy server</th></tr></thead>
          <tbody>
            <tr v-for="[what, open, paid] in compare" :key="what"><th scope="row">{{ what }}</th><td data-l="Open">{{ open }}</td><td data-l="Paid">{{ paid }}</td></tr>
          </tbody>
        </table>
        <div class="pp-pair pp-trio">
          <div>
            <h3 class="pp-h3">Do the best proxies have to cost money?</h3>
            <p class="pp-soft">Are the best proxies paid ones, then? Nearly always, for a dull reason: a line costs its owner money every month, and somebody has to pay for it. That does not make them perfect. Even the best paid proxy service is turned away by some websites, and an honest one tells you that before it takes your money.</p>
          </div>
          <div>
            <h3 class="pp-h3">Who stands in the middle?</h3>
            <p class="pp-soft">With an open proxy you never find out. When the address of a page starts with https, the one in the middle can see which website you open, but not what you type. Without the s, everything can be read. So never send a password through a proxy whose owner you cannot name.</p>
          </div>
          <div>
            <h3 class="pp-h3">What stays the same, however good the proxy is?</h3>
            <p class="pp-soft">More than you may think. Your address changes, and with it your country and your provider. Cookies, logins, the language you set and the clock of your device stay as they are, so nobody becomes invisible this way. <NuxtLink to="/#sees" class="pp-link">What a website still sees</NuxtLink></p>
          </div>
        </div>
      </div>
    </section>

    <section id="provider" class="pp-band">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Where to buy proxy server access: judging proxy service providers from the outside</h2>
          <p class="pp-lead">You do not have to know the trade. Good proxies and poor ones look the same on a price list, but every shop gives away most of what matters before you sign up. You only have to know where to look.</p>
        </div>
        <div class="pp-pair">
          <div class="!gap-8">
            <div>
              <h3 class="pp-h3">Five signs of a good proxy service</h3>
              <ol class="pp-list !mb-0">
                <li v-for="s in signs" :key="s.b"><span><b class="font-semibold">{{ s.b }}</b> <span class="pp-soft">{{ s.text }}</span> <NuxtLink v-if="s.more" :to="s.more.to" class="pp-link">{{ s.more.text }}</NuxtLink></span></li>
              </ol>
            </div>
            <div>
              <h3 class="pp-h3">A fast proxy service is mostly a near one</h3>
              <p class="pp-soft mt-2">Even good proxy servers cannot shorten the way. Your page travels to the proxy, on to the website and all the way back. So a premium proxy server on the far side of the world loses to a plain one near you, or near the website. The kind counts too. A server address sits on the strong line of a data center, while a home or a phone address runs at the speed that home or that phone network has just now. You need not buy fast proxy packages for this, only compare two countries: the best fast proxy is the one with the shortest way. Fast private proxies are no exception, an address for you alone does not make the way shorter.</p>
            </div>
          </div>
          <div class="!gap-8">
            <div>
              <h3 class="pp-h3">Best proxy website, top 10 proxy providers: can you trust the lists?</h3>
              <p class="pp-soft mt-2">For names, yes. For the order, no. Whoever writes about the best proxy providers or the best paid proxy sites often earns something when you buy through the list, and a fair one says so at the top. Nor can a list of the top proxy providers know what you want to do: somebody who reads a thousand prices a night needs another shop than somebody who wants to look at one page in Canada. And somebody else’s best proxy IP provider may have nothing in the country you need. Take two names from it and try both.</p>
            </div>
            <div>
              <h3 class="pp-h3">Two proxy companies, the smallest amount at each: a fair test</h3>
              <p class="pp-soft mt-2">Set both to the same country and the same kind of address. Open the same three pages within the same hour, and write down whether they opened, in which country you arrived and how long you waited. Then ask both a question and see who answers. The winner is your best proxy service provider, however quiet its page may be.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="private" class="pp-band pp-light">
      <div class="pp-in">
        <div class="pp-stack">
          <h2 class="pp-h2">Do you need a private proxy service?</h2>
          <p class="pp-lead">For a first proxy, hardly ever. But the word is everywhere, together with dedicated, shared, premium and anonymous. Here is what they mean, and which of them you find at CozyProxy.</p>
        </div>
        <div class="pp-pair">
          <div>
            <h3 class="pp-h3">Private or shared proxy? Buy the one your job needs</h3>
            <p class="pp-soft">Private and dedicated are two words for one thing: an address only you use, usually rented by the month. Some shops ask right at the start: “Buy proxy: private” or “Buy proxy: shared”? Take a private one when a service lets in only addresses it knows, or when yours has to be the same next week. For anything else, think twice. The best private proxies are of little use to somebody who needs Canada today and Japan tomorrow, and if a website turns your only address away, you have no second one.</p>
            <p class="pp-soft">Shared means that other customers use the same addresses. For looking at pages that is enough. When you buy shared proxy access, one login usually opens many addresses, and you pay for what you use, not for the month.</p>
          </div>
          <div>
            <h3 class="pp-h3">Is it wise to buy private proxies cheap?</h3>
            <p class="pp-soft">Before you buy cheap private proxy access, ask one thing: is it a server? If a server address will do, yes, because that is what the cheapest private proxies nearly always are. But a server is also what a website tells apart from a person most easily. Buy cheap private proxies for a shop or a social page, and you may have saved in the wrong place. And even the cheapest private proxy is paid for thirty days, whether you open a page or not.</p>
            <p class="pp-soft">Does a cheap private proxy service offer home addresses by the gigabyte? Then ask what private means there, because it can hardly be one home for every customer. The best private proxy service answers that in one sentence.</p>
          </div>
          <div>
            <h3 class="pp-h3">Premium proxies: what is premium about them?</h3>
            <p class="pp-soft">Nobody has ever written down what makes proxies premium, so a shop may call any proxy server premium, and any IP proxy premium as well. A website never reads the word: to it, a premium proxy IP is an address like any other. One means its home addresses. The next sells a “premium private proxy”, an address for you alone. A third has only the price in mind. So a list of the best premium proxies compares things that share nothing but a word.</p>
            <p class="pp-soft">So before you press “buy premium proxy”, look for the plain word beside it: residential, mobile or datacenter. That word decides what a website reads, and many premium proxy servers are just that: servers in a data center. Even the best premium proxy service cannot promise that a certain website lets you in.</p>
          </div>
          <div>
            <h3 class="pp-h3">How anonymous is an anonymous proxy service?</h3>
            <p class="pp-soft">It hides one thing, your IP address. If you log in somewhere, that website knows you as before. So you can buy anonymous proxy access, but not anonymity. The word on its page does not make a proxy service anonymous. What counts is how little the shop asks and writes down: here an email address, no ID, and a <NuxtLink to="/legal/privacy" class="pp-link">public list of what we store</NuxtLink>. Compare anonymous proxy services by that list.</p>
          </div>
        </div>
        <div class="pp-how mt-10">
          <h3 class="pp-h3">Is there a proxy for sale here that is yours alone?</h3>
          <p class="mt-2 pp-soft !max-w-none">No. CozyProxy sells shared addresses behind a login of your own. Nobody else has your username, your settings or your gigabytes. The addresses come from a large pool of homes, phones and servers, and they go back there when you move on. If you need one that stays yours, another shop is the right one, and you should hear that before you pay, not after.</p>
        </div>
      </div>
    </section>

    <section id="questions" class="pp-band">
      <div class="pp-in">
        <h2 class="pp-h2">What you may still want to ask</h2>
        <QuestionList :items="faq" />
      </div>
    </section>

    <section class="pp-band pp-coral">
      <div class="pp-in pp-end">
        <div class="pp-stack">
          <h2 class="pp-h2">Buy a proxy today, stop tomorrow</h2>
          <p class="pp-lead">There is nothing to cancel, and the rest of your credit waits for the next time.</p>
        </div>
        <StartForm id="start-buy-end" cta="Open my account" />
      </div>
    </section>
  </div>
</template>
