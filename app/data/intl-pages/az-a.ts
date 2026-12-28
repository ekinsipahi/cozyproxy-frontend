/**
 * Azerbaijani (az, Latin script) pages of CozyProxy, part A: buying, the guide,
 * the three pools, Telegram, Azerbaijan and the address box. Figures come from az-util.ts.
 */
import type { IntlPage } from '../intl-markets'
import { R, M, D, C, K, S, B, over, facts } from './az-util'

const num = (s: string) => Number(s.replace('$', ''))
const usd2 = (x: number) => `$${x.toFixed(2)}`
const azPool = over('AZ')

export const AZ_A: IntlPage[] = [
  {
    market: 'az',
    slug: 'proksi-almaq',
    group: 'home',
    nav: 'Proksi almaq',
    pool: 'datacenter',
    keywords: ['proksi server', 'proxy server', 'proxy', 'proksi', 'anonim proxy', 'proxy satın al', 'proksi almaq', 'proksi satın al', 'proxy almaq', 'gb başına proksi'],
    title: 'Proksi server almaq: ölkə seçin, GB ilə ödəyin | CozyProxy',
    description: `Proksi server almaq üç addımdır: ölkəni seçin, logini köçürün, işlətdiyiniz GB üçün ödəyin. Kriptovalyuta ${C}-dan, kart ${K}-dan. Abunə yoxdur.`,
    h1: 'Proksi server almaq: üç sadə addım',
    lead: `Proksi server sizinlə sayt arasında dayanan vasitəçidir. Sayt sizin ünvanınızı yox, proksinin ünvanını və ölkəsini görür. CozyProxy-də ölkəni seçirsiniz, verilən logini brauzerə və ya tətbiqə köçürürsünüz, sonra yalnız işlətdiyiniz məlumat üçün ödəyirsiniz. Heç bir texniki biliyə ehtiyac yoxdur.`,
    sections: [
      {
        h2: 'Proksi almaq necə işləyir',
        html: `<p>Proksi almaq burada kirayəyə maşın götürmək demək deyil. Siz bir ünvan hovuzuna qoşulursunuz və hər xətt dörd şeydən ibarətdir: ünvan, port (ünvanın "qapı nömrəsi"), istifadəçi adı və parol.</p>
<ol>
<li><strong>Ölkəni seçin.</strong> Saytlar sizi həmin ölkədən gələn kimi görəcək.</li>
<li><strong>Loginı köçürün.</strong> Dörd məlumatı brauzerin və ya tətbiqin proksi ayarlarına yapışdırın. Yerinə yetirmək çətindirsə, <a href="/az/proksi-nedir">proksi nədir</a> bələdçisində hər şey sadə dillə izah olunub.</li>
<li><strong>İşlətdiyinizə görə ödəyin.</strong> Hesabınızı artırırsınız, GB-lar istifadə etdikcə azalır.</li>
</ol>
<p>Köçürdüyünüz login yalnız ayarladığınız brauzerdə və ya tətbiqdə işləyir. Bütün cihaz üçün proksi qurulmur.</p>`,
      },
      {
        h2: 'Hansı növü seçməli',
        html: `<p>CozyProxy-də üç növ var və hamısı eyni hesabdan ödənilir:</p>
<ul>
<li><a href="/az/rezidensial-proksi">Rezidensial proksi</a>: ev internet bağlantılarının ünvanları. ${R}/GB-dan başlayır.</li>
<li><a href="/az/mobil-proksi">Mobil proksi</a>: mobil operatorların 4G və 5G ünvanları. ${M}/GB-dan başlayır.</li>
<li><a href="/az/datasenter-proksi">Datasenter proksi</a>: serverlərdən çıxan ünvanlar, ən aşağı başlanğıc qiymət. ${D}/GB-dan başlayır.</li>
</ul>
<p>Bunlar ən aşağı qiymətlərdir. Hesabı nə qədər böyük məbləğlə artırsanız, GB qiyməti bir o qədər düşür. Qiymət cədvəli qeydiyyatdan sonra hesabda görünür.</p>`,
      },
      {
        h2: 'Necə hesablanır: GB ilə ödəniş',
        html: `<p>GB məlumat ölçüsü vahididir. Təxminən 400 adi veb səhifə bir GB edir, şəkil və video çox olan səhifələr daha çox aparır. Aylıq abunə və ya icarə müddəti yoxdur. Hər GB ödənişlidir və yalnız işlətdiyiniz qədəri hesabdan çıxılır.</p>
<p>Hesabdakı kredit müddətsiz qalır, vaxtı bitmir, heç nə avtomatik yenilənmir. İlk artırmaya əlavə ${B} kredit verilir. Qiymət belə işləyir: sabit aylıq məbləğ yox, gb başına proksi ödənişi.</p>`,
      },
      {
        h2: 'Ödəniş və qeydiyyat',
        html: `<p>Hesabı kriptovalyuta ilə ${C}-dan, kartla ${K}-dan başlayaraq artıra bilərsiniz. Kartla proksi almaq 3-D Secure təsdiqi tələb edir. Kriptovalyuta tərəfində Bitcoin, Monero, USDT, Ethereum, Litecoin, USDC və Solana qəbul edilir. Hesab dollarla aparılır.</p>
<p>Qeydiyyat üçün yalnız e-poçt və parol lazımdır. Şəxsiyyət vəsiqəsi, selfi və ya telefon nömrəsi istənmir. Saxlanan məlumat: e-poçt, hər xətt üzrə işlənən GB və artırmalar. Baxdığınız saytlar və məzmun saxlanmır.</p>`,
      },
      {
        h2: 'Axtarışda necə yazılır',
        html: `<p>Azərbaycanda insanlar bu mövzunu müxtəlif cür yazır: <code>proksi</code>, <code>proxy</code>, <code>proxy server</code>, <code>proxy satın al</code> və ya <code>proksi satın al</code>. Bəziləri sadəcə proxy almaq yazır. Hamısı eyni şeyi axtarır: ünvanı və ölkəni seçməyə imkan verən xətt. İstədiyiniz ölkə Azərbaycandırsa, <a href="/az/azerbaycan-proksi">Azərbaycan proksisi</a> səhifəsinə baxın. Anonim proxy sözü ilə nə nəzərdə tutulursa, bilin ki, proksi şifrələmir və cihazınızı gizlətmir: yalnız sayta göstərilən ünvanı dəyişir.</p>`,
      },
    ],
    faqs: [
      { q: 'Proksi server almaq üçün texniki bilik lazımdır?', a: 'Xeyr. Dörd şeyi köçürürsünüz: ünvan, port, istifadəçi adı və parol. Onları brauzerin və ya tətbiqin proksi ayarlarına yapışdırırsınız. İlişib qalsanız, hesabdan bilet açın, cavab insan tərəfindən ingilis dilində (türk dilində də) verilir.' },
      { q: 'Nə qədər GB lazım olacaq?', a: 'Bu, nə etdiyinizdən asılıdır. Adi səhifələr az, şəkil və video çox məlumat aparır. Əksər istifadəçilər ən kiçik artırma ilə başlayıb nə qədər çatdığına baxır. İşlənməyən hissə hesabda qalır.' },
      { q: 'Aylıq abunə var?', a: 'Xeyr. Abunə və icarə müddəti yoxdur. Hər GB ödənişlidir, hesabdakı kredit isə müddətsiz qalır.' },
      { q: 'Hansı ödəniş üsulları var?', a: `Kriptovalyuta ${C}-dan, bank kartı ${K}-dan başlayır. Başqa üsul yoxdur.` },
      { q: 'Proksi VPN ilə eynidir?', a: 'Yox. Proksi yalnız ayarladığınız brauzer və ya tətbiq üçün işləyir, şifrələmir. Fərqi proksi nədir səhifəsində ətraflı oxuyun.' },
      { q: 'Tələb olunan şəxsi məlumat nədir?', a: 'Yalnız e-poçt və parol. Şəxsiyyət sənədi, selfi və ya telefon nömrəsi istənmir.' },
    ],
  },

  {
    market: 'az',
    slug: 'proksi-nedir',
    group: 'guide-proxy',
    nav: 'Proksi nədir',
    keywords: ['proksi nədir', 'proksi sayt', 'proxy sayt', 'proxy nedir', 'proksi internet', 'ip ünvanı', 'proxy nədir', 'proksi necə işləyir', 'proksi server nədir', 'proksi və vpn', 'vpn və proksi fərqi'],
    title: 'Proksi nədir? Sadə dillə izah | CozyProxy',
    description: 'Proksi nədir, proksi sayt ilə şəxsi proksi arasında fərq nədir, proksi necə işləyir və VPN-dən nə ilə seçilir. İlk dəfə eşidənlər üçün sadə izah.',
    h1: 'Proksi nədir? Sadə dillə izah',
    lead: 'Proksi internetdə sizinlə sayt arasında dayanan vasitəçidir. Siz sorğunu əvvəlcə proksiyə göndərirsiniz, sayta isə proksi çatdırır. Beləcə sayt sizin yox, proksinin ünvanını və ölkəsini görür. Bu bələdçi heç vaxt proksi işlətməmiş adam üçündür.',
    sections: [
      {
        h2: 'IP ünvanı nədir və proksi onu necə dəyişir',
        html: `<p>İnternetə qoşulanda cihazınıza bir rəqəm sırası verilir. Buna IP ünvanı deyilir. Saytlar bu ünvandan sizin təxmini ölkənizi görür. Proksi necə işləyir sualının cavabı buradadır: sorğunuz proksi serverdən keçir və sayta proksinin ünvanı ilə çatır.</p>
<p>Bəs proksi server nədir? Bu, ünvanı olan və sizin əvəzinizə sayta müraciət edən kompüterdir. Ünvanı, portu (qapı nömrəsi), istifadəçi adını və parolu brauzerə yazırsınız, qalanını proksi görür.</p>`,
      },
      {
        h2: 'Proksi sayt nədir və şəxsi proksidən fərqi',
        html: `<p>Proksi sayt, yəni axtarışda <code>proksi sayt</code> və ya <code>proxy sayt</code> yazanda tapılan səhifə, ünvan sətri olan veb səhifədir. Orada başqa saytın ünvanını yazırsınız və səhifə onu sizin əvəzinizə açır. Belə sayt tək səhifə üçün işləyir, ayarlamaq lazım deyil, amma brauzerdəki və ya tətbiqdəki digər fəaliyyətinizə aid deyil.</p>
<p>Şəxsi ödənişli proksi başqa şeydir. Onu özünüz brauzerdə və ya tətbiqdə ayarlayırsınız, login və parolla qoruyursunuz, ölkəni siz seçirsiniz. CozyProxy məhz bu ikinci növü satır. Biz proksi sayt saxlamırıq və ünvan siyahısı da vermirik. Hər GB ödənişlidir, hesabınız isə yalnız sizindir.</p>`,
      },
      {
        h2: 'Proksi və VPN: fərq nədir',
        html: `<p>Proksi və VPN tez-tez qarışdırılır. VPN bütün cihazın trafikini bir yerə yönəldir və şifrələyir. Proksi isə yalnız içində ayarlandığı brauzerə və ya tətbiqə aid olur və şifrələmir. VPN və proksi fərqi budur: proksi dar, lakin dəqiqdir, ölkəni hər dəfə seçə bilərsiniz, hətta hər sorğuda yeni ünvan ala bilərsiniz.</p>
<p>CozyProxy VPN deyil. Burada yalnız proksi satılır.</p>`,
      },
      {
        h2: 'Proksi internet nə üçün işlədilir',
        html: `<ul>
<li>Başqa ölkənin istifadəçisi kimi qiymət və axtarış nəticələrinə baxmaq.</li>
<li>Reklamın başqa ölkədə necə göründüyünü yoxlamaq.</li>
<li>Bir ünvandan çoxlu sorğu göndərməmək üçün sorğuları ünvanlara bölmək.</li>
</ul>
<p>Proksi internet bağlantınızı sürətləndirmir və dəyişmir, yalnız sayta görünən ünvanı dəyişir. Bunu <a href="/az/proksi-yoxlayici">ünvan qutusu</a> ilə yoxlaya bilərsiniz.</p>`,
      },
      {
        h2: 'CozyProxy-də üç addım',
        html: `<ol>
<li>Ölkəni seçin.</li>
<li>Ünvanı, portu, istifadəçi adını və parolu brauzerə və ya tətbiqə köçürün.</li>
<li>İşlətdiyiniz məlumat üçün ödəyin: GB başına, aylıq yox.</li>
</ol>
<p>Hazırsınızsa, <a href="/az/proksi-almaq">proksi almaq</a> səhifəsinə keçin. Növləri müqayisə etmək üçün <a href="/az/rezidensial-proksi">rezidensial</a>, <a href="/az/mobil-proksi">mobil</a> və <a href="/az/datasenter-proksi">datasenter</a> səhifələrinə baxın.</p>
<p>Türkcə yazanlar bunu <code>proxy nedir</code>, bəziləri <code>proxy nədir</code> kimi yazır. Cavab eynidir.</p>`,
      },
    ],
    faqs: [
      { q: 'Proksi nədir, bir cümlə ilə?', a: 'Sizinlə sayt arasındakı vasitəçi: sayt sizin ünvanınızı yox, proksinin ünvanını və ölkəsini görür.' },
      { q: 'Proksi sayt ilə CozyProxy arasında fərq nədir?', a: 'Proksi sayt ünvan yazdığınız veb səhifədir. CozyProxy isə özünüzün brauzerdə və ya tətbiqdə ayarladığınız şəxsi ödənişli proksi verir. Biz proksi sayt saxlamırıq və siyahı vermirik.' },
      { q: 'Proksi şifrələyir?', a: 'Xeyr. Proksi yalnız sayta görünən ünvanı dəyişir. Şifrələmə VPN işidir.' },
      { q: 'Bütün cihaz üçün işləyir?', a: 'Xeyr. Yalnız proksi ayarladığınız brauzer və ya tətbiq üçün.' },
      { q: 'Hər dəfə yeni ünvan almaq olar?', a: `Bəli. Rotasiya (hər sorğuda yeni ünvan) və ya sabit sessiya (eyni ünvan 1 dəqiqədən ${S} dəqiqəyə qədər) seçilir. Qiymət eynidir.` },
      { q: 'Nə qədər başlanğıc lazımdır?', a: `Kriptovalyuta ilə ${C}, kartla ${K}. Kredit müddətsiz qalır.` },
    ],
  },

  {
    market: 'az',
    slug: 'rezidensial-proksi',
    group: 'residential',
    nav: 'Rezidensial proksi',
    pool: 'residential',
    keywords: ['residential proxy', 'rezidensial proksi', 'ev proksisi', 'rotating proxy'],
    title: 'Residential proxy: rezidensial proksi, GB ilə | CozyProxy',
    description: `Residential proxy yəni rezidensial proksi: ev bağlantılarının ünvanları. Ölkə seçin, hər sorğuda yeni ünvan alın. ${R}/GB-dan, işlətdiyiniz qədər.`,
    h1: 'Residential proxy: ev bağlantılarının ünvanları',
    lead: `Rezidensial proksi adi evdə internetə qoşulan adamın ünvanı kimi görünən proksidir. Saytlar ünvanı serverə yox, ev istifadəçisinə aid kimi görür. CozyProxy-də bu növ ${R}/GB-dan başlayır və yalnız işlətdiyiniz məlumat üçün ödəyirsiniz.`,
    sections: [
      {
        h2: 'Residential proxy nədir',
        html: `<p>Azərbaycan axtarışında çoxları ingiliscə <code>residential proxy</code> yazır. Mənası: ünvanlar ev internet provayderlərinin bağlantılarından gəlir. Odur ki, bu, rezidensial proksi və ya ev proksisi adlanır. Sayt qarşısında adi ev istifadəçisi kimi görünürsünüz.</p>
<p>Ünvan sizin cihazınızın yox, proksinin ünvanıdır. Proksinin ümumi izahı üçün <a href="/az/proksi-nedir">proksi nədir</a> bələdçisinə baxın.</p>`,
      },
      {
        h2: 'Rotating proxy: hər sorğuda yeni ünvan',
        html: `<p>Rotating proxy, yəni fırlanan proksi, hər yeni sorğuda başqa ünvan verir. Alternativ sabit sessiyadır: eyni ünvan 1 dəqiqədən ${S} dəqiqəyə qədər qalır. İkisi eyni qiymətdədir, siz xətt yaradanda seçirsiniz.</p>
<p>Ünvanlar ümumi hovuzdan götürülür. Bir ünvanın yalnız sizə məxsus olacağı vəd edilmir. Yalnız login və parol şəxsidir.</p>`,
      },
      {
        h2: 'Ölkə və şəhər seçimi',
        html: `<p>Ölkəni hər üç növdə seçmək olur. Şəhər isə rezidensial növdə, hovuzun əhatə etdiyi yerlərdə seçilir. Kiçik şəhərlərdə bir anda az ünvan ola bilər, böyük həcm üçün ölkəni və ya iri şəhəri seçmək daha rahatdır. Cəmi 180-dən çox ölkədə 26 milyondan çox ünvan var. Konkret ölkə üçün <a href="/az/azerbaycan-proksi">Azərbaycan proksisi</a> səhifəsinə baxa bilərsiniz.</p>`,
      },
      {
        h2: 'Qiymət və ödəniş',
        html: `<p>Başlanğıc qiymət ${R}/GB-dır. Hesabı nə qədər böyük məbləğlə artırsanız, GB qiyməti bir o qədər aşağı düşür və əldə edilən qiymət geri qalxmır. Hər GB ödənişlidir, kredit müddətsiz qalır. Ətraflı: <a href="/az/proksi-almaq">proksi almaq</a>. Rezidensial və başqa növlər arasında seçim etmək üçün <a href="/az/datasenter-proksi">datasenter proksi</a> səhifəsinə də baxın.</p>`,
      },
    ],
    faqs: [
      { q: 'Rezidensial proksi nə üçün lazımdır?', a: 'Saytlara adi ev istifadəçisi kimi görünmək üçün: qiymət, axtarış nəticələri və reklamın başqa ölkədə necə göründüyünü yoxlamaq üçün.' },
      { q: 'Hər sorğuda ünvan dəyişir?', a: 'Rotasiya rejimində bəli. Sabit sessiyada eyni ünvan seçdiyiniz müddət qədər qalır.' },
      { q: 'Ünvan yalnız mənə məxsus olur?', a: 'Xeyr. Ünvanlar ümumi hovuzdan gəlir. Login və parol isə yalnız sizindir.' },
      { q: 'Qiymət nə qədərdir?', a: `${R}/GB-dan başlayır. Böyük artırma ilə GB qiyməti düşür.` },
      { q: 'Brauzerdə SOCKS5 işləyir?', a: 'Chrome və Firefox SOCKS5 proksiyə parolla daxil ola bilmir. Brauzer üçün eyni xəttin HTTP portundan istifadə edin. Port hesabda xəttin yanında yazılıb.' },
    ],
  },

  {
    market: 'az',
    slug: 'mobil-proksi',
    group: 'mobile',
    nav: 'Mobil proksi',
    pool: 'mobile',
    keywords: ['mobil proxy', '4g proxy', 'mobil proksi', '4g proksi'],
    title: 'Mobil proxy: 4G və 5G proksi ünvanları, GB ilə | CozyProxy',
    description: `Mobil proxy yəni mobil proksi: operatorların 4G və 5G ünvanları. Ölkə seçin, hər GB üçün ödəyin, ${M}/GB-dan. Abunə yoxdur, kredit qalır.`,
    h1: 'Mobil proxy: 4G və 5G operator ünvanları',
    lead: `Mobil proksi ünvanını mobil operatorun şəbəkəsindən götürür, yəni sayt qarşısında telefon istifadəçisi kimi görünürsünüz. CozyProxy-də mobil xətlər ${M}/GB-dan başlayır. Hər GB ödənişlidir, abunə yoxdur.`,
    sections: [
      {
        h2: 'Mobil proxy nədir',
        html: `<p>Çoxları bunu <code>mobil proxy</code> və ya <code>4g proxy</code> kimi yazır. Mənası aydındır: ünvan evdən yox, operatorun 4G və ya 5G şəbəkəsindən gəlir. Beləliklə, saytlar mobil bağlantını gözlədiyi yerdə sizi telefon istifadəçisi kimi görür.</p>
<p>Mobil proksi telefonunuzu istifadə etmir. Hovuzdakı ünvanlar sizin cihazınızdan asılı deyil.</p>
<p>Operator ünvanı çoxlu abunəçi ilə paylaşılır. Ona görə sayt bir ünvana baxıb tək adamı müəyyən edə bilməz. Bu xüsusiyyət mobil şəbəkənin işləmə qaydasından irəli gəlir, bizim vədimiz deyil. Nəticə saytdan asılıdır.</p>`,
      },
      {
        h2: 'Kimə uyğundur',
        html: `<ul>
<li>Mobil tətbiqlərdə və ya mobil səhifələrdə nəyin necə göründüyünü yoxlayanlara.</li>
<li>Başqa ölkənin operator ünvanı ilə qiymət və reklam baxanlara.</li>
<li>Ev ünvanlarını artıq sınayıb mobil növünə keçmək istəyənlərə.</li>
</ul>
<p>Hər ölkədə mobil hovuz yoxdur. Hansı ölkələrdə olduğunu xətt yaradanda görürsünüz. Ev ünvanları üçün <a href="/az/rezidensial-proksi">rezidensial proksi</a> səhifəsinə baxın.</p>`,
      },
      {
        h2: '4G proksi necə başlayır',
        html: `<p>Yeni mobil xətt açmaq üçün hesabda təxminən 1 GB mobil kredit olmalıdır. 4G proksi üçün də eyni qayda var. Əvvəlcə hesabı ${C}-dan kriptovalyuta ilə və ya ${K}-dan kartla artırırsınız, ilk artırmaya ${B} əlavə kredit düşür. Sonra ölkəni seçib logini köçürürsünüz. Login üç hissədən ibarətdir: ünvan, port və istifadəçi adı ilə parol. Telefonda və ya kompüterdə hansı tətbiqi istifadə edirsinizsə, onun proksi ayarına yazırsınız. Addımlar <a href="/az/proksi-almaq">proksi almaq</a> səhifəsində yazılıb.</p>`,
      },
      {
        h2: 'Rotasiya və sabit sessiya',
        html: `<p>Hər sorğuda yeni ünvan və ya 1 dəqiqədən ${S} dəqiqəyə qədər eyni ünvan seçə bilərsiniz. Qiymət eynidir. Mobil ünvanlar da ümumi hovuzdandır, yalnız sizə məxsus deyil. Proksinin əsasını bilmirsinizsə, <a href="/az/proksi-nedir">proksi nədir</a> səhifəsindən başlayın.</p>`,
      },
    ],
    faqs: [
      { q: 'Mobil proksi nə ilə rezidensialdan fərqlənir?', a: 'Mobil proksinin ünvanı operatorun 4G və ya 5G şəbəkəsindən, rezidensialın ünvanı ev bağlantılarından gəlir.' },
      { q: 'Qiymət nə qədərdir?', a: `${M}/GB-dan başlayır. Hesabı böyük məbləğlə artırdıqca GB qiyməti düşür.` },
      { q: 'Hər ölkədə mobil proksi var?', a: 'Xeyr. Hər ölkədə mobil hovuz olmur. Xətt yaradanda siyahıda görünür.' },
      { q: 'Xətt açmaq üçün nə lazımdır?', a: 'Hesabda təxminən 1 GB mobil kredit. Yeni xətt ondan sonra açılır.' },
      { q: 'Ünvan yalnız mənə məxsusdur?', a: 'Yox, ünvanlar ümumi hovuzdan gəlir. Yalnız login və parol şəxsidir.' },
    ],
  },

  {
    market: 'az',
    slug: 'datasenter-proksi',
    group: 'datacenter',
    nav: 'Datasenter proksi',
    pool: 'datacenter',
    keywords: ['datacenter proxy', 'ipv4 proxy', 'datasenter proksi', 'sürətli proksi', 'ipv4 proksi'],
    title: 'Datacenter proxy: datasenter proksi, GB ilə | CozyProxy',
    description: `Datacenter proxy yəni datasenter proksi: serverlərdən çıxan ünvanlar, ən aşağı başlanğıc qiymət ${D}/GB. Ölkə seçin, işlətdiyiniz GB-a görə ödəyin.`,
    h1: 'Datacenter proxy: server ünvanları',
    lead: `Datasenter proksinin ünvanı ev və ya operator şəbəkəsindən yox, data mərkəzindəki serverdən gəlir. Üç növün ən aşağı başlanğıc qiyməti budur: ${D}/GB. Hər GB ödənişlidir və kredit müddətsiz qalır.`,
    sections: [
      {
        h2: 'Datacenter proxy nədir',
        html: `<p>Datacenter proxy, azərbaycanca desək datasenter proksi, ünvanları data mərkəzlərində, yəni böyük server otaqlarında yerləşən proksidir. Saytlar bunu ev istifadəçisinin yox, serverin ünvanı kimi görür. Əvəzində ən sərfəli GB qiyməti buradadır.</p>
<p>Bütün çıxış ünvanlarımız IPv4 formatındadır. Sizə ipv4 proxy və ya ipv4 proksi lazımdırsa, bu növdə də, digərlərində də eyni forma var. IPv4 köhnə və ən geniş yayılmış ünvan formasıdır: nöqtələrlə ayrılmış dörd rəqəm qrupu, məsələn 203.0.113.5 kimi.</p>`,
      },
      {
        h2: 'Kimə uyğundur',
        html: `<ul>
<li>Saytın xarici istifadəçiyə göstərdiyi səhifəni yoxlayanlara.</li>
<li>Çoxlu sorğunu bir neçə ünvana bölmək istəyənlərə.</li>
<li>Qiymət baxımından ən aşağı GB tələb edənlərə.</li>
</ul>
<p>Saytların ev istifadəçisi gözlədiyi yerlərdə <a href="/az/rezidensial-proksi">rezidensial proksi</a>, telefon gözlədiyi yerlərdə <a href="/az/mobil-proksi">mobil proksi</a> daha uyğundur.</p>`,
      },
      {
        h2: 'Sürətli proksi sualı',
        html: `<p>Axtarışda tez-tez <code>sürətli proksi</code> yazılır. Sürət çox şeydən asılıdır: ölkədən, saytdan, vaxtdan. Biz sürət rəqəmi vəd etmirik. Datasenter ünvanları serverdən gəldiyi üçün bir çox hallarda yaxşı işləyir, lakin dəqiq nəticəni yalnız öz işinizdə sınaya bilərsiniz. Kiçik artırma ilə başlamaq məhz bunun üçündür.</p>`,
      },
      {
        h2: 'Ölkə və qiymət',
        html: `<p>Datasenter ünvanları ev və ya telefon ünvanı kimi görünmür, ona görə saytlar bu ünvanı serverə aid sayır. Bəzi saytlar belə ünvanlara daha ehtiyatlı yanaşır, bəziləri isə fərq qoymur. Əvvəlcə kiçik məbləğlə sınayıb nəticəyə baxın. Siz seçdiyiniz hər ölkə üçün əvvəlcə xətti yaradın, sonra ünvanı yoxlayın.</p>
<p>Ölkə seçimi var, lakin datasenter hovuzunun konkret ölkədə olması vəd edilmir. Əhatə ölkələr üzrə dəyişir və xətt yaradanda canlı göstərilir. Qiymət ${D}/GB-dan başlayır, hesabı nə qədər artırsanız, aşağı düşür. Başlanğıc və ödəniş qaydaları üçün <a href="/az/proksi-almaq">proksi almaq</a> səhifəsinə, əsaslar üçün <a href="/az/proksi-nedir">proksi nədir</a> səhifəsinə baxın.</p>`,
      },
    ],
    faqs: [
      { q: 'Datasenter proksi nə deməkdir?', a: 'Ünvanın data mərkəzindəki serverdən gəldiyi proksi. Ev və ya operator ünvanı deyil.' },
      { q: 'Qiyməti nə qədərdir?', a: `${D}/GB-dan başlayır. Bu, üç növün ən aşağı başlanğıc qiymətidir.` },
      { q: 'IPv4 dəstəklənir?', a: 'Bəli, bütün çıxış ünvanları IPv4-dür.' },
      { q: 'İstənilən ölkədə var?', a: 'Əhatə ölkələr üzrə dəyişir və xətt yaradanda canlı göstərilir. Konkret ölkədə hovuz vəd edilmir.' },
      { q: 'Sürət nə qədərdir?', a: 'Sürət rəqəmi vəd etmirik. Kiçik artırma ilə öz işinizdə sınayın.' },
    ],
  },

  {
    market: 'az',
    slug: 'telegram-proksi',
    group: 'telegram',
    nav: 'Telegram proksi',
    pool: 'datacenter',
    keywords: ['telegram proksi', 'telegram proxy', 'telegram üçün proksi', 'socks5 proxy', 'proxy ayarları'],
    title: 'Telegram proksi: SOCKS5 loginini necə yazmalı | CozyProxy',
    description: 'Telegram proksi ayarı: SOCKS5 loginini (ünvan, port, istifadəçi adı, parol) Telegram-ın proksi bölməsinə addım-addım necə yazmaq olar. Sadə izah.',
    h1: 'Telegram proksi: SOCKS5 loginini ayara yazmaq',
    lead: 'Telegram öz daxilində proksi ayarına malikdir. Orada SOCKS5 növünü seçib dörd şeyi yazırsınız: ünvan, port, istifadəçi adı və parol. Bu səhifə həmin addımları ümumi şəkildə göstərir. CozyProxy şəxsi ödənişli SOCKS5 login verir, GB başına.',
    sections: [
      {
        h2: 'Telegram üçün proksi: nə lazımdır',
        html: `<p>Telegram üçün proksi dörd məlumatdan ibarətdir. CozyProxy-də onlar hesabda xəttin yanında yazılıb:</p>
<ul>
<li><strong>Ünvan (host)</strong>: proksi serverin adı.</li>
<li><strong>Port</strong>: ünvanın "qapı nömrəsi".</li>
<li><strong>İstifadəçi adı</strong> və <strong>parol</strong>: yalnız sizin.</li>
</ul>
<p>SOCKS5 proksinin bir növüdür. İnsanlar bunu socks5 proxy kimi də yazır. Əgər proksinin nə olduğunu bilmirsinizsə, əvvəlcə <a href="/az/proksi-nedir">proksi nədir</a> səhifəsini oxuyun.</p>`,
      },
      {
        h2: 'Telegram-da proxy ayarları: addımlar',
        html: `<ol>
<li>Telegram-ın ayarlarını açın.</li>
<li>Məlumat və yaddaşla bağlı bölməni tapın, orada "Proksi" (Proxy) ayarını seçin.</li>
<li>Yeni proksi əlavə edin və növü olaraq SOCKS5 seçin.</li>
<li>Ünvanı, portu, istifadəçi adını və parolu uyğun sahələrə köçürün.</li>
<li>Yadda saxlayın və proksini işə salın.</li>
</ol>
<p>Menyu adları Telegram-ın versiyasından və cihazdan asılı olaraq fərqlənir. Əgər sizdə başqa ad görürsünüzsə, "proksi" və ya "proxy" sözünü ayarlarda axtarın. Proksi yalnız Telegram-da qurulur, cihazın qalan hissəsinə aid deyil.</p>`,
      },
      {
        h2: 'Telegram proxy: nəyi satırıq',
        html: `<p>Çoxları <code>telegram proxy</code> yazır. CozyProxy şəxsi ödənişli SOCKS5 login satır: hər xətt login və parolla qorunur. Hər GB ödənişlidir, kredit müddətsiz qalır. Başlamaq üçün <a href="/az/proksi-almaq">proksi almaq</a> səhifəsinə baxın, ünvanın doğru görünüb-görünmədiyini isə <a href="/az/proksi-yoxlayici">ünvan qutusu</a> ilə yoxlaya bilərsiniz.</p>`,
      },
      {
        h2: 'Nəyi vəd etmirik',
        html: `<p>CozyProxy Telegram üçün xüsusi xidmət deyil. Telegram-ın işləməsi ilə bağlı heç bir vəd vermirik, siyahı və ya hazır keçid də təqdim etmirik. Yalnız öz login və parolunuzu alırsınız, qalanı ayarlardadır. Qiymət növdən asılıdır: datasenter xətti ${D}/GB-dan başlayır.</p>`,
      },
    ],
    faqs: [
      { q: 'Telegram üçün proksi necə qurulur?', a: 'Telegram ayarlarında proksi bölməsini açın, SOCKS5 növünü seçin və ünvanı, portu, istifadəçi adını və parolu yazın.' },
      { q: 'Menyu adları fərqlidir, nə etməli?', a: 'Adlar versiyadan və cihazdan asılı olaraq dəyişir. Ayarlarda "proksi" və ya "proxy" sözünü axtarın.' },
      { q: 'Proksi bütün telefon üçün işləyir?', a: 'Xeyr. Yalnız Telegram-da ayarladığınız üçün.' },
      { q: 'Hazır proksi siyahısı varmı?', a: 'Xeyr. Siyahı və ya hazır keçid vermirik. Hər xəttin login və parolu yalnız sizindir.' },
      { q: 'Nə qədər ödəyirəm?', a: `Datasenter xətti ${D}/GB-dan başlayır. Hər GB ödənişlidir, kredit müddətsiz qalır.` },
    ],
  },

  {
    market: 'az',
    slug: 'azerbaycan-proksi',
    group: 'geo-az',
    nav: 'Azərbaycan proksisi',
    keywords: ['azerbaijan proxy', 'azerbaycan proxy', 'azərbaycan proksi', 'azərbaycan ip', 'azərbaycan ip ünvanı', 'bakı proksi'],
    title: 'Azerbaijan proxy: Azərbaycan proksisi, GB ilə | CozyProxy',
    description: `Azerbaijan proxy yəni Azərbaycan proksisi: Bakı, Gəncə və digər şəhərlərdən yerli IP. Rezidensial ${R}/GB-dan, mobil ${M}/GB-dan.`,
    h1: 'Azerbaijan proxy: yerli Azərbaycan IP ünvanı',
    lead: `Azərbaycan proksisi ilə saytlar sizi Azərbaycandan gələn istifadəçi kimi görür. Bu, xaricdə olanlara yerli saytı yerli görünüşdə yoxlamağa imkan verir. Rezidensial ünvanlar ${R}/GB-dan, mobil ünvanlar ${M}/GB-dan başlayır.`,
    sections: [
      {
        h2: 'Azərbaycan IP ünvanı niyə lazım olur',
        html: `<p>Bəzi saytlar səhifəni ölkəyə görə dəyişir. Kimi <code>azerbaycan proxy</code>, kimi <code>azerbaijan proxy</code> yazır. Axtaranlar adətən aşağıdakıları yoxlamaq istəyir:</p>
<ul>
<li>Tap.az, Turbo.az və Bina.az kimi elan saytlarının yerli istifadəçiyə göstərdiyi nəticələri.</li>
<li>Yerli mağazaların, məsələn Kontakt Home və ya Umico saytlarının qiymət və kataloqunu.</li>
<li>google.az axtarışında yerli nəticələrin necə göründüyünü.</li>
</ul>
<p>Azərbaycan IP ünvanı olmasa, xaricdən bunlar başqa cür görünə bilər. Proksinin nə olduğunu bilmirsinizsə, <a href="/az/proksi-nedir">proksi nədir</a> səhifəsinə baxın.</p>`,
      },
      {
        h2: 'Rezidensial və mobil seçimlər',
        html: `<p>Azərbaycan ünvanları iki növdə var. <a href="/az/rezidensial-proksi">Rezidensial proksi</a> ev bağlantılarının ünvanlarıdır. <a href="/az/mobil-proksi">Mobil proksi</a> operatorların 4G və 5G şəbəkəsindən gəlir, bu ölkə üçün mobil hovuz mövcuddur.</p>
<p>Hər sorğuda yeni ünvan (rotasiya) və ya 1 dəqiqədən ${S} dəqiqəyə qədər eyni ünvan (sabit sessiya) seçilir. Ünvanlar ümumi hovuzdandır. Azərbaycan ünvanı ilə hazırda hansı ünvanı gördüyünüzü <a href="/az/proksi-yoxlayici">ünvan qutusu</a> göstərir.</p>`,
      },
      {
        h2: 'Şəhər seçimi: Bakı və digərləri',
        html: `<p>Şəhər seçimi rezidensial növdə, hovuzun əhatə etdiyi yerlərdə mümkündür. Siyahıda Bakı, Gəncə, Sumqayıt və Naxçıvan var. Bakı proksi axtaranlar şəhəri xətt yaradanda seçir. Kiçik şəhərlərdə bir anda az ünvan ola bilər, böyük həcm üçün ölkəni seçmək daha rahatdır.</p>`,
      },
      {
        h2: 'Nümunə hesab',
        html: `<p>Deyək, Azərbaycan rezidensial ünvanı ilə 10 GB işlətmək istəyirsiniz. Ən aşağı qiymətlə, ${R} × 10 GB = ${usd2(10 * num(R))}. Mobil ünvanla 5 GB lazım olsa: ${M} × 5 GB = ${usd2(5 * num(M))}. Bunlar ən aşağı qiymətlərlə hesabdır. Real GB qiyməti sizin ən böyük birdəfəlik artırmanıza görə təyin olunur. Kreditin vaxtı bitmir, işlənməyən hissə hesabda qalır. Addımlar: <a href="/az/proksi-almaq">proksi almaq</a>.</p>`,
      },
      {
        h2: 'Qısa məlumat',
        html: facts([
          ['Növlər', 'rezidensial və mobil'],
          ['Rezidensial başlanğıc qiymət', `${R}/GB`],
          ['Mobil başlanğıc qiymət', `${M}/GB`],
          ...(azPool ? [['Rezidensial ünvan hovuzu', azPool] as [string, string]] : []),
          ['Şəhərlər', 'Bakı, Gəncə, Sumqayıt, Naxçıvan'],
          ['Ödəniş', `kriptovalyuta ${C}-dan, kart ${K}-dan`],
        ]),
      },
    ],
    faqs: [
      { q: 'Azərbaycan proksisi nə üçün lazımdır?', a: 'Yerli saytların, elan səhifələrinin və google.az nəticələrinin Azərbaycandan baxan istifadəçiyə necə göründüyünü yoxlamaq üçün.' },
      { q: 'Bakı üzrə proksi seçmək olar?', a: 'Rezidensial növdə şəhər seçimi var, hovuzun əhatə etdiyi yerlərdə. Siyahıda Bakı, Gəncə, Sumqayıt və Naxçıvan var.' },
      { q: 'Mobil Azərbaycan ünvanı var?', a: 'Bəli, bu ölkə üçün mobil hovuz mövcuddur. Yeni xətt üçün hesabda təxminən 1 GB mobil kredit lazımdır.' },
      { q: 'Qiymət necə hesablanır?', a: `GB başına. Rezidensial ${R}/GB-dan, mobil ${M}/GB-dan başlayır. Hesabı böyük məbləğlə artırdıqca GB qiyməti düşür.` },
      { q: 'Ünvanı necə yoxlayım?', a: 'Proksi quraşdırılmış brauzerdə CozyProxy-ın ünvan qutusunu açın. Qutu hazırda sayta görünən ünvanı və ölkəsini göstərir.' },
    ],
  },

  {
    market: 'az',
    slug: 'proksi-yoxlayici',
    group: 'proxy-check',
    nav: 'Proksi yoxlayıcı',
    tool: 'my-ip',
    keywords: ['proxy checker', 'proksi yoxlayıcı', 'proksi yoxlamaq', 'proksi test'],
    title: 'Proxy checker: proksi yoxlayıcı, IP və ölkə | CozyProxy',
    description: 'Proxy checker yəni proksi yoxlayıcı: yuxarıdakı qutu saytların hazırda gördüyü IP ünvanını və ölkəni göstərir. Proksi ilə açın, ünvanın dəyişdiyini görün.',
    h1: 'Proxy checker: hazırkı ünvanınız və ölkəniz',
    lead: 'Proksi işləyirmi? Ən sadə yoxlama budur: yuxarıdakı qutu saytların sizin üçün gördüyü IP ünvanını və ölkəni göstərir. Bu səhifəni proksi ilə açsanız, qutuda proksinin ünvanı görünməlidir. Ayrıca proqram yoxdur.',
    sections: [
      {
        h2: 'Proksi yoxlamaq: üç addım',
        html: `<ol>
<li>Bu səhifəni proksisiz açın və qutudakı ünvanı və ölkəni yadda saxlayın.</li>
<li>Proksini brauzerə və ya tətbiqə yazın, səhifəni proksi quraşdırılmış brauzerdə yenidən açın.</li>
<li>Ünvan və ölkə dəyişibsə, proksi işləyir. Qutu artıq proksinin ünvanını göstərir.</li>
</ol>
<p>IP ünvanı internetdə cihazınıza verilən rəqəm sırasıdır. Proksi onu dəyişir, yoxlamaq üçün isə sadəcə iki ünvanı müqayisə etmək kifayətdir. Əsaslar üçün <a href="/az/proksi-nedir">proksi nədir</a> bələdçisinə baxın.</p>`,
      },
      {
        h2: 'Qutu nəyi göstərir',
        html: `<p>Qutu yalnız iki şey göstərir: hazırkı IP ünvanı və ona uyğun ölkə. Başqa heç nə yoxdur. Bu, ayrıca proksi test proqramı deyil. Ancaq proksi yoxlayıcı kimi kifayət edir, çünki proksinin əsas işi ünvanı və ölkəni dəyişməkdir. Yoxlamağın məzmunu budur: proksi test nəticəsi ünvanın dəyişməsidir.</p>`,
      },
      {
        h2: 'Ünvan dəyişmirsə',
        html: `<ul>
<li>Proksi ayarını yoxladığınız brauzerdə yazdığınızdan əmin olun. Başqa brauzer və ya tətbiq proksisizdir.</li>
<li>Ünvanı, istifadəçi adını və parolu yenidən yoxlayın. Bir hərf səhv yetər.</li>
<li>Portun xəttin yanında yazılan port olduğunu yoxlayın. Brauzer üçün HTTP portu lazımdır.</li>
<li>Hesabda GB qalıb-qalmadığına baxın. Qalıq bitibsə, əvvəlcə <a href="/az/proksi-almaq">hesabı artırın</a>.</li>
</ul>
<p>Telegram kimi tətbiqlər üçün ayarın yazılması <a href="/az/telegram-proksi">Telegram proksi</a> səhifəsində izah olunub.</p>`,
      },
      {
        h2: 'Başqa ölkə yoxlamaq',
        html: `<p>Ölkəni dəyişib qutuya yenidən baxmaq olar. Məsələn, <a href="/az/azerbaycan-proksi">Azərbaycan proksisi</a> seçmisinizsə, qutuda ölkə Azərbaycan görünməlidir. Proksi yoxlamaq üçün başqa bir şeyə ehtiyac yoxdur.</p>`,
      },
    ],
    faqs: [
      { q: 'Proxy checker nədir?', a: 'İnsanlar bunu ingiliscə belə yazır. Burada bu, səhifənin yuxarısındakı qutudur: saytların gördüyü IP ünvanını və ölkəni göstərir.' },
      { q: 'Proksinin işlədiyini necə bilim?', a: 'Səhifəni proksi ilə açın. Qutudakı ünvan və ölkə proksisiz açdığınızdan fərqlidirsə, proksi işləyir.' },
      { q: 'Qutu başqa şey göstərir?', a: 'Xeyr, yalnız IP ünvanı və ölkə.' },
      { q: 'Ünvan dəyişmir, nə etməli?', a: 'Proksinin düzgün brauzerdə qurulduğunu, loginin düzgün yazıldığını, portun doğruluğunu və hesabda GB qalıb-qalmadığını yoxlayın.' },
      { q: 'Bunun üçün ödəniş lazımdır?', a: 'Qutu səhifədə açıqdır. Proksi xətti isə GB başına ödənilir.' },
    ],
  },
]
