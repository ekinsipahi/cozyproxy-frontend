/**
 * Serbian (Latin, ekavian) pages of CozyProxy, part A (2026-12-06): home, what is a proxy,
 * setup guide, the three pools, changing an IP address, Serbia and the IP lookup page.
 * Prices, minimums, the sticky limit and pool sizes come from sr-util.ts only.
 */
import type { IntlPage } from '../intl-markets'
import { B, C, K, M, R, S, D, facts, over } from './sr-util'

const r = Number(R.slice(1))
const tenGb = (r * 10).toFixed(2)
const cryptoGb = (Math.floor((Number(C.slice(1)) / r) * 10) / 10).toString().replace('.', ',')
const rsPool = over('RS')

export const SR_A: IntlPage[] = [
  {
    market: 'sr',
    slug: 'kupi-proxy',
    group: 'home',
    nav: 'Kupi proxy',
    pool: 'datacenter',
    keywords: ['proxy server', 'proxy serveri', 'proxy online', 'proxy shop', 'купити прокси', 'kupi proxy', 'kupiti proxy', 'gde kupiti proxy', 'kupovina proxy'],
    title: 'Proxy server: kupi proxy po GB u tri koraka | CozyProxy',
    description: `Proxy server za ljude koji ga prvi put koriste: izaberi državu, nalepi prijavu u pregledač, plati GB koje potrošiš. Cene od ${D} po GB, kredit ne ističe.`,
    h1: 'Proxy server: kupi proxy i plati samo ono što potrošiš',
    lead: `Proxy server je posrednik: umesto da sajt vidi tvoju adresu, vidi adresu posrednika, u državi koju ti izabereš. Na ovoj stranici objašnjavamo kako izgleda kupovina, korak po korak i običnim rečima. Nema pretplate, a svaki GB se plaća.`,
    sections: [
      {
        h2: 'Šta dobijaš kad kupiš proxy',
        html: `<p>Proxy je računar na internetu koji pošalje zahtev umesto tebe. Sajt vidi njegovu IP adresu, a ne tvoju. IP adresa je broj kojim te internet prepoznaje, nešto kao broj kuće u ulici. Ako proxy stoji u Nemačkoj, sajt misli da si u Nemačkoj.</p>
<p>Za tebe je to samo četiri podatka: adresa servera (zove se host), broj ulaza (port), korisničko ime i lozinka. Njih upišeš u pregledač ili aplikaciju i to je sve. Ako ne znaš gde se upisuju, pogledaj <a href="/sr/kako-podesiti-proxy">uputstvo za podešavanje</a>. Ako ti je pojam sasvim nov, počni od teksta <a href="/sr/sta-je-proxy">šta je proxy</a>.</p>`,
      },
      {
        h2: 'Tri koraka do prvog proxy servera',
        html: `<ol>
<li><strong>Izaberi državu.</strong> Pošto napraviš nalog samo uz email i lozinku, otvoriš novu listu i izabereš zemlju iz koje želiš da izgledaš da si.</li>
<li><strong>Kopiraj prijavu.</strong> Host, port, korisničko ime i lozinku nalepiš u pregledač ili program koji koristiš.</li>
<li><strong>Plati podatke koje koristiš.</strong> Računa se promet u gigabajtima (GB). Dok ne koristiš proxy, ništa se ne troši.</li>
</ol>
<p>Pošto proxy online radi preko običnih podešavanja, ne instaliraš poseban program. Proxy serveri su na kraju samo adrese iz izabrane države. Isti nalog služi za pregledač, telefon i alate koje kasnije možda budeš koristio.</p>`,
      },
      {
        h2: 'Kako se naplaćuje: po GB, bez pretplate',
        html: `<p>Ovde nema meseci ni paketa koji ističu. Dopuniš novčanik, a svaki iskorišćeni GB se skida sa njega. Kredit ne ističe, pa ga možeš potrošiti za nedelju dana ili za godinu.</p>
${facts([
  ['Dopuna kriptovalutom', `od ${C}`],
  ['Dopuna karticom', `od ${K}`],
  ['Prva dopuna', `dodatnih ${B} kredita`],
  ['Najniža cena po GB', `datacenter od ${D}, rezidencijalni od ${R}, mobilni od ${M}`],
])}
<p>To su najniže cene. Što je veća tvoja najveća pojedinačna dopuna, to je cena po GB niža, a jednom dostignuta cena se ne vraća nazad. Tabelu vidiš u nalogu posle prijave. Nema neograničenog paketa: svaki GB je plaćen i meri se.</p>`,
      },
      {
        h2: 'Tri vrste: rezidencijalni, mobilni i datacenter',
        html: `<p>Sve tri vrste žive u istom novčaniku, pa ne moraš da biraš unapred.</p>
<ul>
<li><a href="/sr/rezidencijalni-proxy">Rezidencijalni proxy</a> koristi adrese kućnih internet veza. Sajtovi ih doživljavaju kao običnog posetioca.</li>
<li><a href="/sr/mobilni-proxy">Mobilni proxy</a> koristi adrese mobilnih operatera (4G i 5G).</li>
<li><a href="/sr/proxy-datacenter">Proxy datacenter</a> koristi adrese servera u data centrima, uz najnižu cenu po GB.</li>
</ul>
<p>Hoćeš li novu adresu na svaki zahtev ili istu adresu neko vreme, biraš sam. Objašnjenje je u tekstu o <a href="/sr/promena-ip-adrese">promeni IP adrese</a>.</p>`,
      },
      {
        h2: 'Gde kupiti proxy i šta proveriti pre kupovine',
        html: `<p>Ako te zanima gde kupiti proxy, odgovor je jednostavan: ovde, uz nalog koji traži samo email i lozinku. Ne tražimo dokumenta, fotografiju ni broj telefona. Čuvamo email, broj GB po liniji i dopune, a ne sajtove koje posećuješ.</p>
<p>Ljudi ovu uslugu traže i na ćirilici, pa da se zna: reči купити прокси čitaju se kao kupiti proxy. Kupovina proxy servera kod nas znači samo dopunu novčanika. Proxy shop kakav ovde postoji nema korpu sa paketima, samo novčanik i liste.</p>
<p>Pre kupovine imaj u vidu tri stvari. Proxy ne šifruje saobraćaj. Radi samo u programu u kom je podešen. I sve adrese dolaze iz zajedničkog skupa, pa je tvoja prijava privatna, ali adresa nije samo tvoja. Pitanja možeš postaviti kroz tiket u nalogu, a odgovaramo na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je proxy server, najkraće?', a: 'Posrednik između tebe i sajta. Sajt vidi njegovu adresu, u državi koju izabereš, a ne tvoju.' },
      { q: 'Kako da kupim proxy ako ga nikad nisam koristio?', a: `Napravi nalog sa emailom i lozinkom, dopuni novčanik od ${C} kriptovalutom ili od ${K} karticom, izaberi državu i kopiraj prijavu u pregledač. Uputstvo je u tekstu o podešavanju.` },
      { q: 'Postoji li mesečna pretplata?', a: 'Ne. Plaća se po GB, ništa se ne obnavlja i kredit ne ističe.' },
      { q: 'Postoji li neograničen paket?', a: 'Ne. Svaki GB se meri i plaća, a cena po GB pada kako raste najveća pojedinačna dopuna.' },
      { q: 'Kako mogu da platim?', a: `Karticom (od ${K}) ili kriptovalutom (od ${C}). Novčanik se vodi u američkim dolarima, a prva dopuna dobija dodatnih ${B} kredita.` },
      { q: 'Da li dobijam adresu samo za sebe?', a: `Ne. Adrese dolaze iz zajedničkog skupa. Sesija može držati istu adresu do ${S} minuta, ali korisničko ime i lozinka su privatni.` },
      { q: 'Na kom jeziku mi odgovaraju na tiket?', a: 'Na engleskom. Tiketi se šalju iz naloga i odgovaraju ljudi.' },
    ],
  },
  {
    market: 'sr',
    slug: 'sta-je-proxy',
    group: 'guide-proxy',
    nav: 'Šta je proxy',
    keywords: ['proksi', 'proxy', 'proksi server', 'proksi serveri', 'šta je proxy', 'šta je proksi', 'šta je proxy server', 'прокси', 'прокси сервер', 'kako radi proxy', 'čemu služi proxy', 'što je proxy'],
    title: 'Proksi: šta je proxy i kako radi, jednostavno | CozyProxy',
    description: 'Proksi, objašnjen običnim rečima: šta je proxy, kako radi i čemu služi. Za one koji ga nikad nisu koristili, sa tri koraka od izbora države do plaćanja po GB.',
    h1: 'Proksi: šta je proxy, objašnjeno bez stručnih reči',
    lead: `Proksi ili proxy je posrednik na internetu. Ti ne ideš direktno na sajt, nego ga zamoliš da ode umesto tebe. Sajt tada vidi adresu posrednika, a ne tvoju. Ovaj tekst je za ljude koji ovu reč čuju prvi put.`,
    sections: [
      {
        h2: 'Šta je proxy u jednoj slici',
        html: `<p>Zamisli da ne možeš sam da uđeš u neku prodavnicu pa pošalješ prijatelja da kupi umesto tebe. Prodavac vidi prijatelja, ne tebe. Proxy radi isto: tvoj telefon ili računar pošalje zahtev proxy serveru, on ga prosledi sajtu, a odgovor vrati tebi.</p>
<p>Kad neko pita šta je proxy server, odgovor je: to je računar koji drugi računar koristi kao posrednika. Reči proksi server i proxy server znače isto, samo se drugačije pišu. Proksi serveri postoje u mnogo država, pa možeš izabrati iz koje države želiš da izgledaš da dolaziš.</p>
<p>Na ćirilici se reč piše прокси, a ceo izraz se piše прокси сервер.</p>`,
      },
      {
        h2: 'Šta je IP adresa i zašto je sajtovi vide',
        html: `<p>IP adresa je broj koji svaki uređaj dobije od svog internet provajdera. Bez nje sajt ne bi znao kome da pošalje stranicu. Zato je vidi svaki sajt koji otvoriš, a iz nje se vidi i otprilike u kojoj si državi.</p>
<p>Svoju trenutnu adresu možeš pogledati na stranici <a href="/sr/moja-ip-adresa">moja IP adresa</a>. Kad isti test otvoriš preko proxyja, vidiš adresu proxyja. Tako se proveri da li radi.</p>`,
      },
      {
        h2: 'Čemu služi proxy',
        html: `<p>Ljudi ga koriste iz običnih razloga:</p>
<ul>
<li>da vide kako sajt izgleda posetiocu iz druge države, na primer cene u nekoj prodavnici ili rezultate pretrage;</li>
<li>da jedan posao koji obavljaju mnogo puta (poređenje cena, provera oglasa) ne ide uvek sa iste adrese;</li>
<li>da razdvoje jednu aktivnost od ostalih, jer proxy menja adresu samo u programu u kome je podešen.</li>
</ul>
<p>Šta proxy ne radi, važno je znati: ne šifruje tvoj saobraćaj, ne menja otisak pregledača i ne važi za ostale programe na računaru.</p>`,
      },
      {
        h2: 'Kako radi proxy kod nas: tri koraka',
        html: `<ol>
<li><strong>Izaberi državu.</strong> Možeš i grad, tamo gde ga skup adresa pokriva.</li>
<li><strong>Kopiraj prijavu.</strong> To su host (adresa servera), port (broj ulaza), korisničko ime i lozinka. Upišeš ih u pregledač ili aplikaciju, kako je opisano u <a href="/sr/kako-podesiti-proxy">uputstvu za podešavanje</a>.</li>
<li><strong>Plati podatke koje koristiš.</strong> Računa se u gigabajtima (GB). Dopuna kriptovalutom je od ${C}, karticom od ${K}, a kredit ne ističe.</li>
</ol>
<p>Ako želiš da vidiš sve vrste i cene, otvori <a href="/sr/kupi-proxy">stranicu za kupovinu</a>.</p>`,
      },
      {
        h2: 'Tri vrste proksija i čega treba da se čuvaš',
        html: `<p>Postoje <a href="/sr/rezidencijalni-proxy">rezidencijalni</a> (adrese kućnih veza), <a href="/sr/mobilni-proxy">mobilni</a> (adrese mobilnih mreža) i <a href="/sr/proxy-datacenter">datacenter</a> (adrese servera) proxy. Razlika je u tome odakle adresa dolazi, a ne u tome kako ga podešavaš.</p>
<p>Reč proxy ima i druga značenja: u igricama je to taktika, a u programima za montažu videa to su manje kopije snimaka. Ovde se govori samo o proxyju za internet. Svaki GB je plaćen, nema neograničenog paketa, a tiketi se odgovaraju na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je proksi?', a: 'Posrednik koji umesto tebe otvara sajt. Sajt vidi njegovu adresu, ne tvoju.' },
      { q: 'Šta je proxy server?', a: 'Računar na internetu koji prosleđuje tvoje zahteve sajtovima i vraća ti odgovore. Ima svoju IP adresu, koju sajt vidi umesto tvoje.' },
      { q: 'Što je proxy?', a: 'Isto pitanje u hrvatskom obliku. Odgovor je isti: posrednik između tebe i sajta.' },
      { q: 'Čemu služi proxy običnom korisniku?', a: 'Da vidi sajt kako ga vidi posetilac iz druge države, i da odvoji jedan posao od ostalih, jer adresu menja samo u programu u kome je podešen.' },
      { q: 'Da li proxy šifruje moj saobraćaj?', a: 'Ne. Proxy menja samo adresu koju sajt vidi i važi samo za program u kome je podešen.' },
      { q: 'Koliko košta da probam?', a: `Dopuna je od ${C} kriptovalutom ili od ${K} karticom, a svaki GB se plaća. Kredit ne ističe, pa ništa ne propada ako ga ne potrošiš odjednom.` },
      { q: 'Da li moram da znam programiranje?', a: 'Ne. Treba ti samo da prekopiraš četiri podatka u podešavanja pregledača.' },
    ],
  },
  {
    market: 'sr',
    slug: 'kako-podesiti-proxy',
    group: 'setup',
    nav: 'Kako podesiti proxy',
    keywords: ['kako podesiti proxy', 'podesavanje proxy servera', 'proxy windows 10', 'proxy windows 11', 'proxy chrome', 'proxy firefox', 'kako podesiti proxy na telefonu', 'proxy na androidu', 'proxy na iphone'],
    title: 'Kako podesiti proxy: Windows, Android, iPhone | CozyProxy',
    description: 'Kako podesiti proxy korak po korak: gde se upisuju host, port, korisničko ime i lozinka u Windowsu, na Androidu, iPhoneu i u pregledaču.',
    h1: 'Kako podesiti proxy na računaru, telefonu i u pregledaču',
    lead: `Podešavanje proxyja svodi se na četiri polja. Naziv menija se razlikuje od verzije do verzije, ali polja su uvek ista. Ovde su opšti koraci za Windows, Android, iPhone i pregledač, napisani za nekoga ko to radi prvi put.`,
    sections: [
      {
        h2: 'Šta treba da imaš pre nego što počneš',
        html: `<p>Iz naloga kopiraš četiri podatka:</p>
<ul>
<li><strong>host</strong>: adresa proxy servera, niz slova ili brojeva;</li>
<li><strong>port</strong>: broj ulaza na toj adresi, prikazan pored svake linije;</li>
<li><strong>korisničko ime</strong> i <strong>lozinka</strong>: tvoja privatna prijava.</li>
</ul>
<p>Ako još nemaš nalog, vidi <a href="/sr/kupi-proxy">kako se kupuje proxy</a>. Za pregledač koristi HTTP port iste linije: Chrome i Firefox ne mogu da se prijave na SOCKS5 proxy lozinkom.</p>
<pre>host: (iz naloga)
port: (iz naloga)
korisnik: (iz naloga)
lozinka: (iz naloga)</pre>`,
      },
      {
        h2: 'Podešavanje proxy servera u Windowsu',
        html: `<p>Za proxy windows 10 i proxy windows 11 putanja je slična: Settings (Podešavanja), pa Network &amp; Internet, pa Proxy. Tu uključiš ručno podešavanje (Manual proxy setup), upišeš host u polje adrese, port u polje porta i sačuvaš.</p>
<p>Windows na tom ekranu ne traži korisničko ime i lozinku. Kad prvi put otvoriš sajt u pregledaču, iskoči prozor za prijavu: tu upišeš korisničko ime i lozinku. Imena menija se razlikuju između verzija, pa ako ne vidiš tačan naziv, traži reč Proxy u pretrazi podešavanja.</p>
<p>Ovo podešavanje je opšte za računar, pa ga koriste i drugi programi. Zato proxy chrome u Windowsu uglavnom koristi baš ovu postavku.</p>`,
      },
      {
        h2: 'Proxy u pregledaču: Chrome i Firefox',
        html: `<p>Chrome koristi sistemska podešavanja, pa za proxy chrome važi Windows postupak iz prethodnog dela. Firefox ima svoja podešavanja: Settings, General, na dnu Network Settings, zatim Manual proxy configuration. Tu upišeš host i port za HTTP proxy, a za proxy firefox ostavi štiklirano da se isti koristi i za HTTPS.</p>
<p>Pri prvom otvaranju sajta pregledač traži korisničko ime i lozinku. Možeš ih upisati i da ih zapamti. Kad završiš, otvori <a href="/sr/moja-ip-adresa">stranicu moja IP adresa</a>: ako piše adresa iz države koju si izabrao, proxy radi.</p>`,
      },
      {
        h2: 'Kako podesiti proxy na telefonu',
        html: `<p>Kod proxy na androidu otvori Wi-Fi mrežu na kojoj si, pa Izmeni (Modify network), Napredno (Advanced), pa Proxy i izaberi Ručno (Manual). Upiši host i port. Neke verzije Androida nemaju polja za korisničko ime i lozinku, pa se za to koristi aplikacija koja podržava prijavu.</p>
<p>Kod proxy na iphone idi na Settings, Wi-Fi, ikonica sa i pored tvoje mreže, pa Configure Proxy, pa Manual. Upiši server i port, uključi Authentication i upiši korisničko ime i lozinku.</p>
<p>Važno: to je proxy za jednu Wi-Fi mrežu. Kad pređeš na mobilni internet, ne važi. Opet, nazivi menija se razlikuju od telefona do telefona.</p>`,
      },
      {
        h2: 'Kako koristiti proxy posle podešavanja',
        html: `<p>Posle podešavanja nema ničega da se pritiska. Otvaraš sajtove kao i inače, a oni vide adresu proxyja. Ako želiš novu adresu na svaki zahtev ili istu neko vreme, to se bira na listi u nalogu, a objašnjeno je u tekstu o <a href="/sr/promena-ip-adrese">promeni IP adrese</a>.</p>
<p>Ako ništa ne radi, proveri tri stvari: da li je port iz naloga, da li su korisničko ime i lozinka bez razmaka i da li je na novčaniku ostalo kredita. Za pojmove vidi <a href="/sr/sta-je-proxy">šta je proxy</a>. Tiket pišeš iz naloga, a odgovor stiže na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Kako podesiti proxy ako nikad nisam?', a: 'Iz naloga kopiraj host, port, korisničko ime i lozinku, pa ih upiši u podešavanja proxyja u sistemu ili pregledaču. Zatim proveri adresu na stranici moja IP adresa.' },
      { q: 'Gde se upisuje korisničko ime i lozinka?', a: 'Najčešće u prozoru koji pregledač otvori pri prvom sajtu. Na iPhoneu postoji polje Authentication u samom podešavanju mreže.' },
      { q: 'Zašto u meniju ne vidim iste nazive?', a: 'Nazivi se razlikuju između verzija sistema i telefona. Traži reč Proxy, a polja su ista: host, port, korisničko ime, lozinka.' },
      { q: 'Važi li proxy na mobilnom internetu?', a: 'Proxy podešen za jednu Wi-Fi mrežu ne važi kad pređeš na mobilni internet.' },
      { q: 'Mogu li SOCKS5 u Chromeu i Firefoxu?', a: 'Ne sa lozinkom. U pregledaču koristi HTTP port iste linije.' },
      { q: 'Kako da znam da proxy radi?', a: 'Otvori stranicu moja IP adresa preko proxyja. Ako je adresa različita od tvoje i iz izabrane države, radi.' },
    ],
  },
  {
    market: 'sr',
    slug: 'rezidencijalni-proxy',
    group: 'residential',
    nav: 'Rezidencijalni proxy',
    pool: 'residential',
    keywords: ['rezidencijalni proxy', 'kupi rezidencijalni proxy', 'rezidencijalni proksi', 'rezidencijalni proxy srbija', 'residential proxy'],
    title: 'Rezidencijalni proxy: adrese kućnih veza po GB | CozyProxy',
    description: `Rezidencijalni proxy, ili residential proxy: adrese kućnih internet veza iz izabrane države, od ${R} po GB. Objašnjeno običnim rečima, plaćanje po GB.`,
    h1: 'Rezidencijalni proxy (residential proxy): šta je i kome treba',
    lead: `Rezidencijalni proxy koristi IP adrese kućnih internet veza, kakve imaju obični ljudi. Zato ga sajtovi tretiraju kao običnog posetioca. Ovde piše šta to znači, kako se koristi i koliko staje, bez stručnog jezika.`,
    sections: [
      {
        h2: 'Šta znači rezidencijalni',
        html: `<p>IP adresa je broj kojim te internet prepoznaje. Proxy je posrednik koji sajtu pokazuje svoju adresu umesto tvoje. Kod rezidencijalnog proksija ta adresa pripada kućnoj vezi, a ne serveru u data centru. Zato ljudi često kucaju i na engleskom: residential proxy.</p>
<p>Ako ti reč proxy još nije jasna, počni od teksta <a href="/sr/sta-je-proxy">šta je proxy</a>. Kad poznaješ osnovu, ostalo je lako.</p>`,
      },
      {
        h2: 'Kada se rezidencijalni proxy isplati',
        html: `<p>Isplati se kad treba da vidiš sajt onako kako ga vidi običan posetilac iz druge države: cene u prodavnici, rezultate pretrage, oglase. Takvi sajtovi često drugačije gledaju adrese servera nego kućne adrese.</p>
<p>Ako ti taj nivo nije potreban, jeftinija i jednostavnija je opcija <a href="/sr/proxy-datacenter">proxy datacenter</a>. Za adrese mobilnih operatera vidi <a href="/sr/mobilni-proxy">mobilni proxy</a>.</p>`,
      },
      {
        h2: 'Kako se koristi: tri koraka',
        html: `<ol>
<li><strong>Izaberi državu</strong>, a po potrebi i grad, jer rezidencijalni skup pokriva i gradove.</li>
<li><strong>Kopiraj prijavu</strong> (host, port, korisničko ime, lozinka) u pregledač ili aplikaciju. Gde se upisuje, piše u <a href="/sr/kako-podesiti-proxy">uputstvu za podešavanje</a>.</li>
<li><strong>Plati podatke koje koristiš.</strong> Svaki GB se plaća, bez pretplate.</li>
</ol>
<p>Možeš birati rotaciju (nova adresa na svaki zahtev) ili sesiju (ista adresa od 1 minuta do ${S} minuta). Oba režima koštaju isto i biraju se po listi.</p>`,
      },
      {
        h2: 'Cena rezidencijalnog proksija',
        html: `${facts([
  ['Najniža cena', `${R} po GB`],
  ['Dopuna kriptovalutom', `od ${C}`],
  ['Dopuna karticom', `od ${K}`],
  ['Kredit', 'ne ističe, nema pretplate'],
])}
<p>Cena po GB pada što je tvoja najveća pojedinačna dopuna veća. Dostignuta cena se ne vraća nazad. Ako želiš da kupi rezidencijalni proxy bez obaveze, dovoljna je prva mala dopuna, a prva dopuna dobija dodatnih ${B} kredita. Detalji su na <a href="/sr/kupi-proxy">stranici za kupovinu</a>.</p>`,
      },
      {
        h2: 'Rezidencijalni proxy Srbija i druge države',
        html: `<p>Ako te zanima rezidencijalni proxy srbija, pogledaj stranicu <a href="/sr/proxy-srbija">proxy Srbija</a>, gde su navedeni gradovi i primer računa. Ista usluga pokriva više od 180 država.</p>
<p>Imaj u vidu da proxy ne šifruje saobraćaj, da adrese dolaze iz zajedničkog skupa i da u malim mestima u datom trenutku može biti malo adresa. Nema neograničenog paketa, a tiketi se odgovaraju na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je rezidencijalni proxy običnim rečima?', a: 'Proxy čija adresa pripada kućnoj internet vezi. Sajt ga vidi kao običnog posetioca iz izabrane države.' },
      { q: 'Čime se razlikuje od proksija datacenter?', a: 'Adresa datacenter proksija pripada serveru, a rezidencijalnog kućnoj vezi. Datacenter je jeftiniji, rezidencijalni liči na običnog posetioca.' },
      { q: 'Koliko košta rezidencijalni proksi?', a: `Od ${R} po GB. Cena pada kako raste tvoja najveća pojedinačna dopuna.` },
      { q: 'Mogu li da izaberem grad?', a: 'Da, gde skup adresa pokriva grad. U malim mestima u datom trenutku može biti malo adresa.' },
      { q: 'Da li je adresa samo moja?', a: `Ne, adrese dolaze iz zajedničkog skupa. Sesija drži istu adresu do ${S} minuta, a prijava je privatna.` },
      { q: 'Kako mogu da platim?', a: `Karticom od ${K} ili kriptovalutom od ${C}.` },
    ],
  },
  {
    market: 'sr',
    slug: 'mobilni-proxy',
    group: 'mobile',
    nav: 'Mobilni proxy',
    pool: 'mobile',
    keywords: ['mobilni proxy', 'proxy 4g', 'kupi mobilni proxy', 'mobilni proksi', 'mobilni proxy srbija', 'mobile proxy'],
    title: 'Mobilni proxy: adrese 4G i 5G mreža po GB | CozyProxy',
    description: `Mobilni proxy, ili mobile proxy: adrese mobilnih operatera (4G, 5G) iz izabrane države, od ${M} po GB. Objašnjeno bez stručnih reči, plaćanje po GB.`,
    h1: 'Mobilni proxy (mobile proxy): šta je i kada ga uzeti',
    lead: `Mobilni proxy koristi adrese mobilnih mreža, onih koje dobija telefon kad nije na Wi-Fiju. Ovde je objašnjeno šta to znači, čime se razlikuje od ostalih vrsta i kako se koristi, za nekoga ko prvi put čuje za proxy.`,
    sections: [
      {
        h2: 'Šta je mobilni proxy',
        html: `<p>Proxy je posrednik: sajt vidi njegovu IP adresu (broj kojim te internet prepoznaje), a ne tvoju. Kod mobilnog proksija ta adresa pripada mobilnom operateru. Takve adrese koristi mnogo ljudi odjednom, pa ih sajtovi ne gledaju isto kao adrese servera.</p>
<p>Ljudi ovo ponekad traže kao proxy 4g ili kao mobilni proksi. Sve je to isto: posrednik sa adresom iz mobilne mreže. Osnove su u tekstu <a href="/sr/sta-je-proxy">šta je proxy</a>.</p>`,
      },
      {
        h2: 'Mobilni, rezidencijalni ili datacenter',
        html: `<ul>
<li>Mobilni (ovde si): adrese operatera, najviša cena po GB.</li>
<li><a href="/sr/rezidencijalni-proxy">Rezidencijalni</a>: adrese kućnih veza.</li>
<li><a href="/sr/proxy-datacenter">Datacenter</a>: adrese servera, najniža cena.</li>
</ul>
<p>Mobilni proxy ima smisla kad ti je baš takav posetilac potreban, na primer da vidiš sajt onako kako ga vidi neko sa telefona u drugoj državi. Za sve ostalo ne moraš da plaćaš višu cenu.</p>`,
      },
      {
        h2: 'Kako se koristi: tri koraka',
        html: `<ol>
<li><strong>Izaberi državu.</strong> Svi državni skupovi nemaju mobilne adrese, a u Srbiji ih ima.</li>
<li><strong>Kopiraj prijavu</strong> u pregledač ili aplikaciju, kao u <a href="/sr/kako-podesiti-proxy">uputstvu za podešavanje</a>.</li>
<li><strong>Plati podatke koje koristiš.</strong> Mobilni GB je skuplji od ostalih, pa je dobro da znaš koliko ti treba.</li>
</ol>
<p>Novu mobilnu liniju možeš otvoriti kad novčanik ima otprilike 1 GB mobilnog kredita. Rotacija daje novu adresu na svaki zahtev, a sesija drži istu do ${S} minuta.</p>`,
      },
      {
        h2: 'Cena i uslovi',
        html: `${facts([
  ['Najniža cena', `${M} po GB`],
  ['Dopuna kriptovalutom', `od ${C}`],
  ['Dopuna karticom', `od ${K}`],
  ['Prva dopuna', `dodatnih ${B} kredita`],
])}
<p>Ko želi da kupi mobilni proxy, otvara nalog samo uz email i lozinku. Cena po GB pada sa najvećom pojedinačnom dopunom, a kredit ne ističe. Pregled svih vrsta je na <a href="/sr/kupi-proxy">stranici za kupovinu</a>.</p>`,
      },
      {
        h2: 'Mobilni proxy Srbija i druge države',
        html: `<p>Mobilni proxy srbija postoji: pogledaj <a href="/sr/proxy-srbija">proxy Srbija</a> za gradove i primer računa. Ista usluga ima adrese u više od 180 država, ali mobilne ne u svakoj.</p>
<p>Moraš znati da proxy ne šifruje saobraćaj i da važi samo u programu u kome je podešen. Neograničenog paketa nema, a tiketi se odgovaraju na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je mobilni proxy?', a: 'Proxy čija adresa pripada mobilnom operateru (4G ili 5G). Sajt vidi adresu iz mobilne mreže izabrane države.' },
      { q: 'Zašto je mobilni GB skuplji?', a: `Mobilne adrese su najskuplje, pa cena kreće od ${M} po GB, uz ${R} za rezidencijalni i ${D} za datacenter.` },
      { q: 'Kad mogu da otvorim mobilnu liniju?', a: 'Kad novčanik ima otprilike 1 GB mobilnog kredita.' },
      { q: 'Postoje li mobilne adrese u svakoj državi?', a: 'Ne. Mobilni skup nema svaka država. Za Srbiju postoji.' },
      { q: 'Mogu li da držim istu adresu?', a: `Da, sesijom do ${S} minuta. Rotacija menja adresu na svaki zahtev.` },
      { q: 'Kako mogu da platim?', a: `Karticom od ${K} ili kriptovalutom od ${C}.` },
    ],
  },
  {
    market: 'sr',
    slug: 'proxy-datacenter',
    group: 'datacenter',
    nav: 'Proxy datacenter',
    pool: 'datacenter',
    keywords: ['proxy datacenter', 'brzi proxy', 'brzi proxy server', 'datacenter proxy'],
    title: 'Proxy datacenter: najniža cena po GB | CozyProxy',
    description: `Proxy datacenter, ili datacenter proxy: adrese servera, najniža cena po GB (od ${D}). Za one koji žele brzi proxy server po jednostavnom obračunu po GB.`,
    h1: 'Proxy datacenter: šta je, kome treba i koliko staje',
    lead: `Proxy datacenter koristi adrese servera, a ne kućnih ili mobilnih veza. To je najjeftinija vrsta po GB. Ovde je objašnjeno šta to znači i kad ima smisla, običnim jezikom.`,
    sections: [
      {
        h2: 'Šta je datacenter proxy',
        html: `<p>Data centar je velika hala sa serverima. Kod datacenter proksija adresa koju sajt vidi pripada jednom takvom serveru. To je isto što i datacenter proxy kako ga ljudi kucaju na engleskom.</p>
<p>IP adresa je broj kojim te internet prepoznaje, a proxy je posrednik koji sajtu pokazuje svoju adresu. Ako ti je to novo, prvo pročitaj <a href="/sr/sta-je-proxy">šta je proxy</a>.</p>`,
      },
      {
        h2: 'Brzi proxy i brzi proxy server: šta možemo da kažemo',
        html: `<p>Ljudi često traže brzi proxy ili brzi proxy server. Adrese servera su obično najjednostavnija vrsta, ali brzinu ne obećavamo: ona zavisi od sajta, od države i od tvoje veze. Nećemo navoditi brojke koje ne možemo da proverimo.</p>
<p>Datacenter pokrivanje po državama se menja i vidi se uživo kad napraviš listu, pa ne obećavamo skup za konkretnu državu.</p>`,
      },
      {
        h2: 'Kad izabrati datacenter, a kad nešto drugo',
        html: `<p>Datacenter je dobar izbor kad ti je cena po GB najvažnija, a sajt ne mari od kakve veze dolazi adresa. Kad sajt posebno gleda kućne adrese, bolji je <a href="/sr/rezidencijalni-proxy">rezidencijalni proxy</a>, a za adrese telefona <a href="/sr/mobilni-proxy">mobilni proxy</a>.</p>
<p>Sva tri rade preko istih podešavanja. Gde se upisuju host, port, korisničko ime i lozinka, piše u <a href="/sr/kako-podesiti-proxy">uputstvu za podešavanje</a>.</p>`,
      },
      {
        h2: 'Cena i kako se plaća',
        html: `${facts([
  ['Najniža cena', `${D} po GB`],
  ['Dopuna kriptovalutom', `od ${C}`],
  ['Dopuna karticom', `od ${K}`],
  ['Kredit', 'ne ističe, nema pretplate'],
])}
<p>Plaćaš samo GB koje potrošiš. Svaki GB je plaćen, bez neograničenog paketa. Što je tvoja najveća pojedinačna dopuna veća, cena po GB je niža, a dostignuta cena ostaje. Prva dopuna dobija dodatnih ${B} kredita.</p>`,
      },
      {
        h2: 'Kako se koristi',
        html: `<ol>
<li>Izaberi državu.</li>
<li>Kopiraj prijavu u pregledač ili program.</li>
<li>Plati GB koje potrošiš.</li>
</ol>
<p>Možeš birati rotaciju, sa novom adresom na svaki zahtev, ili sesiju, sa istom adresom do ${S} minuta. Razlika je objašnjena u tekstu o <a href="/sr/promena-ip-adrese">promeni IP adrese</a>. Pregled usluge je na <a href="/sr/kupi-proxy">stranici za kupovinu</a>. Tiketi se odgovaraju na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je proxy datacenter?', a: 'Proxy čija adresa pripada serveru u data centru, a ne kućnoj ili mobilnoj vezi.' },
      { q: 'Da li je datacenter proxy brz?', a: 'Brzinu ne obećavamo i ne navodimo brojke. Ona zavisi od sajta, države i tvoje veze.' },
      { q: 'Koliko staje?', a: `Od ${D} po GB, a cena pada sa najvećom pojedinačnom dopunom.` },
      { q: 'Mogu li da dobijem datacenter adresu iz tačno određene države?', a: 'Pokrivanje se menja i vidi se uživo kad napraviš listu, pa za konkretnu državu ne obećavamo ništa unapred.' },
      { q: 'Postoji li neograničeni paket?', a: 'Ne. Svaki GB se meri i plaća.' },
      { q: 'Kako mogu da platim?', a: `Karticom od ${K} ili kriptovalutom od ${C}.` },
    ],
  },
  {
    market: 'sr',
    slug: 'promena-ip-adrese',
    group: 'change-ip',
    nav: 'Promena IP adrese',
    keywords: ['promena ip adrese', 'kako promeniti ip adresu', 'promeni ip adresu', 'promena ip', 'rotirajući proxy', 'rotirajući proksi', 'kako sakriti ip adresu'],
    title: 'Promena IP adrese: kako je promeniti, korak po korak | CozyProxy',
    description: 'Promena IP adrese običnim rečima: šta se menja restartom rutera, mobilnim internetom i proxyjem, i kako rotirajući proxy daje novu adresu po zahtevu.',
    h1: 'Promena IP adrese: kako promeniti ip adresu',
    lead: `IP adresa je broj kojim te sajtovi prepoznaju. Ponekad želiš da se promeni. Ovde su poštena objašnjenja koje načine imaš, šta svaki od njih stvarno radi i kako to izgleda kad koristiš proxy.`,
    sections: [
      {
        h2: 'Kako promeniti ip adresu: tri načina',
        html: `<ol>
<li><strong>Restart rutera.</strong> Neki internet provajderi posle toga daju novu adresu, ali ne svi. Mnogi ti vrate istu. Ne možeš unapred znati.</li>
<li><strong>Mobilni internet.</strong> Kad isključiš Wi-Fi, telefon koristi adresu operatera. Ona se menja kad se veza ponovo uspostavi, a izabrati je ne možeš.</li>
<li><strong>Proxy.</strong> Sajt vidi adresu proxyja, iz države koju sam izabereš. To je jedini način da kažeš koju državu želiš.</li>
</ol>
<p>Ako reč proxy još nije jasna, vidi <a href="/sr/sta-je-proxy">šta je proxy</a>. Svoju trenutnu adresu možeš da pogledaš na stranici <a href="/sr/moja-ip-adresa">moja IP adresa</a>.</p>`,
      },
      {
        h2: 'Promeni IP adresu preko proxyja: rotacija ili sesija',
        html: `<p>Kad hoćeš da promeni ip adresu na zahtev, proxy ti daje dva režima:</p>
<ul>
<li><strong>Rotacija:</strong> svaki zahtev ide sa novom adresom. Tako radi rotirajući proxy. Pojam se piše i kao rotirajući proksi.</li>
<li><strong>Sesija (sticky):</strong> ista adresa se drži od 1 minuta do ${S} minuta, a posle toga se menja.</li>
</ul>
<p>Izbor je po listi i oba režima koštaju isto. Za slanje obrasca ili prijavu bolja je sesija, jer sajt ne vidi da se adresa menja usred posla. Za pregled većeg broja stranica odgovara rotacija.</p>`,
      },
      {
        h2: 'Promena IP kod nas: tri koraka',
        html: `<ol>
<li><strong>Izaberi državu</strong> iz koje želiš da izgledaš da dolaziš.</li>
<li><strong>Kopiraj prijavu</strong> (host, port, korisničko ime, lozinka) u pregledač ili aplikaciju, kako piše u <a href="/sr/kako-podesiti-proxy">uputstvu za podešavanje</a>.</li>
<li><strong>Plati GB koje potrošiš.</strong> Dopuna je od ${C} kriptovalutom ili od ${K} karticom.</li>
</ol>
<p>Promena IP ovde znači da sajt vidi drugu adresu, a ne da se menja adresa tvoje internet veze. Ostali programi na računaru ostaju kakvi jesu.</p>`,
      },
      {
        h2: 'Kako sakriti ip adresu i šta proxy ne radi',
        html: `<p>Ako te zanima kako sakriti ip adresu, proxy je sakriva od sajta tako što pokazuje svoju. Ali proxy ne šifruje saobraćaj, ne menja otisak pregledača i važi samo u programu u kome je podešen. Zato ne treba očekivati više nego što radi.</p>
<p>Adrese dolaze iz zajedničkog skupa, pa ti adresa nije posebno dodeljena. Prijava je privatna.</p>`,
      },
      {
        h2: 'Koju vrstu izabrati',
        html: `<p>Za kućne adrese je <a href="/sr/rezidencijalni-proxy">rezidencijalni proxy</a>, za mobilne <a href="/sr/mobilni-proxy">mobilni proxy</a>, a za najnižu cenu <a href="/sr/proxy-datacenter">proxy datacenter</a>. Svaki GB je plaćen, pa ništa ne troši dok proxy ne koristiš. Kupovina je opisana na <a href="/sr/kupi-proxy">stranici za kupovinu</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Kako promeniti ip adresu najjednostavnije?', a: 'Restart rutera ponekad pomogne, ali ne uvek. Proxy je pouzdaniji način da sajt vidi drugu adresu, iz izabrane države.' },
      { q: 'Da li restart rutera menja IP?', a: 'Samo ponekad. Zavisi od provajdera, a mnogi vrate istu adresu.' },
      { q: 'Šta je rotacija, a šta sesija?', a: `Rotacija daje novu adresu na svaki zahtev. Sesija drži istu adresu od 1 minuta do ${S} minuta.` },
      { q: 'Da li proxy sakriva IP adresu?', a: 'Sajt vidi adresu proxyja umesto tvoje. Proxy ne šifruje saobraćaj i važi samo u programu u kome je podešen.' },
      { q: 'Mogu li da biram državu?', a: 'Da, u svakoj vrsti proxyja biraš državu. Grad se bira kod rezidencijalnih adresa, gde ih skup pokriva.' },
      { q: 'Koliko staje promena adrese?', a: `Plaćaš GB koje potrošiš: od ${D} po GB za datacenter, od ${R} za rezidencijalni i od ${M} za mobilni.` },
    ],
  },
  {
    market: 'sr',
    slug: 'proxy-srbija',
    group: 'geo-rs',
    nav: 'Proxy Srbija',
    keywords: ['proxy srbija', 'srbija proxy', 'srpski proxy', 'srpski proksi', 'srpski proxy server', 'proxy ip srbija', 'proxy beograd'],
    title: 'Proxy Srbija: srpski proxy, 36 gradova | CozyProxy',
    description: `Proxy Srbija: srpske IP adrese, rezidencijalne i mobilne, u 36 gradova od Beograda do Niša. Plaćanje po GB od ${R}, nova adresa po zahtevu ili sesija.`,
    h1: 'Proxy Srbija: srpski proxy sa adresama iz 36 gradova',
    lead: `Proxy Srbija znači da sajt vidi adresu iz Srbije, a ne tvoju. To je korisno ako si van zemlje, a želiš da vidiš sajtove kako ih vidi kupac u Beogradu ili Nišu. Ovde je objašnjeno kako to ide, bez stručnog jezika.`,
    sections: [
      {
        h2: 'Zašto ljudi traže srpske IP adrese',
        html: `<p>Mnogi sajtovi prilagode sadržaj onome ko ih otvara. Cene i ponude na Gigatronu, oglasi na Kupujemprodaji i Halo oglasima, aukcije na Limundu i rezultati na google.rs mogu da izgledaju drugačije kad adresa nije iz Srbije.</p>
<p>Srpski proxy je jednostavno posrednik sa srpskom adresom. IP adresa je broj kojim te internet prepoznaje, a proxy je računar koji sajtu pokazuje svoju adresu. Ako ti je to novo, počni od teksta <a href="/sr/sta-je-proxy">šta je proxy</a>.</p>
<p>Pitanje proxy ip srbija ili srpski proxy server svodi se na isto: izabereš Srbiju kao državu i dobiješ adresu odatle.</p>`,
      },
      {
        h2: 'Rezidencijalne, rotirajuće i mobilne srpske adrese',
        html: `<p><a href="/sr/rezidencijalni-proxy">Rezidencijalne</a> adrese pripadaju kućnim vezama. Za srpski proksi ovo je uobičajen izbor kad sajt gleda ko ga posećuje. Mobilne adrese (4G i 5G) takođe postoje za Srbiju, pa vidi i <a href="/sr/mobilni-proxy">mobilni proxy</a>.</p>
<p>U Srbiji možeš birati rotaciju ili sesiju do ${S} minuta, oba po istoj ceni, pri pravljenju liste. Više o tome je u tekstu o <a href="/sr/promena-ip-adrese">promeni IP adrese</a>.</p>`,
      },
      {
        h2: 'Proxy Beograd i drugi gradovi',
        html: `<p>Gradovi se biraju u podešavanjima liste. Među njima su Beograd, Novi Sad, Niš, Kragujevac, Kraljevo, Užice i Sombor, a ima i delova Beograda kao što su Zemun i Novi Beograd. Ukupno je 36 gradova.</p>
<p>Ko traži proxy beograd, bira Beograd. U malim mestima u datom trenutku može biti malo adresa, pa je tamo bolje uzeti celu državu. Koliko tačno adresa grad ima, ne obećavamo.</p>`,
      },
      {
        h2: 'Primer računa',
        html: `<p>Recimo da pratiš cenu jednog uređaja na sajtu prodavnice u pet gradova. Uzmi 100 stranica po gradu i pretpostavku od oko 2 MB po stranici (stvarna veličina se razlikuje). To je 500 stranica, dakle oko 1 GB, a po najnižoj ceni ${R} za rezidencijalni GB to je oko ${R}.</p>
<p>Ako to ponoviš deset puta, potrošiš oko 10 GB, a račun je 10 × ${R} = $${tenGb}. Dopuna kriptovalutom od ${C} pokriva oko ${cryptoGb} GB po toj ceni, a prva dopuna dobija još ${B} kredita.</p>`,
      },
      {
        h2: 'Srpski proxy u brojkama',
        html: facts([
          ['Rezidencijalne adrese u Srbiji', rsPool || 'broj nije objavljen'],
          ['Gradova u izboru', '36'],
          ['Mobilne adrese (4G i 5G)', 'postoje'],
          ['Dopuna kriptovalutom', `od ${C}`],
          ['Dopuna karticom', `od ${K}`],
        ]) + `
<p>Prijava traži samo email i lozinku. Za sve vrste i korake vidi <a href="/sr/kupi-proxy">stranicu za kupovinu</a>, a za unos podataka <a href="/sr/kako-podesiti-proxy">uputstvo za podešavanje</a>. Tiketi se odgovaraju na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je proxy Srbija?', a: 'Proxy sa adresom iz Srbije. Sajt vidi srpsku adresu umesto tvoje.' },
      { q: 'Postoje li srpski mobilni proxyji?', a: 'Da, za Srbiju postoje mobilne adrese (4G i 5G).' },
      { q: 'Mogu li da izaberem grad?', a: 'Da, među 36 gradova su Beograd, Novi Sad, Niš i Kragujevac. U malim mestima može biti malo adresa.' },
      { q: 'Da li dobijam adresu samo za sebe?', a: `Ne, adrese su iz zajedničkog skupa. Sesija drži istu adresu do ${S} minuta.` },
      { q: 'Koliko staje srpski proxy?', a: `Rezidencijalni od ${R} po GB, a mobilni od ${M}. Svaki GB se plaća.` },
    ],
  },
  {
    market: 'sr',
    slug: 'moja-ip-adresa',
    group: 'my-ip',
    nav: 'Moja IP adresa',
    tool: 'my-ip',
    keywords: ['moja ip adresa', 'moj ip'],
    title: 'Moja IP adresa: šta je i zašto je sajtovi vide | CozyProxy',
    description: 'Moja IP adresa: okvir na vrhu pokazuje adresu koju sajtovi vide i državu. Šta je taj broj, zašto ga sajtovi vide i kako preko proxyja proveriš da radi.',
    h1: 'Moja IP adresa: šta je taj broj i zašto ga sajtovi vide',
    lead: `Okvir na vrhu ove stranice pokazuje adresu koju sajtovi vide upravo sada i državu kojoj pripada. To je tvoja IP adresa. Dole je objašnjeno šta znači, zašto je sajtovi vide i kako se preko proxyja proveri da li radi.`,
    sections: [
      {
        h2: 'Šta je IP adresa',
        html: `<p>IP adresa je broj koji dobije svaki uređaj na internetu, kao broj kuće u ulici. Kad otvoriš sajt, on mora da zna kome da pošalje stranicu, pa tvoju adresu vidi svaki sajt koji otvoriš. Zato je odgovor na pitanje moja ip adresa isti broj koji sajtovi već znaju.</p>
<p>Adresu ti obično dodeljuje internet provajder, a na mobilnom internetu operater. Kad se priključiš na drugu mrežu, adresa je druga.</p>`,
      },
      {
        h2: 'Moj IP: šta ti okvir pokazuje',
        html: `<p>Kad pitaš moj ip, odgovor je u okviru na vrhu: adresa i država. Ništa više ne prikazujemo, jer drugo ne možemo pouzdano da tvrdimo. Država u okviru je ono što sajtovi iz adrese zaključuju.</p>
<p>Dobro je znati da deljena kućna veza ili posao mogu imati istu adresu. Zato se adresa ne vezuje za jednog čoveka.</p>`,
      },
      {
        h2: 'Kako proveriti da proxy radi',
        html: `<p>Ovo je najjednostavniji test. Prvo zapamti adresu iz okvira. Zatim podesi proxy, kako piše u <a href="/sr/kako-podesiti-proxy">uputstvu za podešavanje</a>, i otvori ovu stranicu preko njega. Ako okvir sada pokazuje drugu adresu i državu koju si izabrao, proxy radi. Ako pokazuje staru, podešavanje nije primenjeno u tom programu.</p>
<p>Pojam proxy je opisan u tekstu <a href="/sr/sta-je-proxy">šta je proxy</a>. Ako želiš novu adresu na svaki zahtev ili istu neko vreme, vidi <a href="/sr/promena-ip-adrese">promenu IP adrese</a>.</p>`,
      },
      {
        h2: 'Kako do proxyja sa adresom iz druge države',
        html: `<p>Proxy je posrednik koji sajtu pokazuje svoju adresu. U nalogu biraš državu, kopiraš host, port, korisničko ime i lozinku i plaćaš GB koje potrošiš. Dopuna je od ${C} kriptovalutom ili od ${K} karticom, kredit ne ističe, a svaki GB je plaćen.</p>
<p>Vrste i cene su opisane na <a href="/sr/kupi-proxy">stranici za kupovinu</a>. Tiketi se odgovaraju na engleskom.</p>`,
      },
    ],
    faqs: [
      { q: 'Šta je moja IP adresa?', a: 'Broj koji tvoj uređaj dobija od internet provajdera ili mobilnog operatera i koji svaki sajt vidi kad ga otvoriš.' },
      { q: 'Zašto sajtovi vide moj IP?', a: 'Moraju da znaju kome da pošalju stranicu. Bez adrese ne bi mogli da odgovore.' },
      { q: 'Šta okvir na stranici prikazuje?', a: 'Adresu koju sajtovi trenutno vide i državu. Ništa više ne prikazuje.' },
      { q: 'Kako da proverim da li proxy radi?', a: 'Otvori ovu stranicu preko proxyja. Ako je adresa druga i iz izabrane države, proxy radi.' },
      { q: 'Zašto se adresa menja?', a: 'Dobija se od provajdera ili operatera i menja se kad se veza ponovo uspostavi ili kad pređeš na drugu mrežu.' },
    ],
  },
]
