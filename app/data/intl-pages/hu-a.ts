/**
 * Hungarian pages for CozyProxy, part A (2026-12-06): buying, what a proxy is,
 * what an IP address is, the own-IP lookup page, changing the IP address,
 * setup, the three pools and Hungary. Figures come from hu-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, facts, over } from './hu-util'

/** price of n GB at a per-GB price written like "$0.99" */
const amt = (p: string, n: number) => `$${(parseFloat(p.replace('$', '')) * n).toFixed(2)}`

export const HU_A: IntlPage[] = [
  {
    market: 'hu',
    slug: 'proxy-vasarlas',
    group: 'home',
    nav: 'Proxy vásárlás',
    pool: 'datacenter',
    keywords: ['proxy szerver', 'proxy server', 'proxy', 'proxyszerver', 'anonim proxy', 'proxy vásárlás', 'proxy árak', 'proxy szolgáltató', 'proxy gb-onként'],
    title: 'Proxy szerver vásárlás: ország, GB-ra fizetve | CozyProxy',
    description: `Proxy szerver vásárlás három lépésben: válassz országot, másold be a belépést, és csak az elhasznált GB-ért fizess. Kártyával vagy kriptóval, ${D}/GB-tól.`,
    h1: 'Proxy szerver vásárlás: válassz országot, fizess az elhasznált adatért',
    lead: `Ha még sosem használtál proxyt, ez az oldal neked szól. A proxy egy közvetítő: a böngésződ vagy az alkalmazásod nem közvetlenül, hanem rajta keresztül lép az oldalakra, így az oldal a proxy címét látja, nem a tiédet. Nálunk három lépés az egész: országot választasz, a kapott belépést bemásolod, és az elhasznált adatmennyiségért fizetsz.`,
    sections: [
      {
        h2: 'Mit kapsz, ha proxy szervert veszel',
        html: `<p>A proxy szerver nem egy gép, amit te bérelsz. Egy cím, amelyen keresztül kimész az internetre, és amelyet a meglátogatott oldal lát. Mi egy nagy címkészletet adunk: több mint 26 millió IP-cím, több mint 180 országban. Te csak azt mondod meg, melyik országból szeretnél érkezni.</p>
<p>A belépés négy adatból áll: cím, port, felhasználónév és jelszó. Ezt egyszer beírod a böngészőbe vagy az alkalmazásba, utána minden forgalma a proxyn megy át. A pontos lépéseket a <a href="/hu/proxy-beallitas">proxy beállítás</a> oldalon találod.</p>
<p>Ha az alapfogalmak hiányoznak, olvasd el előbb, <a href="/hu/mi-az-a-proxy">mi az a proxy</a>, hétköznapi szavakkal. Az <a href="/hu/ip-cim-mi-az">IP-cím</a> oldala pedig azt magyarázza el, mit lát rólad egy weboldal.</p>`,
      },
      {
        h2: 'Három fajta proxy, egy egyenleg',
        html: `<ul>
<li><strong><a href="/hu/rezidens-proxy">Rezidens proxy</a></strong>: otthoni kapcsolatok címei. ${R}/GB-tól.</li>
<li><strong><a href="/hu/mobil-proxy">Mobil proxy</a></strong>: 4G és 5G mobilhálózatok címei. ${M}/GB-tól.</li>
<li><strong><a href="/hu/datacenter-proxy">Datacenter proxy</a></strong>: szerverközpontok címei. ${D}/GB-tól.</li>
</ul>
<p>A kezdő árak a legalacsonyabb díjak. A GB-ár a feltöltés nagyságával csökken, és az elért díj később nem megy vissza. A teljes táblát a regisztráció után látod, a fiókban.</p>
<p>Mindhárom fajta ugyanabból az egyenlegből fogy, ezért bármikor válthatsz közöttük, újabb szerződés nélkül.</p>`,
      },
      {
        h2: 'Proxy árak: gb-onként fizetsz',
        html: `<p>Nálunk a proxy gb-onként fizetve érhető el. A proxy vásárlás nálunk nem havidíjról szól. Nincs előfizetés, semmi sem újul meg magától, és a jóváírt összeg nem jár le. Egy GB adat egy GB adat: amit elhasználsz, azt számoljuk el, a többi az egyenlegeden marad.</p>
<p>Fontos, hogy nincs korlátlan csomag. Minden GB mért, és ezt előre tudod. A proxy árak ezért egyszerűen követhetők: a tiéd az egyenleg, a fogyasztást a fiókban látod.</p>
<p>Hogyan fizethetsz: kriptóval minden feltöltésnél ${C}-tól, bankkártyával ${K}-tól (3-D Secure védelemmel). Az első feltöltés ${B} extra jóváírást kap. Elfogadott coinok: Bitcoin, Monero, USDT (TRC20 vagy ERC20), Ethereum, Litecoin, USDC és Solana. Az egyenleg amerikai dollárban van vezetve.</p>`,
      },
      {
        h2: 'Anonim proxy: mit jelent és mit nem',
        html: `<p>Az anonim proxy azt jelenti nálunk, hogy a regisztrációhoz csak e-mail-cím és jelszó kell: nincs személyi igazolvány, szelfi vagy telefonszám. A felhasználónév és a jelszó csak a tiéd. A címek viszont közös készletből jönnek, nem egyetlen embernek tartjuk fenn őket.</p>
<p>Egy proxy nem titkosít, és nem változtatja meg a böngésződ ujjlenyomatát. Csak abban a programban működik, amelyben beállítottad. Ha ez számodra fontos, a <a href="/hu/ip-cim-megvaltoztatasa">IP-cím megváltoztatása</a> oldalon részletesen leírjuk a határait.</p>
<p>Mit tárolunk: az e-mail-címet, a vonalanként elhasznált GB-ot és a feltöltéseket. Azt nem, hogy mely oldalakat nyitottad meg, és mi volt a tartalmuk.</p>`,
      },
      {
        h2: 'Egy proxy szolgáltató, amely az API-t és az újraeladást is adja',
        html: `<p>Mint proxy szolgáltató minden vonalat HTTP, HTTPS és SOCKS5 protokollon is megnyitunk, felhasználónévvel és jelszóval. Nincs IP-engedélyezési lista, és az egyidejű kapcsolatok száma nincs korlátozva. Amit a felületen megtehetsz, azt az API-n át is megteheted, és van viszonteladói program is.</p>
<p>Ha a "proxy server" kifejezést angolul írod be a keresőbe, ugyanide érkezel: ez ugyanaz a szolgáltatás, csak angol írásmóddal. Az "proxyszerver" egybeírt alak is ugyanazt jelenti.</p>
<p>Támogatás: a jegyeket a fiókból küldheted, emberek válaszolnak rá, angolul.</p>`,
      },
    ],
    faqs: [
      { q: 'Mennyibe kerül a proxy szerver?', a: `A rezidens proxy ${R}/GB-tól, a mobil ${M}/GB-tól, a datacenter ${D}/GB-tól indul. A GB-ár a feltöltés nagyságával csökken. A teljes tábla a regisztráció után látható.` },
      { q: 'Van havidíj vagy előfizetés?', a: 'Nincs. Gb-onként fizetsz, a feltöltött összeg nem jár le, és semmi sem újul meg magától.' },
      { q: 'Hogyan fizethetek?', a: `Kriptóval ${C}-tól minden feltöltésnél, bankkártyával ${K}-tól. Más fizetési mód nincs.` },
      { q: 'Kell személyes adat a regisztrációhoz?', a: 'Csak e-mail-cím és jelszó. Nem kérünk igazolványt, szelfit vagy telefonszámot.' },
      { q: 'Az anonim proxy titkosít is?', a: 'Nem. A proxy a látható címet cseréli le az általad beállított programban, titkosítást nem ad. Nem VPN.' },
      { q: 'Mennyi ideig tart egy proxy cím?', a: `Forgó módban minden kérés új címet kap. Tapadó munkamenetben ugyanaz a cím 1 perctől ${S} percig marad.` },
    ],
  },
  {
    market: 'hu',
    slug: 'mi-az-a-proxy',
    group: 'guide-proxy',
    nav: 'Mi az a proxy',
    keywords: ['proxy jelentése', 'mi az a proxy', 'mi a proxy', 'proxy szerver jelentése', 'mi az a proxy szerver', 'proxy mit jelent', 'proxy szerver használata', 'mire jó a proxy', 'proxy szerver mire jó', 'proxy vagy vpn', 'proxy és vpn különbség'],
    title: 'Proxy jelentése: mi az a proxy egyszerűen | CozyProxy',
    description: `Proxy jelentése hétköznapi szavakkal: mi az a proxy, mire jó, miben más, mint a VPN, és hogyan lehet elkezdeni három lépésben, GB-onkénti fizetéssel.`,
    h1: 'Proxy jelentése: mi az a proxy, egyszerűen',
    lead: `A proxy jelentése: közvetítő. A böngésződ vagy az alkalmazásod nem közvetlenül kér le egy oldalt, hanem előbb a proxyhoz fordul, és az kéri le helyette. Az oldal így a proxy címét látja, nem a tiédet. Ennyi az alapja, a többi már csak részlet.`,
    sections: [
      {
        h2: 'Mi az a proxy, hasonlattal',
        html: `<p>Képzeld el, hogy levelet küldesz, de nem a saját címedet írod a feladóhoz, hanem egy közvetítő irodáét. A válasz oda érkezik, és onnan jut el hozzád. A címzett csak az iroda címét ismeri. Pontosan így működik a proxy az interneten.</p>
<p>Ha tudni szeretnéd, mi az a proxy szerver, akkor ez egy gép vagy cím, amely ezt a közvetítést végzi. A proxy szerver jelentése tehát nem varázslat: egy másik hely, ahonnan a kérésed elindul. Az <a href="/hu/ip-cim-mi-az">IP-cím</a> oldalon megtudhatod, mit jelent a "cím" ebben a mondatban.</p>
<p>Ha a "proxy mit jelent" kérdés a nyelvhasználatot érinti: a szó angol, és közvetítőt, megbízottat jelent. A hálózatokban a fenti közvetítő gépet nevezik így.</p>`,
      },
      {
        h2: 'Mire jó a proxy',
        html: `<p>A hétköznapokban három okból használnak proxyt:</p>
<ul>
<li>Meg akarod nézni, hogyan jelenik meg egy oldal egy másik országban, például árakat vagy hirdetéseket nézel.</li>
<li>Több fiókot vagy eszközt kezelsz, és mindegyiknek más címet szeretnél.</li>
<li>Nem akarod, hogy az oldal a saját otthoni címedet lássa.</li>
</ul>
<p>Ha a proxy szerver mire jó kérdés érdekel, a válasz mindig ugyanaz: a látható címet cseréli le. Semmi többet nem ígér. Nem gyorsítja fel a netet, és nem titkosítja a forgalmat.</p>
<p>A proxy szerver használata a gyakorlatban egy beállítás a böngészőben vagy az alkalmazásban. Hogyan kell, azt a <a href="/hu/proxy-beallitas">proxy beállítás</a> oldal mutatja meg lépésről lépésre.</p>`,
      },
      {
        h2: 'Proxy vagy VPN: a különbség egyszerűen',
        html: `<p>Sokan keresik, hogy proxy vagy VPN a jobb. A proxy és VPN különbség röviden ez:</p>
<ul>
<li>A proxy csak abban a programban működik, amelyben beállítod. A többi program a saját címedet használja tovább.</li>
<li>A VPN az egész eszköz forgalmát átviszi, és titkosít is.</li>
<li>A proxy nem titkosít. Cserébe tetszőleges országot és címfajtát lehet vele választani, programonként.</li>
</ul>
<p>Mi proxyt adunk, nem VPN-t. Mit lehet még változtatni vele, azt az <a href="/hu/ip-cim-megvaltoztatasa">IP-cím megváltoztatása</a> oldalon írjuk le.</p>`,
      },
      {
        h2: 'Így indulsz el nálunk három lépésben',
        html: `<ol>
<li>Válassz országot, és hogy rezidens, mobil vagy datacenter címet szeretnél.</li>
<li>Másold be a kapott belépést (cím, port, felhasználónév, jelszó) a böngészőbe vagy az alkalmazásba.</li>
<li>Fizess az elhasznált adatért: az egyenlegből GB-onként fogy.</li>
</ol>
<p>Az árak ${D}/GB-tól indulnak, kriptós feltöltés ${C}-tól, kártyás ${K}-tól. A vásárlás részleteit a <a href="/hu/proxy-vasarlas">proxy vásárlás</a> oldalon olvashatod. Nincs előfizetés, és az egyenleg nem jár le.</p>`,
      },
    ],
    faqs: [
      { q: 'Mi a proxy a legrövidebb válaszban?', a: 'Egy közvetítő, amelyen keresztül a böngésződ vagy az alkalmazásod eléri az oldalakat. Az oldal a proxy címét látja.' },
      { q: 'A proxy ugyanaz, mint a VPN?', a: 'Nem. A proxy csak abban a programban működik, amelyben beállítottad, és nem titkosít. A VPN az egész eszközt átviszi, és titkosít.' },
      { q: 'Kell hozzá különleges tudás?', a: 'Nem. Négy adatot kell bemásolnod: cím, port, felhasználónév, jelszó. Az útmutatónk lépésről lépésre végigvezet.' },
      { q: 'Titkosítja a forgalmamat a proxy?', a: 'Nem. A proxy csak a látható címet cseréli le, és csak abban a programban, amelyben beállítottad.' },
      { q: 'Mennyibe kerül kipróbálni?', a: `Az első feltöltés kriptóval ${C}-tól, kártyával ${K}-tól indul, és ${B} extra jóváírást kap. Az árak ${D}/GB-tól kezdődnek.` },
    ],
  },
  {
    market: 'hu',
    slug: 'ip-cim-mi-az',
    group: 'guide-ip',
    nav: 'IP-cím: mi az',
    keywords: ['ip cím', 'hol található az ip cím', 'mi az az ip cím', 'ip cím mit jelent'],
    title: 'IP cím: mi az az IP cím és mit jelent | CozyProxy',
    description: `IP cím egyszerűen: mi az az IP cím, mit jelent a számsor, hol található, és miért látja minden oldal, ahová belépsz. Magyarázat hétköznapi szavakkal.`,
    h1: 'IP cím: mi az az IP cím, és mit árul el rólad',
    lead: `Az IP cím egy számsor, amely megmondja a hálózaton, hova kell küldeni a választ. Olyan, mint egy házszám: nélküle az oldal nem tudná, hová küldje a képet és a szöveget, amit kértél. Ezen az oldalon azt magyarázzuk el, mi ez, és mire jó.`,
    sections: [
      {
        h2: 'Mi az az IP cím',
        html: `<p>Minden eszköz, amely az internetre kapcsolódik, kap egy címet. Ez négy, ponttal elválasztott számból áll, például 203.0.113.25. A számok és a ponttal tagolt forma csupán a leírás módja. Azt jelenti: itt van az a kapcsolat, ahová a választ kérik.</p>
<p>Ha az "ip cím mit jelent" kérdésre egy mondat a válasz: azonosító, amellyel a hálózat megtalál téged. Nem a nevedet jelenti, és nem egyenlő egy személlyel. Egy kapcsolathoz tartozik.</p>
<p>A cím nem mindig a tiéd marad. Az internetszolgáltatód más időpontban más címet adhat, és otthon az egész lakás közös címet használhat a routeren át.</p>`,
      },
      {
        h2: 'Hol található az IP cím',
        html: `<p>Kétféle címről beszélhetünk. A belső cím a routeren belül azonosítja a gépet, ezt a készülék hálózati beállításaiban látod. A külső cím az, amelyet a weboldalak látnak, és amely a routeren kívülről érkezik.</p>
<p>Ha azt keresed, hol található az IP cím, amelyet az oldalak látnak, a legegyszerűbb, ha megnézed. Erre szolgál a <a href="/hu/mi-az-ip-cimem">mi az IP címem</a> oldal, amely megmutatja az éppen látott címet.</p>
<p>A belső címet a telefon és a számítógép hálózati részletei között találod, a külsőt pedig csak kívülről lehet megnézni, mert nem a készüléked tudja, hanem a hálózat.</p>`,
      },
      {
        h2: 'Mit lát az oldal az IP címedből',
        html: `<p>Minden oldal látja a címedet, mert enélkül nem tudna válaszolni. A címből durván következtetni lehet arra, melyik országban van a kapcsolat. A hirdetések, az árak és a nyelv gyakran ettől függően változnak.</p>
<p>Fontos, hogy a cím nem árul el mindent: nem tartalmazza a nevedet, a jelszavaidat vagy a fájljaidat. Csak azt mondja meg, honnan érkezik a kérés.</p>
<p>Itt kapcsolódik a témához a proxy. A <a href="/hu/mi-az-a-proxy">proxy</a> közvetítőként a saját címét adja át az oldalnak, az eredetit nem. Hogyan változik ettől a helyzet, azt az <a href="/hu/ip-cim-megvaltoztatasa">IP-cím megváltoztatása</a> oldalon találod.</p>`,
      },
      {
        h2: 'Miért tudhat fontos lenni a cím országa',
        html: `<p>Sok webáruház, hirdetés és keresési találat attól függ, honnan érkezel. Ha egy magyarországi vásárló szemével akarod látni az oldalt, magyarországi címre van szükséged, amit egy proxy megad. Erről szól a <a href="/hu/magyar-proxy">magyar proxy</a> oldal.</p>
<p>Ha csak kíváncsi vagy, és nincs szükséged semmire, annyi elég, hogy tudod: a cím az a pont, ahol a válaszra várnak.</p>`,
      },
    ],
    faqs: [
      { q: 'Mi az az IP cím egy mondatban?', a: 'Egy számsor, amely azonosítja a hálózati kapcsolatodat, hogy az oldalak tudják, hová küldjék a választ.' },
      { q: 'Ki látja az IP címemet?', a: 'Minden oldal és szolgáltatás, amelyhez csatlakozol, mert enélkül nem tudna neked válaszolni.' },
      { q: 'Az IP cím megmondja a nevemet?', a: 'Nem. Egy kapcsolathoz tartozik, nem egy személyhez, és a névnek nincs benne nyoma.' },
      { q: 'Mindig ugyanaz marad a címem?', a: 'Nem feltétlenül. A szolgáltató időnként másik címet adhat, és otthon a készülékek közös külső címet használnak.' },
      { q: 'Megváltoztatható az oldalak által látott cím?', a: 'Igen, egy proxy azon a programon belül kicseréli. A részleteket az IP-cím megváltoztatásáról szóló oldalunkon írjuk le.' },
    ],
  },
  {
    market: 'hu',
    slug: 'mi-az-ip-cimem',
    group: 'my-ip',
    nav: 'Mi az IP címem',
    tool: 'my-ip',
    keywords: ['ip címem', 'mi az ip címem', 'ip cím keresés', 'ip cím lekérdezés', 'ip cím lekérdező', 'saját ip cím', 'telefon ip cím lekérése', 'saját ip cím lekérdezés'],
    title: 'Mi az IP címem: saját IP cím lekérdezés | CozyProxy',
    description: `Mi az IP címem? Az oldal tetején azonnal látod az IP címedet és az országot, amelyet a weboldalak most látnak. Rövid magyarázat arról, mit jelent.`,
    h1: 'Mi az IP címem: saját IP cím lekérdezés most',
    lead: `A fenti mezőben az IP címed és az országod látszik, ahogyan a weboldalak most látják. Ez a saját IP cím lekérdezés egy pillantás alatt megvan: nem kell hozzá semmit beírnod. Lent elmagyarázzuk, mit jelent az a szám, és miért változhat.`,
    sections: [
      {
        h2: 'Mit mutat az IP címem mező',
        html: `<p>A mező két dolgot mutat: a címet és az országot. Más nem szerepel benne. Nem ad várost, szolgáltatót vagy tulajdonost, és nem nézi meg, ki áll mögötte.</p>
<p>Az IP címem az a külső cím, amelyet egy oldal lát, amikor megnyitod. Ez nem feltétlenül az, ami a készülékeden a hálózati beállításokban áll. Ha mélyebben érdekel, mi ez a számsor, olvasd el az <a href="/hu/ip-cim-mi-az">IP cím magyarázatát</a>.</p>`,
      },
      {
        h2: 'Ip cím keresés: mit érdemes tudni',
        html: `<p>Sokan azt gépelik be, hogy ip cím keresés vagy ip cím lekérdező. Itt a saját címedet kapod meg, nem tudsz vele más címet megkeresni. Ha valaki más címét szeretnéd megnézni, ez az eszköz nem erre való.</p>
<p>A saját ip cím lekérdezés akkor hasznos, ha ellenőrizni szeretnéd, mit lát az oldal. Például mielőtt proxyt állítasz be, megnézed a kiinduló címet, utána pedig összeveted.</p>
<p>Telefonon is ugyanígy megy: ha a telefon ip cím lekérése a cél, nyisd meg ezt az oldalt a telefon böngészőjében. A mező azt a címet mutatja, amelyen a telefonod éppen kimegy a hálózatra, mobiladatról vagy wifiről.</p>`,
      },
      {
        h2: 'Miért látja minden oldal ezt a címet',
        html: `<p>Egy weboldal a címed nélkül nem tudna válaszolni. A cím a kérés része, ezért nem lehet elrejteni, csak kicserélni. Az oldal ebből általában az országot tudja kikövetkeztetni.</p>
<p>Ennél többet a szám önmagában nem mond. Nem ismeri a nevedet, és nem látja, mit csinálsz más oldalakon.</p>`,
      },
      {
        h2: 'Mi történik, ha proxyn keresztül nyitod meg',
        html: `<p>Próbáld ki: állíts be egy proxyt a böngésződben, és nyisd meg újra ezt az oldalt. A mező ekkor a proxy címét és országát mutatja, nem a tiédet. Ez a legegyszerűbb bizonyíték arra, hogy a beállítás működik.</p>
<p>Forgó proxynál minden kérés új címet kaphat, ezért frissítés után más számot láthatsz. Tapadó munkamenetnél ugyanaz a cím marad 1 perctől ${S} percig.</p>
<p>A beállítás lépéseit a <a href="/hu/proxy-beallitas">proxy beállítás</a> oldalon találod. Ha azt szeretnéd megérteni, hogyan működik a közvetítés, olvasd el a <a href="/hu/mi-az-a-proxy">proxy jelentése</a> oldalt. A cserét pedig az <a href="/hu/ip-cim-megvaltoztatasa">IP-cím megváltoztatása</a> írja le.</p>`,
      },
    ],
    faqs: [
      { q: 'Mit mutat a mező az oldal tetején?', a: 'Az IP címedet és az országodat, ahogyan a weboldalak most látják. Mást nem mutat.' },
      { q: 'Megmutatja a városomat vagy a szolgáltatómat?', a: 'Nem. A mező csak a címet és az országot adja meg.' },
      { q: 'Használhatom más IP címének keresésére?', a: 'Nem. Ez a saját címed lekérdezése: azt mutatja, amelyet a böngésződ most használ.' },
      { q: 'Miért más a cím, ha proxyn keresztül nyitom meg?', a: 'Mert az oldal ekkor a proxy címét látja. A mező ezt mutatja, ezért a beállítás ellenőrzésére jó.' },
      { q: 'Változhat a címem magától?', a: 'Igen. A szolgáltatód időnként másik címet adhat, forgó proxynál pedig minden kérés új címet kaphat.' },
    ],
  },
  {
    market: 'hu',
    slug: 'ip-cim-megvaltoztatasa',
    group: 'change-ip',
    nav: 'IP cím megváltoztatása',
    pool: 'residential',
    keywords: ['ip cím megváltoztatása', 'ip cím elrejtése', 'ip cím változtatás', 'ip cím csere', 'ip cím változtató', 'rotating proxy', 'forgó proxy', 'ip cím váltó'],
    title: 'IP cím megváltoztatása proxyval, egyszerűen | CozyProxy',
    description: `IP cím megváltoztatása proxyval: a böngésződ vagy alkalmazásod új címet használ, forgó proxynál minden kérésnél másikat. Nem VPN, GB-onként fizetsz.`,
    h1: 'IP cím megváltoztatása: új cím a böngészőnek vagy az alkalmazásnak',
    lead: `Az IP cím megváltoztatása proxyval azt jelenti, hogy az oldalak nem a saját címedet látják, hanem a proxyét. Ez csak abban a böngészőben vagy alkalmazásban érvényes, ahol a proxyt beállítod. Forgó proxynál ráadásul minden kérés új címet kap.`,
    sections: [
      {
        h2: 'Hogyan működik az IP cím változtatás',
        html: `<p>Alapból a böngésződ a saját kapcsolatod címén lép ki. Ha proxyt állítasz be, a kérés előbb a proxyhoz megy, és onnan indul tovább. Az oldal a proxy címét látja. Ez az IP cím csere lényege.</p>
<p>Hogy mi az IP-cím, az <a href="/hu/ip-cim-mi-az">IP cím oldalán</a> olvasható. Ha látni szeretnéd a változást, nyisd meg a <a href="/hu/mi-az-ip-cimem">mi az IP címem</a> oldalt előtte és utána.</p>
<p>Egy ip cím váltó vagy ip cím változtató eszközt keresel? Ez a proxy az: a belépés ugyanaz marad, és a listában másik országot vagy másik címet kérhetsz.</p>`,
      },
      {
        h2: 'Forgó proxy: minden kérésnél új cím',
        html: `<p>A forgó proxy, angolul rotating proxy, minden kérésnél másik címet ad. Ha egy oldalt százszor kérsz le, százféle címről érkezik a kérés. Ez hasznos, ha sok lekérdezést végzel, és nem akarod, hogy mind egy címről látszódjon.</p>
<p>Ha mégis egyben maradó címre van szükséged, a tapadó munkamenet 1 perctől ${S} percig tartja ugyanazt a címet. Mindkettő ugyanannyiba kerül, és listánként választod ki.</p>
<p>A címek közös készletből jönnek. Nem ígérünk olyan címet, amely csak a tiéd, és nem is fix: ezt nem adjuk.</p>`,
      },
      {
        h2: 'IP cím elrejtése: mit tud és mit nem',
        html: `<p>Az IP cím elrejtése azt jelenti, hogy az oldal a proxy címét látja, a tiédet nem. Ez nem teljes titkosság. A proxy nem titkosít, a böngésző ujjlenyomatát sem változtatja meg, és csak az adott programban működik.</p>
<p>Ez nem VPN. A VPN az egész eszközt átviszi, a proxy csak azt a programot, amelybe beírod. A különbséget a <a href="/hu/mi-az-a-proxy">mi az a proxy</a> oldalon részletesen leírjuk.</p>
<p>Nem ígérünk semmit arra, hogy egy adott oldal hogyan reagál: az oldalak maguk döntik el, mit mutatnak.</p>`,
      },
      {
        h2: 'Hogyan állítsd be',
        html: `<ol>
<li>Válassz országot, és rezidens címet (otthoni kapcsolatok) ${R}/GB-tól.</li>
<li>Másold be a kapott belépést a böngésződbe: <a href="/hu/proxy-beallitas">proxy beállítás</a>.</li>
<li>Fizess az elhasznált adatért, egyenlegből, GB-onként.</li>
</ol>
<p>Ha rezidens címre van szükséged, a <a href="/hu/rezidens-proxy">rezidens proxy</a> oldal részletezi a fajtát.</p>`,
      },
    ],
    faqs: [
      { q: 'Hogyan változtathatom meg az IP címemet?', a: 'Beállítasz egy proxyt a böngészőben vagy az alkalmazásban. Az oldal ezután a proxy címét látja a tiéd helyett.' },
      { q: 'A proxy az egész gépemre hat?', a: 'Nem. Csak arra a programra, amelyben beállítottad. A többi program a saját címedet használja.' },
      { q: 'Mit jelent a forgó proxy?', a: 'Minden kérés új címet kap a készletből. Tapadó munkamenetben ugyanaz a cím marad egy ideig.' },
      { q: 'Ez ugyanaz, mint a VPN?', a: 'Nem. A proxy nem titkosít, és csak a beállított programra vonatkozik.' },
      { q: 'Mennyibe kerül a forgó proxy?', a: `A rezidens címek ${R}/GB-tól indulnak, az elhasznált adatért fizetsz. A kriptós feltöltés ${C}-tól, a kártyás ${K}-tól kezdődik.` },
    ],
  },
  {
    market: 'hu',
    slug: 'proxy-beallitas',
    group: 'setup',
    nav: 'Proxy beállítás',
    keywords: ['proxy beállítás', 'proxy beállítások', 'proxy beállítása', 'proxy szerver beállítás', 'proxy szerver beállítása', 'proxy kikapcsolása', 'proxy beállítása telefonon', 'proxy beállítása androidon', 'proxy beállítása chrome', 'proxy szerver beállítása windows'],
    title: 'Proxy beállítás lépésről lépésre | CozyProxy',
    description: `Proxy beállítás telefonon, Windowson és böngészőben: négy adatot kell bemásolnod, és kész. Lépésről lépésre, kezdőknek, a kikapcsolással együtt.`,
    h1: 'Proxy beállítás: négy adat, néhány kattintás',
    lead: `A proxy beállítás négy adat bemásolásából áll: cím, port, felhasználónév és jelszó. Ezeket megkapod a fiókodban, minden vonal mellett. Alább végigmegyünk a böngészőn, a Windowson és a telefonon, a kikapcsolással együtt.`,
    sections: [
      {
        h2: 'Mire lesz szükséged: a proxy beállítások',
        html: `<p>A proxy beállítások mindig ugyanazok, bármelyik programban dolgozol:</p>
<ul>
<li><strong>Cím</strong> (host): a proxy neve vagy száma, ahová a program csatlakozik.</li>
<li><strong>Port</strong>: egy szám, amely megmondja, melyik ajtón lépsz be. A pontos számot a fiókban látod, minden vonal mellett.</li>
<li><strong>Felhasználónév és jelszó</strong>: a belépésed, kizárólag a tiéd.</li>
</ul>
<p>Böngészőben a HTTP portot használd. A Chrome és a Firefox jelszóval nem tud SOCKS5 proxyra belépni, ezért ugyanannak a vonalnak a HTTP portját vedd.</p>
<p>Ha még nem tudod, mi az, olvasd el a <a href="/hu/mi-az-a-proxy">proxy jelentése</a> oldalt. A belépést a <a href="/hu/proxy-vasarlas">proxy vásárlás</a> után kapod.</p>`,
      },
      {
        h2: 'Proxy szerver beállítása Windows alatt',
        html: `<ol>
<li>Nyisd meg a Beállítások alkalmazást, és válaszd a Hálózat és internet részt.</li>
<li>Kattints a Proxy pontra.</li>
<li>A kézi proxybeállításnál kapcsold be a proxy használatát, és írd be a címet és a portot.</li>
<li>Mentsd el.</li>
</ol>
<p>A Windows ilyenkor a belépési adatokat az első csatlakozáskor kéri el. Ez a proxy szerver beállítás az egész rendszerre hat, ezért ha csak a böngészőre szeretnéd, a böngésző saját beállítását használd.</p>`,
      },
      {
        h2: 'Proxy beállítása Chrome böngészőben',
        html: `<p>A Chrome a rendszer proxy beállítását használja: a Beállítások között a Rendszer pontnál a proxy megnyitása a fenti Windows-ablakot hozza elő. Ha csak a böngészőre szeretnéd, használj egy proxykezelő bővítményt, és abba írd be a négy adatot.</p>
<p>Ha a proxy beállítása Chrome alatt kész, ellenőrizd: nyisd meg a <a href="/hu/mi-az-ip-cimem">mi az IP címem</a> oldalt. A mezőnek a proxy címét és országát kell mutatnia.</p>`,
      },
      {
        h2: 'Proxy beállítása telefonon és Androidon',
        html: `<p>A proxy beállítása telefonon wifi-hálózatonként történik. Androidon: Beállítások, Wifi, tartsd nyomva a hálózat nevét, Hálózat módosítása, Speciális, Proxy, Kézi. Írd be a címet és a portot, majd mentsd.</p>
<p>A proxy beállítása Androidon így csak az adott wifi-hálózatra érvényes. Mobiladaton ezt a módszert nem lehet használni, ott egy alkalmazás, amely támogatja a proxy belépést, vagy a program saját beállítása segít.</p>
<p>A telefon a felhasználónevet és a jelszót csak az első oldalmegnyitáskor kérheti.</p>`,
      },
      {
        h2: 'Proxy kikapcsolása',
        html: `<p>A proxy kikapcsolása ugyanott történik, ahol bekapcsoltad: kapcsold ki a kézi proxyt, vagy töröld a címet és a portot. A forgalom ettől kezdve újra a saját címedről megy.</p>
<p>Ha nem biztos, hogy kikapcsoltad, nézd meg a <a href="/hu/mi-az-ip-cimem">mi az IP címem</a> oldalon. Ha mást látsz, mint a proxy címe, a kikapcsolás sikerült. A változtatás okát az <a href="/hu/ip-cim-megvaltoztatasa">IP-cím megváltoztatása</a> oldalon magyarázzuk.</p>`,
      },
    ],
    faqs: [
      { q: 'Mit kell beírnom a proxy beállításnál?', a: 'Négy adatot: cím, port, felhasználónév és jelszó. Mindet megtalálod a fiókban, a vonal mellett.' },
      { q: 'Melyik portot használjam böngészőben?', a: 'A vonal HTTP portját. A Chrome és a Firefox jelszóval nem tud SOCKS5 proxyra belépni.' },
      { q: 'Az egész telefonomra hat a beállítás?', a: 'Androidon a wifi-hálózat beállításában megadott proxy az adott wifire érvényes. Mobiladaton ez a mód nem használható.' },
      { q: 'Honnan tudom, hogy működik?', a: 'Nyisd meg a mi az IP címem oldalt: a mezőnek a proxy címét és országát kell mutatnia.' },
      { q: 'Hogyan kapcsolom ki a proxyt?', a: 'Kapcsold ki a kézi proxyt ott, ahol bekapcsoltad, vagy töröld a címet és a portot.' },
    ],
  },
  {
    market: 'hu',
    slug: 'rezidens-proxy',
    group: 'residential',
    nav: 'Rezidens proxy',
    pool: 'residential',
    keywords: ['residential proxy', 'rezidens proxy', 'lakossági proxy'],
    title: 'Residential proxy: rezidens proxy GB-onként | CozyProxy',
    description: `Residential proxy, azaz rezidens proxy: otthoni kapcsolatok címei, ${R}/GB-tól. Országot választasz, a belépést bemásolod, csak az adatért fizetsz.`,
    h1: 'Residential proxy: rezidens proxy otthoni címekkel',
    lead: `A residential proxy magyarul rezidens vagy lakossági proxy. Olyan címet kapsz, amely otthoni internetkapcsolatról származik, tehát úgy néz ki, mint egy átlagos látogató. Az ára ${R}/GB-tól indul, és csak az elhasznált adatért fizetsz.`,
    sections: [
      {
        h2: 'Mi az a residential proxy',
        html: `<p>A rezidens proxy címe valódi otthoni kapcsolatokhoz tartozik. A weboldal ezért úgy látja, mintha egy átlagos látogató nézné az oldalt. A lakossági proxy ugyanezt a fajtát jelenti, csak másik szóval.</p>
<p>A másik két fajta a <a href="/hu/mobil-proxy">mobil proxy</a> (mobilhálózatok címei) és a <a href="/hu/datacenter-proxy">datacenter proxy</a> (szerverközpontok címei). A rezidens fajtát akkor érdemes választani, ha az oldal ne szerverként érzékelje a címedet.</p>`,
      },
      {
        h2: 'Mire használják',
        html: `<ul>
<li>Árak, hirdetések és keresési találatok megnézése más országból.</li>
<li>Több fiók vagy eszköz kezelése külön címekkel.</li>
<li>Olyan oldalak kipróbálása, amelyek országonként mást mutatnak.</li>
</ul>
<p>A proxy csak a beállított programban működik, nem titkosít, és nem VPN. Hogyan ellenőrizheted a címet: <a href="/hu/mi-az-ip-cimem">mi az IP címem</a>.</p>`,
      },
      {
        h2: 'Forgó vagy tapadó, és hol',
        html: `<p>Forgó módban minden kérés új címet kap. Tapadó munkamenetben ugyanaz a cím 1 perctől ${S} percig marad. Mindkettő ugyanannyiba kerül, listánként választod ki. Erről bővebben az <a href="/hu/ip-cim-megvaltoztatasa">IP-cím megváltoztatása</a> oldalon olvashatsz.</p>
<p>Országot minden készletben választhatsz. A rezidens készletben városra is szűrhetsz, ahol a készlet lefedi. Kisebb településeken egy adott pillanatban kevés cím lehet elérhető.</p>
<p>Az adat ára nem fix: a GB-ár a feltöltés nagyságával csökken, és az elért díj nem megy vissza.</p>`,
      },
      {
        h2: 'Mit fizetsz',
        html: `<p>A rezidens címek ${R}/GB-tól indulnak. Nincs előfizetés, nincs lejárat. Kriptóval minden feltöltésnél ${C}-tól, kártyával ${K}-tól fizethetsz, az első feltöltés ${B} extra jóváírást kap.</p>
<p>A belépést bemásolod a böngészőbe: <a href="/hu/proxy-beallitas">proxy beállítás</a>. A teljes választék a <a href="/hu/proxy-vasarlas">proxy vásárlás</a> oldalon látható.</p>`,
      },
    ],
    faqs: [
      { q: 'Mit jelent a residential proxy?', a: 'Otthoni internetkapcsolatok címeit használó proxy. Magyarul rezidens vagy lakossági proxy.' },
      { q: 'Mennyibe kerül a rezidens proxy?', a: `${R}/GB-tól. A GB-ár a feltöltés nagyságával csökken. Csak az elhasznált adatért fizetsz.` },
      { q: 'Választhatok várost?', a: 'A rezidens készletben igen, ahol a készlet lefedi. Kis településeken kevés cím lehet egy adott pillanatban.' },
      { q: 'Kapok csak nekem fenntartott címet?', a: 'Nem. A címek közös készletből jönnek. A tapadó munkamenet egy ideig tartja ugyanazt, de nem kizárólagos.' },
      { q: 'Melyik protokollon megy?', a: 'HTTP, HTTPS és SOCKS5, felhasználónévvel és jelszóval. Böngészőben a HTTP portot használd.' },
    ],
  },
  {
    market: 'hu',
    slug: 'mobil-proxy',
    group: 'mobile',
    nav: 'Mobil proxy',
    pool: 'mobile',
    keywords: ['mobil proxy', 'mobile proxy', '4g proxy'],
    title: 'Mobil proxy: mobile proxy 4G és 5G címekkel | CozyProxy',
    description: `Mobil proxy, azaz mobile proxy: 4G és 5G mobilhálózatok címei ${M}/GB-tól. Országot választasz, a belépést bemásolod, GB-onként fizetsz.`,
    h1: 'Mobil proxy: 4G proxy mobilhálózatok címeivel',
    lead: `A mobil proxy olyan címet ad, amely mobilhálózatról származik, mintha egy telefonról néznéd az oldalt. Angolul mobile proxy, vagy 4G proxy néven is keresik. Az ára ${M}/GB-tól indul, és csak az elhasznált adatért fizetsz.`,
    sections: [
      {
        h2: 'Mi az a mobil proxy',
        html: `<p>A mobil proxy a 4G és 5G hálózatok címeit használja. Ugyanazt a címtartományt, amelyet a telefonok is használnak mobiladaton. Az oldal ezért úgy látja a kérést, mintha egy telefonról érkezne.</p>
<p>Ha a mobile proxy kifejezést keresed, vagy 4G proxy néven futsz bele, ugyanerről a fajtáról van szó. A másik két fajta a <a href="/hu/rezidens-proxy">rezidens proxy</a> és a <a href="/hu/datacenter-proxy">datacenter proxy</a>.</p>`,
      },
      {
        h2: 'Mikor jó a mobil cím',
        html: `<p>Ha egy szolgáltatást vagy alkalmazást azért vizsgálsz, mert a mobiladatról máshogy működik, mint wifin, a mobil cím erre való. Ilyen például egy mobiloldal megjelenésének ellenőrzése egy másik országból.</p>
<p>Ha erre nincs szükséged, a rezidens fajta is elég lehet. A választásban a <a href="/hu/proxy-vasarlas">proxy vásárlás</a> oldal segít.</p>
<p>A mobil proxy sem titkosít, és csak abban a programban működik, amelyben beállítod. Nem VPN.</p>`,
      },
      {
        h2: 'Mit kell tudni a nyitásról',
        html: `<p>Új mobil vonal megnyitásához az egyenlegen nagyjából 1 GB-nyi mobil kredit kell. Nem minden országban van mobil készlet, Magyarországon van: a <a href="/hu/magyar-proxy">magyar proxy</a> oldalon olvashatsz róla.</p>
<p>Forgó módban minden kérés új címet kap, tapadó munkamenetben ugyanaz a cím 1 perctől ${S} percig marad. A két mód ugyanannyiba kerül.</p>`,
      },
      {
        h2: 'Árak és fizetés',
        html: `<p>A mobil címek ${M}/GB-tól indulnak, a GB-ár a feltöltés nagyságával csökken. Kriptóval ${C}-tól, kártyával ${K}-tól tölthetsz fel, és az első feltöltés ${B} extra jóváírást kap. A jóváírt összeg nem jár le.</p>
<p>A belépés beállítását a <a href="/hu/proxy-beallitas">proxy beállítás</a> oldal írja le. Androidon a mobiladatra ez a módszer nem használható, ott a programon belüli beállítás kell.</p>`,
      },
    ],
    faqs: [
      { q: 'Mit jelent a mobil proxy?', a: 'Olyan proxy, amelynek címe 4G vagy 5G mobilhálózatról származik. Angolul mobile proxy vagy 4G proxy.' },
      { q: 'Mennyibe kerül?', a: `${M}/GB-tól. A GB-ár a feltöltés nagyságával csökken, és csak az elhasznált adatért fizetsz.` },
      { q: 'Van mobil proxy minden országban?', a: 'Nem. Nem minden országhoz van mobil készlet. Magyarországhoz van.' },
      { q: 'Mikor nyithatok mobil vonalat?', a: 'Amikor az egyenlegen nagyjából 1 GB-nyi mobil kredit van.' },
      { q: 'Titkosít a mobil proxy?', a: 'Nem. Csak a látható címet cseréli le, abban a programban, ahol beállítod.' },
    ],
  },
  {
    market: 'hu',
    slug: 'datacenter-proxy',
    group: 'datacenter',
    nav: 'Datacenter proxy',
    pool: 'datacenter',
    keywords: ['datacenter proxy'],
    title: 'Datacenter proxy: szerverközpontok címei | CozyProxy',
    description: `Datacenter proxy: szerverközpontok címei ${D}/GB-tól, forgó vagy tapadó módban. Belépést másolsz be, és csak az elhasznált adatért fizetsz, GB-onként.`,
    h1: 'Datacenter proxy: szerverközpontok címei GB-onként',
    lead: `A datacenter proxy címei szerverközpontokból származnak, nem otthoni vagy mobilkapcsolatról. Ez a legalacsonyabb kezdőárú fajta: ${D}/GB-tól indul. Gyors, nagy adatmennyiségre való, de az oldal látja, hogy szerverről érkezik a kérés.`,
    sections: [
      {
        h2: 'Mi az a datacenter proxy',
        html: `<p>A datacenter proxy olyan gép címét használja, amely egy szerverközpontban fut. Nincs mögötte otthoni vagy mobilkapcsolat. Az oldal ezért tudhatja, hogy a kérés szerverről jön, nem egy átlagos látogatótól.</p>
<p>Ha az a fontos, hogy az oldal otthoni látogatónak lássa a kérést, válaszd a <a href="/hu/rezidens-proxy">rezidens proxy</a> vagy a <a href="/hu/mobil-proxy">mobil proxy</a> fajtát.</p>`,
      },
      {
        h2: 'Mikor érdemes választani',
        html: `<ul>
<li>Nagy adatmennyiségnél, amikor a GB-ár számít.</li>
<li>Olyan feladatnál, ahol nem kell, hogy a cím otthoni kapcsolatnak tűnjön.</li>
<li>Gyors próbához, ha először csak azt akarod megnézni, hogyan működik a proxy.</li>
</ul>
<p>Ha az alapokat keresed, kezdd a <a href="/hu/mi-az-a-proxy">mi az a proxy</a> oldallal. A vásárlást a <a href="/hu/proxy-vasarlas">proxy vásárlás</a> oldalon találod.</p>`,
      },
      {
        h2: 'Országok és lefedettség',
        html: `<p>A datacenter készlet lefedettsége országonként változik, és a lista létrehozásakor élőben látod. Ezért egy konkrét országhoz nem ígérünk datacenter címet előre. Ha biztosan kell egy ország, nézd meg a rezidens vagy mobil fajtát is.</p>
<p>Forgó módban minden kérés új címet kap. Ha egyben maradó címet szeretnél, a tapadó mód legfeljebb ${S} percig tartja. A két mód ára azonos.</p>`,
      },
      {
        h2: 'Árak és fizetés',
        html: `<p>A datacenter címek ${D}/GB-tól indulnak, a GB-ár a feltöltés nagyságával csökken, és a már elért díj nem megy vissza. Nincs előfizetés. A jóváírt összeg nem jár le.</p>
<p>Kriptóval minden feltöltésnél ${C}-tól, kártyával ${K}-tól fizethetsz. Az első feltöltés ${B} extra jóváírást kap. A belépést a <a href="/hu/proxy-beallitas">proxy beállítás</a> oldal alapján másold be a böngészőbe vagy az alkalmazásba.</p>`,
      },
    ],
    faqs: [
      { q: 'Mit jelent a datacenter proxy?', a: 'Szerverközpontból származó címet használó proxy, nem otthoni vagy mobilkapcsolatról.' },
      { q: 'Mennyibe kerül?', a: `${D}/GB-tól. A GB-ár a feltöltés nagyságával csökken. Csak az elhasznált adatért fizetsz.` },
      { q: 'Van datacenter proxy minden országhoz?', a: 'A lefedettség országonként változik, és a lista létrehozásakor látod. Előre nem ígérünk egy adott országot.' },
      { q: 'Miben más, mint a rezidens proxy?', a: 'A címe szerverközpontból jön, ezért az oldal felismerheti. Cserébe a GB-ára a legalacsonyabb kezdőárú.' },
      { q: 'Hogyan fizethetek?', a: `Kriptóval ${C}-tól, bankkártyával ${K}-tól. Más fizetési mód nincs.` },
    ],
  },
  {
    market: 'hu',
    slug: 'magyar-proxy',
    group: 'geo-hu',
    nav: 'Magyar proxy',
    keywords: ['magyar proxy', 'magyar proxy szerver', 'hungary proxy', 'hungarian proxy', 'magyar ip cím', 'magyar ip', 'magyarország proxy', 'proxy szerver magyarország'],
    title: 'Magyar proxy: magyar IP cím városok szerint | CozyProxy',
    description: `Magyar proxy rezidens és mobil magyar IP címekkel, Budapesttől Szegedig. Forgó vagy tapadó mód, ${R}/GB-tól, kártyával vagy kriptóval, GB-onként.`,
    h1: 'Magyar proxy: magyar IP cím, ahogy a hazai látogató látja az oldalt',
    lead: `A magyar proxy olyan címet ad, amely Magyarországról származik. Az oldalak így úgy látják a kérésedet, mintha egy hazai látogatótól érkezne. A készletben ${over('HU')} rezidens cím van, és mobil készlet is van. Az ár ${R}/GB-tól indul, és csak az elhasznált adatért fizetsz.`,
    sections: [
      {
        h2: 'Miért kell magyar IP cím',
        html: `<p>Sok oldal mást mutat attól függően, hol vagy. A magyar webáruházak árai és akciói, a Hasznaltauto.hu és a Jofogas.hu hirdetései, a Google.hu keresési találatai mind a látogató országához igazodnak. Ha külföldről dolgozol, vagy csak megnéznéd, mit lát egy hazai vásárló, magyar IP címre van szükséged.</p>
<p>Aki hungary proxy vagy hungarian proxy néven keresi ugyanezt, ide érkezik, és Magyarország proxy készletét találja itt. A magyar IP cím az az azonosító, amelyet az oldal lát. Ha még nem tudod pontosan, mit jelent, olvasd el az <a href="/hu/ip-cim-mi-az">IP cím</a> oldalt. A proxy lényegét a <a href="/hu/mi-az-a-proxy">mi az a proxy</a> oldal írja le.</p>`,
      },
      {
        h2: 'Magyar proxy szerver: rezidens, forgó, mobil',
        html: `<p>A magyar proxy szerver itt nem egy gép, amit bérelsz, hanem egy cím a magyarországi készletből. Rezidens fajtában otthoni kapcsolatok címeit kapod: <a href="/hu/rezidens-proxy">rezidens proxy</a>. Mobil fajtában mobilhálózatok címeit: <a href="/hu/mobil-proxy">mobil proxy</a>.</p>
<p>A forgó mód minden kérésnél új címet ad. A tapadó munkamenet 1 perctől ${S} percig tartja ugyanazt. A kettő ugyanannyiba kerül, listánként választod ki. A proxy szerver Magyarország készletéhez datacenter címet nem ígérünk, mert a lefedettség változik.</p>
<p>Ha az oldalak által látott címet meg akarod nézni, használd a <a href="/hu/mi-az-ip-cimem">mi az IP címem</a> oldalt.</p>`,
      },
      {
        h2: 'Városok szerinti választás',
        html: `<p>A rezidens készletben városra is szűrhetsz. A választóban Magyarországról ezek között találsz: Budapest, Győr, Miskolc, Szeged, Székesfehérvár, Kaposvár, Tatabánya, Nagykanizsa és Cegléd.</p>
<p>Kisebb településen egy adott pillanatban kevés cím lehet elérhető, ilyenkor érdemes az országot választani. Hány cím van egy városban, azt nem ígérjük: az attól függ, ki van éppen a hálózaton.</p>`,
      },
      {
        h2: 'Számolási példa és tények',
        html: `<p>Tegyük fel, hogy 5 GB adatot használsz el magyar rezidens címen. Ez ${amt(R, 5)}, mert 5 × ${R}. Ha mobil címet használsz ugyanennyit, az ${amt(M, 5)}. A GB-ár a feltöltés nagyságával csökken.</p>
${facts([
  ['Országkészlet (rezidens)', over('HU')],
  ['Mobil készlet', 'van'],
  ['Rezidens ár', `${R}/GB-tól`],
  ['Mobil ár', `${M}/GB-tól`],
  ['Kriptós feltöltés', `${C}-tól`],
  ['Kártyás feltöltés', `${K}-tól`],
])}
<p>A belépést a <a href="/hu/proxy-beallitas">proxy beállítás</a> oldal szerint másold be. A teljes ajánlat a <a href="/hu/proxy-vasarlas">proxy vásárlás</a> oldalon van. Az első feltöltés ${B} extra jóváírást kap.</p>`,
      },
    ],
    faqs: [
      { q: 'Mit jelent a magyar proxy?', a: 'Olyan proxy, amelynek címe Magyarországról származik, így az oldalak hazai látogatónak látják a kérést.' },
      { q: 'Van mobil magyar proxy?', a: 'Igen, Magyarországhoz van mobil készlet. Új mobil vonalhoz nagyjából 1 GB-nyi mobil kredit kell az egyenlegen.' },
      { q: 'Választhatok várost?', a: 'A rezidens készletben igen, például Budapestet, Győrt vagy Szegedet. Kis településen kevés cím lehet egy adott pillanatban.' },
      { q: 'Mennyibe kerül a magyar IP?', a: `A rezidens ${R}/GB-tól, a mobil ${M}/GB-tól indul. A GB-ár a feltöltés nagyságával csökken.` },
      { q: 'Kapok csak nekem szóló magyar IP címet?', a: 'Nem. A címek közös készletből jönnek. A tapadó munkamenet egy ideig tartja ugyanazt, de nem kizárólagos.' },
    ],
  },
]
