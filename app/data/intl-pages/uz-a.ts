/**
 * Uzbek (Latin) pages for CozyProxy, part A: buying, the two guides, the IP
 * lookup page, Telegram, the three pools and Uzbekistan. Prices and limits
 * come from uz-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, facts } from './uz-util'

export const UZ_A: IntlPage[] = [
  {
    market: 'uz',
    slug: 'proksi-sotib-olish',
    group: 'home',
    nav: 'Proksi sotib olish',
    pool: 'datacenter',
    keywords: ['proksi server', 'proxy server', 'proksi', 'proxy', 'прокси', 'прокси сервер', 'proxy uz', 'proksi sotib olish', 'proksi narxi', 'proksi xizmati', 'anonim proksi'],
    title: 'Proksi server sotib olish: GB uchun toʻlov | CozyProxy',
    description: `Proksi server sotib olish oddiy: davlatni tanlang, login va parolni nusxalang, ishlatganingiz uchun toʻlang. Karta yoki kripto, roʻyxatdan oʻtish faqat email bilan.`,
    h1: 'Proksi server sotib olish: davlatni tanlang, GB uchun toʻlang',
    lead: `Proksi server sizning va sayt oʻrtasida turadigan oraliq kompyuter. Sayt sizning manzilingizni emas, proksining manzilini koʻradi. CozyProxy xizmatida davlatni tanlaysiz, login va parolni olasiz, ishlatgan trafigingiz uchun gigabayt hisobida toʻlaysiz.`,
    sections: [
      {
        h2: 'Proksi sotib olganda nimani olasiz',
        html: `<p>Siz tayyor kirish maʼlumotini olasiz: manzil, port, login va parol. Uni brauzer yoki ilovaning proksi sozlamasiga kiritasiz, shundan soʻng oʻsha dastur internetga siz tanlagan davlatdan chiqqandek koʻrinadi.</p>
<p>Odamlar bu soʻzni turlicha yozadi: "proksi", "proxy", "proxy uz". Kirill alifbosida bu "прокси" yoki "прокси сервер" boʻlib yoziladi. Gap bir narsa haqida. Agar mavzu siz uchun yangi boʻlsa, avval <a href="/uz/proksi-nima">proksi nima</a> sahifasini oʻqing.</p>
<p>Proksi sotib olish uchun email yetarli. Inglizcha yozilishi "proxy server", mazmuni bir xil. Bu proksi xizmati obuna emas. Hisobingizni toʻldirasiz, hisobdagi pul tugamaguncha ishlatasiz. Ishlatilmagan qismi yoʻqolmaydi.</p>`
      },
      {
        h2: 'Uch qadamda boshlash',
        html: `<ol>
<li><strong>Davlatni tanlang.</strong> Qaysi mamlakatdan chiqmoqchi boʻlsangiz, shuni belgilaysiz.</li>
<li><strong>Loginni nusxalang.</strong> Panelda har bir liniya yonida manzil, port, login va parol turadi. Ularni brauzer yoki ilovaga qoʻyasiz.</li>
<li><strong>Ishlatganingiz uchun toʻlang.</strong> Hisob dollarda yuritiladi, har bir ishlatilgan GB hisobdan yechiladi.</li>
</ol>
<p>Roʻyxatdan oʻtish uchun email va parol yetarli. Pasport, selfi yoki telefon raqami soʻralmaydi.</p>`
      },
      {
        h2: 'Uch turdagi proksi: qaysi biri sizga mos',
        html: `<ul>
<li><strong><a href="/uz/rezident-proksi">Rezident proksi</a></strong>: oddiy uy internetidagi manzillar. Narxi GB uchun ${R} dan.</li>
<li><strong><a href="/uz/mobil-proksi">Mobil proksi</a></strong>: mobil aloqa operatorlarining 4G va 5G manzillari. Narxi GB uchun ${M} dan.</li>
<li><strong><a href="/uz/datacenter-proksi">Datacenter proksi</a></strong>: serverlardagi manzillar. Narxi GB uchun ${D} dan.</li>
</ul>
<p>Uchalasi bitta hisobdan yechiladi. Biridan boshlab, keyinroq boshqasini qoʻshishingiz mumkin.</p>`
      },
      {
        h2: 'Proksini qanday ulash',
        html: `<p>Brauzer yoki ilovaning sozlamalaridan "proxy" boʻlimini oching. Manzil va portni, soʻng login va parolni kiriting. Saqlang va sahifani qayta oching.</p>
<p>Chrome va Firefox SOCKS5 liniyasiga parol bilan kira olmaydi. Brauzerda shu liniyaning HTTP portidan foydalaning, u panelda liniya yonida koʻrsatilgan. Natijani <a href="/uz/mening-ip-manzilim">mening IP manzilim</a> sahifasida tekshirsangiz, proksining manzili chiqadi.</p>
<p>Telegram uchun alohida yoʻriqnoma bor: <a href="/uz/telegram-proksi">Telegram proksi</a>.</p>`
      },
      {
        h2: 'Narx, toʻlov va anonim proksi haqida',
        html: `<p>Narx GB hisobida va siz bir martada qancha toʻldirganingizga qarab pasayadi. Yuqoridagi narxlar eng past stavkalar. Toʻliq jadval roʻyxatdan oʻtgach panelda koʻrinadi. "Proksi narxi" haqidagi savolga javob shu: hajm uchun toʻlaysiz, muddat uchun emas.</p>
<p>Kripto bilan har bir toʻldirish ${C} dan, karta bilan ${K} dan boshlanadi. Birinchi toʻldirishga ${B} qoʻshimcha kredit beriladi.</p>
<p>Anonim proksi deganda biz quyidagini tushunamiz: biz email, har bir liniyada ishlatilgan GB va toʻldirishlarni saqlaymiz. Qaysi saytlarga kirganingiz va ularning mazmuni saqlanmaydi. Proksi shifrlamaydi, u faqat sozlangan dastur uchun ishlaydi, VPN emas.</p>`
      }
    ],
    faqs: [
      { q: 'Proksi server sotib olish uchun nima kerak?', a: `Email va parol. Hisobni kripto bilan ${C} dan yoki karta bilan ${K} dan toʻldirasiz, soʻng liniya ochasiz.` },
      { q: 'Proksi narxi qanday hisoblanadi?', a: `Faqat ishlatgan gigabaytingiz uchun. Rezident proksi ${R} dan, mobil ${M} dan, datacenter ${D} dan. Obuna va ijara muddati yoʻq.` },
      { q: 'Cheksiz tarif bormi?', a: `Yoʻq. Har bir GB hisoblanadi, shuning uchun nima uchun toʻlayotganingiz aniq koʻrinadi.` },
      { q: 'Qanday toʻlash mumkin?', a: `Karta yoki kripto bilan. Kripto: Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC va Solana.` },
      { q: 'Manzil har safar oʻzgaradimi?', a: `Siz tanlaysiz: har bir soʻrovda yangi manzil yoki bir manzil 1 daqiqadan ${S} daqiqagacha. Narx bir xil.` },
      { q: 'Yordam qaysi tilda?', a: `Murojaatlar panel orqali yuboriladi va inglizcha javob beriladi.` }
    ]
  },
  {
    market: 'uz',
    slug: 'proksi-nima',
    group: 'guide-proxy',
    nav: 'Proksi nima',
    keywords: ['proksi sayt', 'proxy sayt', 'proksi internet', 'proksi nima', 'proksi server nima', 'proxy nima', 'proxy nedir', 'прокси сервер нима', 'proksi nima uchun', 'proksi qanday ishlaydi', 'vpn va proksi'],
    title: 'Proksi sayt va proksi nima: oddiy tushuntirish | CozyProxy',
    description: `Proksi sayt nima, proksi nima va u nima uchun kerak. Oddiy soʻzlar bilan, texnik bilimsiz: uch qadamda davlat tanlash va ishlatgan GB uchun toʻlash.`,
    h1: 'Proksi sayt va proksi nima: oddiy tilda, boshidan',
    lead: `Proksi nima? Bu internetga chiqishda sizning oʻrningizdan soʻrov yuboradigan oraliq kompyuter. Sayt sizni emas, oʻsha oraliq kompyuterning manzilini koʻradi. Quyida hammasi texnik soʻzlarsiz tushuntirilgan.`,
    sections: [
      {
        h2: 'Proksi server nima: bir misol',
        html: `<p>Tasavvur qiling: siz kitob doʻkoniga oʻzingiz bormay, tanishingizni yuborasiz. Doʻkonchi tanishingizni koʻradi, sizni emas. Proksi server shu tanish vazifasini bajaradi. "Proksi server nima" degan savolning eng qisqa javobi shu.</p>
<p>Kompyuteringiz yoki telefoningiz saytga toʻgʻridan-toʻgʻri emas, proksi orqali murojaat qiladi. Javob ham xuddi shu yoʻldan qaytadi. Siz uchun hech narsa oʻzgarmaydi, faqat saytga <a href="/uz/ip-adres-nima">IP manzil</a> boshqa koʻrinadi.</p>
<p>Kirill alifbosida soʻrov "прокси сервер нима" shaklida yoziladi, mazmuni bir xil.</p>`
      },
      {
        h2: 'Proksi nima uchun kerak',
        html: `<p>"Proksi nima uchun kerak" deb soʻrasangiz, odatda uchta sabab aytiladi:</p>
<ul>
<li>boshqa davlatdagi oddiy foydalanuvchi saytni qanday koʻrishini tekshirish: narx, qidiruv natijasi, reklama;</li>
<li>bir vaqtning oʻzida koʻp soʻrov yuborganda manzilni almashtirib turish;</li>
<li>ish dasturi yoki ilovani muayyan davlat manzili bilan ishlatish.</li>
</ul>
<p>Qaysi turi mosligini bilish uchun <a href="/uz/rezident-proksi">rezident</a>, <a href="/uz/mobil-proksi">mobil</a> va <a href="/uz/datacenter-proksi">datacenter</a> proksi sahifalarini koʻring.</p>`
      },
      {
        h2: 'Proksi qanday ishlaydi',
        html: `<p>Proksi qanday ishlaydi? Siz brauzer yoki ilovaga manzil, port, login va parolni kiritasiz. Shundan keyin har bir soʻrov avval proksiga boradi, u esa saytga oʻz manzilidan murojaat qiladi.</p>
<p>Bizda manzil ikki xil usulda beriladi. Aylanuvchi rejimda har bir soʻrovda yangi manzil chiqadi. Barqaror seansda bir manzil 1 daqiqadan ${S} daqiqagacha saqlanadi. Ikkalasi ham bir narxda, tanlovni roʻyxat yaratayotganda qilasiz.</p>`
      },
      {
        h2: 'Proksi sayt qidirayotganlarga',
        html: `<p>Ayrimlar "proksi sayt" yoki "proxy sayt" deb qidiradi. Ular koʻpincha biror veb-saytni ochib beruvchi sahifa yoki tayyor roʻyxat izlaydi. Bizda bunday narsa yoʻq. Biz shaxsiy proksi sotamiz: login va parol faqat sizda, har bir GB uchun toʻlanadi.</p>
<p>"Proksi internet" soʻrovi ham xuddi shunday maʼnoda: internetga boshqa manzil bilan chiqish vositasi. Biz hech qanday toʻsiqni aylanib oʻtishni va'da qilmaymiz.</p>`
      },
      {
        h2: 'VPN va proksi: farqi nimada',
        html: `<p>VPN va proksi bir xil emas. VPN odatda telefon yoki kompyuterdagi butun trafikni oʻrab oladi. Proksi esa faqat sozlangan dastur uchun ishlaydi, masalan bitta brauzer uchun. Proksi trafikni shifrlamaydi va brauzer izini oʻzgartirmaydi.</p>
<p>Sizga bitta dasturdan davlat tanlab chiqish kerak boʻlsa, proksi mos keladi. Boshlash uchun <a href="/uz/proksi-sotib-olish">proksi sotib olish</a> sahifasiga oʻting.</p>`
      },
      {
        h2: 'Qisqacha sozlash',
        html: `<ol>
<li>Panelda davlatni tanlab liniya oching.</li>
<li>Manzil, port, login va parolni nusxalang.</li>
<li>Brauzer yoki ilovaning "proxy" sozlamasiga qoʻying.</li>
<li>Brauzerda HTTP portdan foydalaning, SOCKS5 parol bilan brauzerda ishlamaydi.</li>
<li>Sahifani qayta oching va <a href="/uz/mening-ip-manzilim">IP manzilingizni</a> tekshiring.</li>
</ol>`
      }
    ],
    faqs: [
      { q: 'Proksi nima?', a: `Proksi sizning oʻrningizdan saytga murojaat qiladigan oraliq kompyuter. Sayt sizning manzilingizni emas, uning manzilini koʻradi.` },
      { q: 'Proksi server nima va oddiy server bilan farqi nima?', a: `Proksi server ham kompyuter, lekin vazifasi boshqa: u soʻrovlarni sizdan saytga va saytdan sizga uzatadi.` },
      { q: 'Proksi nima uchun kerak?', a: `Boshqa davlat foydalanuvchisi saytni qanday koʻrishini tekshirish, koʻp soʻrovda manzilni almashtirish, dasturni muayyan davlat manzili bilan ishlatish uchun.` },
      { q: 'Proksi VPN bilan bir xilmi?', a: `Yoʻq. Proksi faqat sozlangan dastur uchun ishlaydi va shifrlamaydi. VPN odatda butun qurilma trafigini oʻrab oladi.` },
      { q: 'Proxy nima deb yozsam ham bir narsami?', a: `Ha. "Proxy nima" ham, turkcha "proxy nedir" ham oʻzbekcha "proksi nima" bilan bir xil savol.` },
      { q: 'Proksi uchun qanday toʻlanadi?', a: `Ishlatgan gigabaytingiz uchun. Kripto bilan ${C} dan, karta bilan ${K} dan toʻldirasiz. Har bir GB uchun toʻlanadi, cheksiz tarif yoʻq.` }
    ]
  },
  {
    market: 'uz',
    slug: 'ip-adres-nima',
    group: 'guide-ip',
    nav: 'IP adres nima',
    keywords: ['ip adres', 'ip address', 'ip', 'ip manzil', 'ip manzilni yashirish', 'ип манзил'],
    title: 'IP adres nima: oddiy tushuntirish | CozyProxy',
    description: `IP adres nima, u nimani koʻrsatadi va saytlar uni nima uchun koʻradi. Raqamlar boshqa tilda: manzil, pochta va telefon bilan taqqoslab tushuntiramiz.`,
    h1: 'IP adres nima va saytlar uni nima uchun koʻradi',
    lead: `IP adres internetdagi qurilmaning raqamli manzili. Pochta qutisining raqami xat qayerga borishini koʻrsatgandek, IP adres javob qayerga yuborilishini koʻrsatadi. Bu sahifada u nimadan iboratligi va nimani oshkor qilishi oddiy tilda yozilgan.`,
    sections: [
      {
        h2: 'IP manzil: raqamlardan iborat uy manzili',
        html: `<p>Uyingizning manzili bor, shuning uchun kuryer uni topadi. Internetga ulangan har bir qurilma ham shunday manzilga ega. Oʻzbekchada "ip manzil" deyiladi, koʻpchilik "ip adres" deb yozadi, inglizcha yozilishi esa "ip address".</p>
<p>Kirill alifbosida bu "ип манзил" shaklida yoziladi. Barchasi bir narsani bildiradi: ulanish uchun berilgan raqam. Odatda u nuqta bilan ajratilgan toʻrtta raqamdan iborat, masalan <code>203.0.113.25</code>.</p>`
      },
      {
        h2: 'Manzilni kim beradi',
        html: `<p>Uyda manzilni sizga internet provayderingiz beradi. Telefonda mobil aloqa operatori beradi. Shuning uchun uyda Wi-Fi bilan va koʻchada mobil internet bilan manzilingiz boshqa boʻladi. U ulanish davomida oʻzgarib turishi ham mumkin.</p>
<p>Manzil sizning ismingizni, pasportingizni yoki parolingizni saqlamaydi. U asosan ulanish qayerdan kelayotganini bildiradi: davlat va ba'zan shahar darajasida.</p>`
      },
      {
        h2: 'Sayt IP adresdan nimani oladi',
        html: `<p>Siz saytni ochganingizda uning serveri sizga javob yuborishi uchun manzilingizni koʻradi. Shu sababli saytlar sizning taxminiy joylashuvingizni bilib, narx, til yoki reklamani shunga moslashi mumkin.</p>
<ul>
<li>Davlat: qaysi mamlakatdan kirayotganingiz.</li>
<li>Ulanish turi: uy, mobil yoki server.</li>
<li>Qaytarilish: bir manzildan koʻp soʻrov kelgani.</li>
</ul>
<p>Oʻz manzilingizni hozir koʻrish uchun <a href="/uz/mening-ip-manzilim">mening IP manzilim</a> sahifasini oching.</p>`
      },
      {
        h2: 'IP manzilni yashirish mumkinmi',
        html: `<p>"IP manzilni yashirish" aslida manzilni boshqasiga almashtirish demak. Buni proksi qiladi: sayt sizning emas, proksining manzilini koʻradi. Bu faqat proksi sozlangan dastur uchun ishlaydi, boshqa dasturlar odatdagi manzil bilan chiqadi.</p>
<p>Proksi nima ekanini batafsil <a href="/uz/proksi-nima">proksi nima</a> sahifasida oʻqing. Agar tayyor boʻlsangiz, <a href="/uz/proksi-sotib-olish">proksi sotib olish</a> orqali davlatni tanlang.</p>`
      },
      {
        h2: 'Manzil har xil bo‘ladimi',
        html: `<p>Ha. Uy manzillari odatda bir oʻrinda turadi, mobil manzillar tez almashadi, server manzillari esa doim bir joyda boʻladi. Bizda uchala turi ham bor, ular <a href="/uz/rezident-proksi">rezident</a>, <a href="/uz/mobil-proksi">mobil</a> va <a href="/uz/datacenter-proksi">datacenter</a> sahifalarida tushuntirilgan.</p>`
      }
    ],
    faqs: [
      { q: 'IP adres nima?', a: `Internetga ulangan qurilmaning raqamli manzili. Sayt javobni shu manzilga yuboradi.` },
      { q: 'IP manzil bilan IP adres bir narsami?', a: `Ha. "Manzil" oʻzbekcha, "adres" esa rus tilidan kirgan, ikkalasi ham bir xil narsani bildiradi.` },
      { q: 'IP manzil mening ismimni koʻrsatadimi?', a: `Yoʻq. U ulanish qayerdan kelayotganini bildiradi, shaxsiy maʼlumotni emas.` },
      { q: 'IP manzilimni qanday koʻraman?', a: `Oʻz manzilingizni koʻrish uchun mening IP manzilim sahifasini oching, yuqoridagi oynada manzil va davlat chiqadi.` },
      { q: 'Proksi manzilni oʻzgartiradimi?', a: `Sozlangan dastur uchun ha: sayt proksining manzilini koʻradi. Boshqa dasturlarning manzili oʻzgarmaydi.` },
      { q: 'Manzilni almashtirish uchun toʻlash kerakmi?', a: `Proksi uchun ishlatgan GB uchun toʻlanadi. Kripto bilan ${C} dan, karta bilan ${K} dan toʻldirasiz.` }
    ]
  },
  {
    market: 'uz',
    slug: 'mening-ip-manzilim',
    group: 'my-ip',
    nav: 'Mening IP manzilim',
    tool: 'my-ip',
    keywords: ['mening ip manzilim', 'ip adresim', 'ip manzilim', 'ip tekshirish', 'ip manzilni bilish'],
    title: 'Mening IP manzilim: hozir saytlar nimani koʻradi | CozyProxy',
    description: `Mening IP manzilim nima? Yuqoridagi oyna saytlar hozir koʻrayotgan manzil va davlatni koʻrsatadi. Proksi orqali ochsangiz, proksining manzili chiqadi.`,
    h1: 'Mening IP manzilim: hozirgi manzil va davlat',
    lead: `Sahifaning yuqoridagi oynasi hozir sizning IP manzilingiz va davlatni koʻrsatadi. Bu saytlar sizga javob yuborayotganda koʻradigan raqam. Quyida u nimani bildirishi va uni qanday tekshirish tushuntirilgan.`,
    sections: [
      {
        h2: 'Oynadagi raqam nimani bildiradi',
        html: `<p>Oynadagi raqam sizning ulanishingizning manzili. Siz "ip adresim nima" deb qidirsangiz, javob shu raqam. U uyda internet provayderingiz yoki mobil operatoringiz bergan manzil boʻlishi mumkin.</p>
<p>Oyna faqat ikki narsani koʻrsatadi: manzilning oʻzi va davlat. Boshqa hech narsa aytilmaydi. IP manzilning umumiy maʼnosi uchun <a href="/uz/ip-adres-nima">IP adres nima</a> sahifasiga qarang.</p>`
      },
      {
        h2: 'Saytlar bu raqamni nima uchun koʻradi',
        html: `<p>Sayt sizga sahifani yuborishi uchun javob qayerga borishini bilishi shart. Shu uchun u har bir ulanishda manzilni oladi. Manzil orqali sayt davlatni ham taxmin qiladi, shuning uchun narx yoki til sizning joylashuvingizga qarab oʻzgarishi mumkin.</p>
<p>Siz buni yashira olmaysiz, lekin almashtirishingiz mumkin. Uyingizdagi manzil bir, proksining manzili boshqa.</p>`
      },
      {
        h2: 'Proksi orqali ochsangiz nima boʻladi',
        html: `<p>Bu sahifani proksi sozlangan brauzerda oching. Oyna sizning uy manzilingizni emas, proksining manzilini va uning davlatini koʻrsatadi. Aynan shunday IP manzilni bilish sozlash toʻgʻri bajarilganini tasdiqlaydi.</p>
<ol>
<li>Brauzerga proksi manzili, porti, login va parolini kiriting.</li>
<li>Bu sahifani qayta yuklang.</li>
<li>Oynadagi davlat siz tanlagan davlatga mos kelsa, hammasi tayyor.</li>
</ol>
<p>Brauzerda HTTP portdan foydalaning. Proksi nimaligi haqida <a href="/uz/proksi-nima">proksi nima</a> sahifasida yozilgan.</p>`
      },
      {
        h2: 'Manzilni tekshirish: nimaga eʼtibor berish',
        html: `<p>IP tekshirish uchun bitta qoida bor: oynadagi manzil siz kutgan manzil bilan bir xil boʻlsin. Proksisiz ochsangiz, u sizning oddiy ulanishingiz manzili. Proksi bilan ochsangiz, boshqa raqam va boshqa davlat chiqishi kerak.</p>
<p>Aylanuvchi rejimda sahifani qayta yuklaganingizda manzil oʻzgarishi mumkin. Barqaror seansda esa u ${S} daqiqagacha bir xil qoladi.</p>
<p>Yangi proksi kerak boʻlsa, <a href="/uz/proksi-sotib-olish">proksi sotib olish</a> sahifasini oching.</p>`
      }
    ],
    faqs: [
      { q: 'Mening IP manzilim qayerda koʻrinadi?', a: `Sahifaning yuqoridagi oynasida: u hozirgi manzilingiz va davlatni koʻrsatadi.` },
      { q: 'Oyna yana nimani koʻrsatadi?', a: `Faqat manzil va davlatni. Boshqa maʼlumot koʻrsatilmaydi.` },
      { q: 'Nega manzilim har safar boshqacha chiqadi?', a: `Provayder yoki operator manzilni almashtirgan boʻlishi mumkin. Proksi aylanuvchi rejimda boʻlsa, har soʻrovda yangi manzil chiqadi.` },
      { q: 'Proksi ishlayotganini qanday bilaman?', a: `Sahifani proksi sozlangan brauzerda oching. Oynadagi manzil va davlat oʻzgargan boʻlsa, proksi ishlayapti.` },
      { q: 'IP manzilni bilish uchun roʻyxatdan oʻtish kerakmi?', a: `Yoʻq. Sahifa oʻzi koʻrsatadi. Roʻyxatdan oʻtish faqat proksi olish uchun kerak.` }
    ]
  },
  {
    market: 'uz',
    slug: 'telegram-proksi',
    group: 'telegram',
    nav: 'Telegram proksi',
    pool: 'datacenter',
    keywords: ['telegram proksi', 'telegram proxy', 'телеграм прокси', 'telegram uchun proksi'],
    title: 'Telegram proksi: SOCKS5 login, GB uchun toʻlov | CozyProxy',
    description: `Telegram proksi: SOCKS5 manzil, port, login va parolni Telegram sozlamasiga kiriting. Shaxsiy login, har bir GB uchun toʻlanadi, karta yoki kripto.`,
    h1: 'Telegram proksi: SOCKS5 login va GB bilan toʻlov',
    lead: `Telegram ilovasining oʻz proksi sozlamasi bor. Unga SOCKS5 manzil, port, login va parolni kiritasiz. Biz shaxsiy SOCKS5 login beramiz, trafik uchun gigabayt hisobida toʻlanadi.`,
    sections: [
      {
        h2: 'Telegram uchun proksi nima beradi',
        html: `<p>Telegram proksi deganda ilovaning soʻrovlari oraliq serverdan oʻtishi tushuniladi. Telegram buni oʻz sozlamasidan qoʻllab-quvvatlaydi, shuning uchun telefonning boshqa dasturlari tegilmaydi.</p>
<p>Odamlar buni "telegram proxy" deb ham yozadi, kirill alifbosida esa "телеграм прокси" deyiladi. Gap bir narsa haqida: ilova uchun alohida kirish maʼlumoti.</p>
<p>Bizda tayyor havolalar yoki umumiy roʻyxatlar yoʻq. Sizga faqat sizniki boʻlgan login va parol beriladi. Proksi umuman nima ekanini <a href="/uz/proksi-nima">proksi nima</a> sahifasida oʻqing.</p>`
      },
      {
        h2: 'Telegram uchun proksi sozlash',
        html: `<ol>
<li><a href="/uz/proksi-sotib-olish">Proksi sotib oling</a> va panelda liniya oching.</li>
<li>Telegramda Sozlamalar, keyin Maʼlumotlar va xotira, keyin Proksi boʻlimini oching.</li>
<li>"Proksi qoʻshish" ni bosib SOCKS5 turini tanlang.</li>
<li>Panelda liniya yonida koʻrsatilgan manzil, port, login va parolni kiriting.</li>
<li>Saqlang va ulanish holatini koʻring.</li>
</ol>
<p>Telegram ilovasi SOCKS5 logini va parolini oʻzi qabul qiladi. Brauzerlar bunday qilmaydi, ular uchun HTTP port kerak.</p>`
      },
      {
        h2: 'Qaysi turdagi proksi mos',
        html: `<p>Xabar almashish uchun kam trafik ketadi, shuning uchun narxi past <a href="/uz/datacenter-proksi">datacenter proksi</a> yetarli. Narxi GB uchun ${D} dan. Telefonda mobil operator manzili kerak boʻlsa, <a href="/uz/mobil-proksi">mobil proksi</a> mavjud, narxi ${M} dan.</p>
<p>Aylanuvchi rejimda manzil har soʻrovda almashadi, bu doimiy ulanishli ilova uchun qulay emas. Telegram uchun barqaror seans tanlang: manzil ${S} daqiqagacha oʻzgarmaydi.</p>`
      },
      {
        h2: 'Narx va hisob',
        html: `<p>Har bir GB uchun toʻlanadi, obuna yoʻq. Kripto bilan ${C} dan, karta bilan ${K} dan toʻldirasiz. Birinchi toʻldirishga ${B} qoʻshimcha kredit qoʻshiladi, hisobdagi pul muddati tugamaydi.</p>
<p>Matn xabarlar kam trafik oladi, rasm va video koʻproq. Panelda har bir liniyada qancha GB ishlatilgani koʻrinib turadi.</p>`
      }
    ],
    faqs: [
      { q: 'Telegram proksi nima?', a: `Telegram soʻrovlari oʻtadigan oraliq server. Ilovaning proksi sozlamasiga manzil, port, login va parol kiritiladi.` },
      { q: 'Telegram uchun proksi qanday turda beriladi?', a: `SOCKS5 login va parol bilan. MTProto havolalari berilmaydi.` },
      { q: 'Sizda tayyor roʻyxat bormi?', a: `Yoʻq. Faqat shaxsiy login beriladi, har bir GB uchun toʻlanadi.` },
      { q: 'Telegramda qancha trafik ketadi?', a: `Matn kam, rasm va video koʻp. Panelda ishlatilgan GB koʻrinadi.` },
      { q: 'Faqat Telegram uchun sozlasam, telefonning qolgani oʻzgaradimi?', a: `Yoʻq. Proksi faqat Telegram sozlamasida turadi, boshqa dasturlar odatdagidek ishlaydi.` }
    ]
  },
  {
    market: 'uz',
    slug: 'rezident-proksi',
    group: 'residential',
    nav: 'Rezident proksi',
    pool: 'residential',
    keywords: ['residential proxy', 'rezident proksi'],
    title: 'Residential proxy: rezident proksi, GB uchun toʻlov | CozyProxy',
    description: `Residential proxy, yaʼni rezident proksi: oddiy uy internetidagi manzillar. Davlat tanlanadi, ${R} dan GB uchun toʻlanadi, email bilan roʻyxatdan oʻtish.`,
    h1: 'Residential proxy: rezident proksi nima',
    lead: `Rezident proksi saytga oddiy uy foydalanuvchisi kirgandek koʻrinadigan manzillardan chiqadi. Davlatni tanlaysiz, ishlatgan gigabaytingiz uchun toʻlaysiz. Narxi GB uchun ${R} dan.`,
    sections: [
      {
        h2: 'Residential proxy nima',
        html: `<p>Inglizcha "residential proxy" soʻzi oʻzbekchada "rezident proksi" deb yoziladi. Bu uy internet ulanishiga tegishli manzillar. Saytlar bunday manzilni oddiy odamning ulanishi deb koʻradi.</p>
<p>Agar proksining oʻzi siz uchun yangi boʻlsa, avval <a href="/uz/proksi-nima">proksi nima</a> sahifasini oʻqing.</p>
<p>Uy manzillari odatda bir joyda turadi va oddiy sahifalar bilan ishlaganda eng tabiiy koʻrinadi. Shu sababli rezident proksi koʻpincha birinchi tanlov boʻladi. Ishlatilgan hajm panelda har bir liniya boʻyicha alohida koʻrinadi, shuning uchun xarajatni kuzatib borish oson.</p>`
      },
      {
        h2: 'Kimga mos keladi',
        html: `<ul>
<li>Narx va qidiruv natijalarini boshqa davlat foydalanuvchisi koʻzi bilan koʻrish.</li>
<li>Koʻp soʻrov yuboradigan dasturlarda manzilni almashtirib turish.</li>
<li>Reklama yoki sahifani muayyan davlatdan tekshirish.</li>
</ul>
<p>Tezlik va hajm muhim boʻlsa, <a href="/uz/datacenter-proksi">datacenter proksi</a> arzonroq narxdan boshlanadi. Telefon manzili kerak boʻlsa, <a href="/uz/mobil-proksi">mobil proksi</a> mavjud.</p>`
      },
      {
        h2: 'Aylanuvchi va barqaror rejim',
        html: `<p>Aylanuvchi rejimda har bir soʻrovda yangi manzil chiqadi. Barqaror seansda bir manzil 1 daqiqadan ${S} daqiqagacha qoladi. Ikkalasining narxi bir xil, tanlovni roʻyxat yaratayotganda qilasiz.</p>
<p>Rezident proksida davlat tanlanadi, koʻp joylarda shahar ham. Kichik shaharlarda ayrim paytlarda manzil kam boʻlishi mumkin.</p>`
      },
      {
        h2: 'Narx va toʻlov',
        html: `<p>Hisob dollarda yuritiladi. Kripto bilan har bir toʻldirish ${C} dan, karta bilan ${K} dan boshlanadi, birinchi toʻldirishga ${B} qoʻshimcha kredit beriladi. Bu eng past stavka, hajm oshgani sari GB narxi pasayadi.</p>
<p>Obuna yoʻq, cheksiz tarif ham yoʻq: har bir GB hisoblanadi. Boshlash uchun <a href="/uz/proksi-sotib-olish">proksi sotib olish</a> sahifasiga oʻting.</p>`
      }
    ],
    faqs: [
      { q: 'Rezident proksi nima?', a: `Oddiy uy internetiga tegishli manzillar orqali ishlaydigan proksi. Saytlar uni oddiy foydalanuvchi ulanishi deb koʻradi.` },
      { q: 'Narxi qancha?', a: `GB uchun ${R} dan. Hajm oshgani sari narx pasayadi, toʻliq jadval panelda.` },
      { q: 'Manzil har safar oʻzgaradimi?', a: `Aylanuvchi rejimda har soʻrovda. Barqaror seansda 1 daqiqadan ${S} daqiqagacha bir manzil.` },
      { q: 'Manzil faqat menga tegishlimi?', a: `Yoʻq, manzillar umumiy toʻplamdan beriladi. Login va parol esa faqat sizniki.` },
      { q: 'Davlat va shaharni tanlash mumkinmi?', a: `Davlat tanlanadi, shahar esa toʻplam qamrab olgan joylarda.` }
    ]
  },
  {
    market: 'uz',
    slug: 'mobil-proksi',
    group: 'mobile',
    nav: 'Mobil proksi',
    pool: 'mobile',
    keywords: ['mobile proxy', 'mobil proksi'],
    title: 'Mobile proxy: mobil proksi 4G va 5G, GB bilan | CozyProxy',
    description: `Mobile proxy, yaʼni mobil proksi: mobil aloqa operatorlarining 4G va 5G manzillari. Narxi GB uchun ${M} dan, karta yoki kripto bilan toʻlanadi.`,
    h1: 'Mobile proxy: mobil proksi 4G va 5G manzillar bilan',
    lead: `Mobil proksi saytga telefon orqali kirgandek koʻrinadigan manzillardan chiqadi. Bular mobil aloqa operatorlarining 4G va 5G tarmoqlaridagi manzillar. Narxi GB uchun ${M} dan.`,
    sections: [
      {
        h2: 'Mobile proxy nima',
        html: `<p>"Mobile proxy" inglizcha yozilishi, oʻzbekcha "mobil proksi". Manzil telefon operatoridan keladi. Bunday manzillardan koʻp odam bir vaqtda foydalanadi, shuning uchun saytlar uni oddiy telefon ulanishi deb biladi.</p>
<p>Umuman proksi nima ekanini bilmasangiz, <a href="/uz/proksi-nima">proksi nima</a> sahifasidan boshlang.</p>`
      },
      {
        h2: 'Qachon mobil proksi kerak',
        html: `<ul>
<li>Sayt yoki ilova telefon foydalanuvchisini kutganda.</li>
<li>Mobil versiyadagi narx, reklama yoki sahifani tekshirishda.</li>
<li>Telefon manzilidan chiqadigan dasturlarni sinashda.</li>
</ul>
<p>Mobil manzillar tez almashadi va koʻp foydalanuvchi bir manzildan chiqadi. Sinov uchun avval kichik hajm bilan boshlang, panelda ishlatilgan GB koʻrinib turadi. Mobil manzil bilan ishlaganda sahifalar odatdagidan sekinroq ochilishi mumkin, shuning uchun hajmni oldindan hisoblab qoʻying.</p>
<p>Mobil proksi odatda boshqa turlardan qimmatroq, shuning uchun uni faqat telefon manzili haqiqatan kerak boʻlganda tanlang. Boshqa variantlar: uy manzillari uchun <a href="/uz/rezident-proksi">rezident proksi</a>, server manzillari uchun <a href="/uz/datacenter-proksi">datacenter proksi</a>.</p>`
      },
      {
        h2: 'Hisobda nima kerak',
        html: `<p>Yangi mobil liniyani ochish uchun hisobda taxminan 1 GB mobil kreditga yetadigan mablagʻ boʻlishi kerak. Barcha davlatlarda mobil toʻplam yoʻq, davlat sahifalarida bu koʻrsatilgan.</p>
<p>Manzil aylanuvchi yoki barqaror rejimda beriladi. Barqaror seans 1 daqiqadan ${S} daqiqagacha davom etadi. Ikkalasining narxi bir xil.</p>`
      },
      {
        h2: 'Narx va toʻlov',
        html: `<p>Mobil proksi GB uchun ${M} dan boshlanadi. Hajm koʻp toʻldirilgan sari narx pasayadi. Birinchi toʻldirishdan keyin hisobingizga ${B} qoʻshimcha kredit tushadi. Minimal toʻldirish: kripto ${C}, karta ${K}.</p>
<p>Har bir GB hisoblanadi, cheksiz tarif yoʻq. Oʻzbekiston uchun alohida sahifa bor: <a href="/uz/ozbekiston-proksi">Oʻzbekiston proksi</a>.</p>`
      }
    ],
    faqs: [
      { q: 'Mobil proksi nima?', a: `Mobil aloqa operatorlarining 4G va 5G tarmoqlaridagi manzillar orqali ishlaydigan proksi.` },
      { q: 'Narxi qancha?', a: `GB uchun ${M} dan. Hajm oshgani sari narx pasayadi.` },
      { q: 'Liniya ochish uchun qancha pul kerak?', a: `Hisobda taxminan 1 GB mobil kreditga yetadigan mablagʻ boʻlishi kerak.` },
      { q: 'Barcha davlatlarda mobil proksi bormi?', a: `Yoʻq. Mobil toʻplam bor davlatlar panelda va davlat sahifalarida koʻrsatiladi.` },
      { q: 'Manzil qancha vaqt saqlanadi?', a: `Barqaror seansda 1 daqiqadan ${S} daqiqagacha. Aylanuvchi rejimda har soʻrovda yangi manzil.` }
    ]
  },
  {
    market: 'uz',
    slug: 'datacenter-proksi',
    group: 'datacenter',
    nav: 'Datacenter proksi',
    pool: 'datacenter',
    keywords: ['datacenter proksi'],
    title: 'Datacenter proksi: server manzillar, GB bilan | CozyProxy',
    description: `Datacenter proksi: serverlardagi manzillar, GB uchun ${D} dan. Hajmi katta, narxi past. Davlatni tanlaysiz, ishlatganingiz uchun toʻlaysiz, email bilan roʻyxat.`,
    h1: 'Datacenter proksi: server manzillar va past narx',
    lead: `Datacenter proksi ma'lumotlar markazidagi serverlarning manzillaridan chiqadi. Bu uchta turdan eng past narxli: GB uchun ${D} dan. Hajm katta, soʻrovlar koʻp boʻlgan ishlar uchun qulay.`,
    sections: [
      {
        h2: 'Datacenter proksi nima',
        html: `<p>Datacenter proksi uy yoki telefon emas, server manzillaridan foydalanadi. Saytlar bunday manzilni server ulanishi deb koʻradi. Ular odatda tez ishlaydi, narxi esa uch turning eng pasti.</p>
<p>Bunday proksi katta hajmda sahifa yuklaganda yoki koʻp soʻrov yuborganda qulay: har bir GB arzon hisoblanmaydi, lekin kam toʻlov ketadi va hisobni oson nazorat qilasiz. Sinov uchun kichik hajm bilan boshlab, keyin kengaytirsangiz boʻladi.</p>
<p>Proksi nimaligini <a href="/uz/proksi-nima">proksi nima</a> sahifasida oddiy tilda oʻqing.</p>`
      },
      {
        h2: 'Qachon datacenter yetarli',
        html: `<ul>
<li>Koʻp hajmli soʻrovlar, bunda GB narxi muhim.</li>
<li>Oddiy sahifalarni tekshirish va sinov ishlari.</li>
<li>Telegram kabi ilovada ishlash uchun <a href="/uz/telegram-proksi">SOCKS5 login</a>.</li>
</ul>
<p>Sayt oddiy foydalanuvchi ulanishini kutsa, <a href="/uz/rezident-proksi">rezident proksi</a> yoki <a href="/uz/mobil-proksi">mobil proksi</a> mosroq.</p>`
      },
      {
        h2: 'Davlat va rejim',
        html: `<p>Datacenter qamrovi davlatlar boʻyicha oʻzgaradi va roʻyxat yaratilganda jonli koʻrsatiladi. Shuning uchun muayyan davlatga va'da bermaymiz. Kerakli davlat roʻyxatda boʻlmasa, rezident turini sinab koʻring.</p>
<p>Aylanuvchi rejimda har soʻrovda yangi manzil, barqaror seansda 1 daqiqadan ${S} daqiqagacha bir manzil. Narx bir xil. Manzillar umumiy toʻplamdan beriladi, login va parol faqat sizniki.</p>`
      },
      {
        h2: 'Narx va toʻlov',
        html: `<p>Narx GB uchun ${D} dan boshlanadi va hajm oshgani sari pasayadi. Hisobni kripto bilan ${C} dan yoki karta bilan ${K} dan toʻldirasiz. Birinchi toʻldirish ${B} bonus bilan keladi.</p>
<p>Obuna yoʻq. Har bir GB hisoblanadi, cheksiz tarif yoʻq. Boshlash uchun <a href="/uz/proksi-sotib-olish">proksi sotib olish</a> sahifasiga oʻting.</p>`
      }
    ],
    faqs: [
      { q: 'Datacenter proksi nima?', a: `Ma'lumotlar markazidagi serverlarning manzillari orqali ishlaydigan proksi.` },
      { q: 'Narxi qancha?', a: `GB uchun ${D} dan. Hajm oshgani sari narx pasayadi.` },
      { q: 'Har bir davlatda datacenter proksi bormi?', a: `Qamrov oʻzgaradi va roʻyxat yaratilganda jonli koʻrsatiladi, shuning uchun muayyan davlatga va'da bermaymiz.` },
      { q: 'Rezident proksidan farqi nima?', a: `Rezident manzillari uy internetidan, datacenter manzillari serverlardan. Datacenter narxi pastroq.` },
      { q: 'Aylanuvchi rejim bormi?', a: `Ha. Har soʻrovda yangi manzil yoki 1 daqiqadan ${S} daqiqagacha bir manzil.` }
    ]
  },
  {
    market: 'uz',
    slug: 'ozbekiston-proksi',
    group: 'geo-uz',
    nav: 'Oʻzbekiston proksi',
    keywords: ['uzbekistan proxy', 'uzbekistan ip', "o'zbekiston proksi"],
    title: 'Uzbekistan proxy: Oʻzbekiston IP, GB bilan | CozyProxy',
    description: `Uzbekistan proxy, yaʼni Oʻzbekiston proksi: rezident va mobil manzillar, Toshkentdan Urganchgacha. Narx GB uchun ${R} dan, karta yoki kripto.`,
    h1: 'Uzbekistan proxy: Oʻzbekiston IP manzillari',
    lead: `Oʻzbekiston proksi sizning dasturingizni oʻzbek foydalanuvchisi kabi koʻrsatadi. Rezident va mobil manzillar mavjud. Davlatni tanlaysiz, ishlatgan GB uchun toʻlaysiz.`,
    sections: [
      {
        h2: 'Oʻzbekiston IP manzili nima uchun kerak',
        html: `<p>Koʻp saytlar tashrif buyuruvchining davlatiga qarab sahifani oʻzgartiradi. Oʻzbekistondan tashqarida turgan odam uchun mahalliy natija boshqacha chiqadi. "Uzbekistan IP" manzili sahifani toshkentlik foydalanuvchi koʻrgandek koʻrish imkonini beradi.</p>
<p>Misollar: olx.uz eʼlonlari, google.co.uz qidiruv natijasi, mahalliy doʻkonlardagi narx va aksiyalar, reklamaning oʻzbek tilidagi koʻrinishi. Bularni oʻzingiz joylashgan joydan emas, oʻsha davlat manzili bilan tekshirasiz.</p>`
      },
      {
        h2: 'Qaysi turdagi proksi mavjud',
        html: `<p>Oʻzbekiston uchun ikki xil manzil bor:</p>
<ul>
<li><strong><a href="/uz/rezident-proksi">Rezident proksi</a></strong>: uy internetidagi manzillar, GB uchun ${R} dan.</li>
<li><strong><a href="/uz/mobil-proksi">Mobil proksi</a></strong>: mobil operator manzillari, GB uchun ${M} dan.</li>
</ul>
<p>Oʻzbekiston uchun datacenter qamroviga va'da bermaymiz: u oʻzgaradi va roʻyxat yaratilganda koʻrsatiladi.</p>`
      },
      {
        h2: 'Shaharlar',
        html: `<p>Rezident toʻplamda shahar tanlash mumkin. Oʻzbekiston uchun tanlovda Toshkent, Samarqand, Nukus, Qarshi, Urganch va Chirchiq bor. Kichikroq shaharda bir lahzada tayyor manzil soni oz boʻlishi mumkin.</p>
${facts([
  ['Davlat', 'Oʻzbekiston'],
  ['Turlari', 'rezident va mobil'],
  ['Shaharlar', 'Toshkent, Samarqand, Nukus, Qarshi, Urganch, Chirchiq'],
  ['Rejim', `aylanuvchi yoki barqaror seans, 1 daqiqadan ${S} daqiqagacha`]
])}`
      },
      {
        h2: 'Bir misol: narxni hisoblash',
        html: `<p>Aytaylik, siz Oʻzbekiston narxlarini tekshirmoqchisiz va bir sahifa taxminan 2 MB oladi. 500 sahifa taxminan 1 GB boʻladi. Rezident proksida bu eng past stavka bilan ${R} turadi. Hisobingizni kripto bilan ${C} dan boshlab toʻldirasiz va ishlatgan hajmingiz uchun yechiladi.</p>
<p>Natijani <a href="/uz/mening-ip-manzilim">mening IP manzilim</a> sahifasida tekshiring: oynada Oʻzbekiston chiqishi kerak. Karta bilan ${K} dan boshlanadi. Toʻliq tushuntirish: <a href="/uz/proksi-sotib-olish">proksi sotib olish</a>.</p>`
      }
    ],
    faqs: [
      { q: 'Oʻzbekiston proksi nima beradi?', a: `Dasturingiz internetga Oʻzbekiston manzilidan chiqadi. Saytlar sizni oʻsha davlatdagi foydalanuvchi deb koʻradi.` },
      { q: 'Qaysi shaharlar bor?', a: `Toshkent, Samarqand, Nukus, Qarshi, Urganch va Chirchiq.` },
      { q: 'Mobil Oʻzbekiston manzillari bormi?', a: `Ha, mobil toʻplam mavjud. Hisobda taxminan 1 GB mobil kreditga yetadigan mablagʻ boʻlishi kerak.` },
      { q: 'Narxi qancha?', a: `Rezident GB uchun ${R} dan, mobil ${M} dan. Hajm oshgani sari narx pasayadi.` },
      { q: 'Datacenter Oʻzbekiston manzillari bormi?', a: `Datacenter qamrovi oʻzgaradi va roʻyxat yaratilganda koʻrsatiladi, shuning uchun va'da bermaymiz.` }
    ]
  }
]
