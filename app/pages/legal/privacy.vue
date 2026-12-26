<script setup lang="ts">
/**
 * What is stored, who else gets it and for how long. The facts are those of the shared backend
 * (accounts, billing, support) and of this site's own browser storage; change this page
 * together with them. The part about Google Analytics is shown only where it is in use.
 */
const { available, reopen } = useVisitCount()

const title = 'Privacy: your data and how long it stays here | ProxyPal'
const description = 'The full list of what ProxyPal stores about you, why, who else receives something, and for how long. The websites you open are not on it.'
useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website' })
</script>

<template>
  <LawSheet trail="Privacy" title="Your data: what stays with us, and what does not" changed="25 December 2026">
    <template #short>We keep your email, your payments, how many gigabytes you used, a few IP addresses for security, and what you write to us. We do not keep which websites you open or what you do there. We sell none of it.</template>

    <h2>Who holds your data</h2>
    <p>The company that operates ProxyPal (“we”) is the controller of your data. Its name and registration are shown in your dashboard when you are signed in.</p>

    <h2>What we keep</h2>
    <ul>
      <li><strong>Your account.</strong> The email address you gave, the password as a scrambled code that cannot be turned back, and a name and a language, if you entered any. The Google button also brings along your name, the number of your Google account and the address of your picture. If a customer’s referral link brought you, we note whose it was.</li>
      <li><strong>Your money.</strong> Your balance and a list of everything that was added to it or taken from it. You pay on the pages of our payment companies, so we never get a full card number. If a card is refused, we write down your email, the IP address and a code that stands for the card without giving its number away. That is how we notice people who try out stolen cards.</li>
      <li><strong>Your lines.</strong> What belongs to each of them: its login, its settings, its saved lists and the amount of data it used. That amount is the bill, and it is all we count. If you use our API or sell to customers of your own, also your key, scrambled like the password, and the names you gave those customers.</li>
      <li><strong>IP addresses.</strong> The ones you signed up from, last signed in from and last used your account from, and the one a card payment was started from. They help us to notice misuse and to protect accounts.</li>
      <li><strong>How you found us.</strong> If an advert or a marked link brought you here, we write down its campaign words, your first page on this website and the website you came from, once, at the moment you sign up. The number of the click on the advert goes with them, except where we have to ask before we count, and except if you said no to being counted.</li>
      <li><strong>What you write to us.</strong> Your tickets and your messages in the dashboard chat. An AI answers the chat first, and a person takes over when needed. With each message the AI gets a short summary: your lines, your top-ups, your balance, and what to call you (your name, or the front part of your email address).</li>
      <li><strong>What stays in your browser.</strong> Cookies that hold your sign-in, 30 days at most. The language you chose, for a year. Whether we may count your visits, for six months. Which advert or link you came through, until you sign up, and 30 days at the longest. And how you arranged your dashboard.</li>
    </ul>

    <h2>What we do not keep</h2>
    <p>Which websites you open through a proxy, and what you send or receive there. We do not log it, read it or store it.</p>
    <p>The check of your IP address on our pages works without storing anything, too: your address and its rough place are read for that one answer and shown to you.</p>

    <template v-if="available">
      <h2>Counting visits to this website</h2>
      <p>Google Analytics counts visits here. It puts a number into a cookie in your browser, and Google sees your IP address and the page you opened. If you are counted, Google also learns that you signed up, signed in, opened a line, started a payment or added credit, with the amount and, for a top-up, its number.</p>
      <p>If the time zone of your browser is European, or if there is none, nothing is counted before you say yes. Everywhere else counting starts with the first page. Either way you can <button type="button" class="pp-link" @click="reopen()">change your answer</button> whenever you like.</p>
    </template>

    <h2>Why we may do this</h2>
    <p>We use your data to run the service and keep it safe, to measure and bill what you use, to stop misuse and to do what the law asks of us. In the language of the law, the grounds are the contract between us, a legitimate interest in a service that is safe and works, legal duties and, where we ask before counting a visit, your consent. What you agreed to, you can take back whenever you like.</p>
    <p>Now and then an offer goes to your email address as well. The ground for that is a legitimate interest: we would like to sell you our proxies. A link at the bottom of every such email ends them.</p>

    <h2>Who else gets something</h2>
    <ul>
      <li><strong>Payment companies.</strong> Stripe for cards and other ordinary money, NOWPayments for crypto. They receive the data a payment takes and handle it under privacy rules of their own, as controllers or processors in their own right.</li>
      <li><strong>Companies we need to run the service.</strong> For servers, for sending email, for website statistics and for the AI in the chat. Contracts bind them to protect your data.</li>
      <li><strong>The operators of the networks behind the lines.</strong> They can see from which IP address you come and where each connection goes. Every line has a name with them, and that name can contain your email address or the first part of it.</li>
      <li><strong>Authorities</strong>, where a law or a competent authority obliges us.</li>
    </ul>
    <p>Nobody else. We do not sell, rent or swap personal data.</p>

    <h2>How long we keep it</h2>
    <p>Your account and your payments: as long as the account is active, and after that as long as the law, our accounting or the defense against misuse requires. Then they are deleted or made anonymous for good. Your tickets and the IP addresses in your account go when the account is deleted.</p>
    <p>Two things stay longer than the account: a copy of what was written in the chat, with your email address, and the notes about refused cards.</p>

    <h2>Your rights over this data</h2>
    <p>Depending on the law where you live, you can ask to see your data, to have it corrected, moved or deleted, and you can object to some uses or have them restricted. The data protection authority of the place where you live or work takes complaints as well.</p>

    <h2>Where to ask</h2>
    <p>Send questions and requests about your data through <SupportLink />.</p>
  </LawSheet>
</template>
