import {firma, gorseller} from './icerik.mjs';
import {dis, icon, image, tel, whats} from './ortak.mjs';

const cover = 'mobilya-imalati-olcu';
const root = firma.alan;
const url = root + 'hakkimizda/';
const company = {'@id':root+'#isletme'};
const social = root+'assets/images/'+cover+'-1280.webp';
const title = 'Hakkımızda | Eskişehir Mobilya Montaj Ekibi';
const desc = 'Eskişehir Mobilya’nın imalat ve montaj deneyimine sahip ekibini tanıyın. Tepebaşı, Odunpazarı ve tüm ilçelerde temiz, zamanında ve garantili kurulum.';

export const aboutSpec = {
  kind:'about', prefix:'../', title, desc, url, social, alt:gorseller[cover].alt,
  graph:[
    {'@type':'WebSite','@id':root+'#site',url:root,name:firma.ad,inLanguage:'tr-TR',publisher:company},
    {'@type':'BreadcrumbList','@id':url+'#yol',itemListElement:[
      {'@type':'ListItem',position:1,name:'Ana Sayfa',item:root},
      {'@type':'ListItem',position:2,name:'Hakkımızda',item:url}
    ]},
    {'@type':'AboutPage','@id':url+'#sayfa',url,name:title,description:desc,
      inLanguage:'tr-TR',isPartOf:{'@id':root+'#site'},breadcrumb:{'@id':url+'#yol'},
      mainEntity:company,about:company,publisher:company,image:social}
  ]
};

const promises = [
  ['CalendarCheck','Zamanında kurulum',
    'Teslimat gününüzü ve size uygun saatleri konuşuyoruz. Randevuyu birlikte belirliyor, söz verdiğimiz saatte adresinizde oluyoruz.'],
  ['Sparkles','Temiz teslim',
    'Montaj sırasında zemini ve çevredeki eşyaları koruyoruz. İşimiz bittiğinde ambalajları bir araya topluyor, çalıştığımız alanı temiz bırakıyoruz.'],
  ['ShieldCheck','İşçilik garantisi',
    'Montajdan sonra bir sorun fark ederseniz aynı numaradan bize ulaşabilirsiniz. Kurulumdan kaynaklanan aksaklıkları garanti kapsamında gideriyoruz.']
];

const contact = whats+'?text='+encodeURIComponent('Merhaba, Eskişehir’de mobilya montajı için fiyat ve uygun randevu saatlerini öğrenmek istiyorum.');

export function about() {
  return `
  <section class="about-hero">
    <div class="wrap">
      <nav class="breadcrumbs" aria-label="Sayfa yolu">
        <a href="../">Ana Sayfa</a><span aria-hidden="true">/</span><span aria-current="page">Hakkımızda</span>
      </nav>
      <div class="about-intro">
        <div>
          <p class="overline">Eskişehir Mobilya</p>
          <h1>İmalattan montaja <span>aynı özen.</span></h1>
          <p class="about-lead">Eskişehir Mobilya’yı, yıllarını mobilya imalatına ve montajına veren ustalar kurdu. Kurucularımız bugün de profesyonel ekibimizle birlikte sahada. Eskişehir’de mobilyalarınızı söz verdiğimiz zamanda kuruyor, işçiliğimize garanti veriyoruz.</p>
          <div class="actions">
            <a class="button primary" href="../#hizmetler">Hizmetlerimizi inceleyin ${icon('ChevronRight',19)}</a>
            <a class="social" href="${firma.instagram}" ${dis}>${icon('Instagram',20)}İşlerimizi görün</a>
          </div>
        </div>
        ${image(cover,'../','(max-width:820px) 91vw, (max-width:1480px) 43vw, 640px',true,'about-cover')}
      </div>
    </div>
  </section>

  <section class="wrap section about-story" aria-labelledby="ustalik">
    ${image('mutfak-dolabi','../','(max-width:820px) 91vw, (max-width:1480px) 37vw, 540px',false,'about-detail')}
    <div>
      <p class="overline">Atölyeden evinize</p>
      <h2 id="ustalik">Bir dolap kapağı bize ne anlatır?</h2>
      <p>Atölyede bir dolap yaparken her parçanın ölçüsünü milim milim kontrol etmeyi öğrendik. Evinize geldiğimizde işin içine odanın ölçüleri, süpürgeliğin kalınlığı ve zeminin eğimi de giriyor. Bu yüzden önce sizinle birlikte mobilyanın duracağı yere bakıyoruz.</p>
      <p>Örneğin bir gardırobun kapakları birbirine sürtüyorsa akla ilk olarak menteşeler gelir. Bazen de dolabın bir ayağı yere tam oturmamıştır. Kurucularımızın ekibimize aktardığı bu deneyimle <a href="../gardirop-montaji/">gardırop montajında</a> önce gövdenin dengesini kontrol ediyor, ardından kapakları hizalıyoruz.</p>
      <p><a href="../mutfak-dolabi-montaji/">Mutfak dolaplarını kurarken</a> de köşedeki çekmeceyi sonuna kadar açıp yan dolabın kulpuna değip değmediğine bakıyoruz. Son kontrolü sizinle birlikte yapıyoruz. Çünkü ertesi sabah o çekmeceyi açacak olan sizsiniz.</p>
    </div>
  </section>

  <section class="wrap section about-promises" aria-labelledby="teslim">
    <h2 id="teslim">Montaj öncesinde, sırasında ve sonrasında</h2>
    <ul>${promises.map(([symbol,label,text])=>`
      <li>${icon(symbol,34)}<h3>${label}</h3><p>${text}</p></li>`).join('')}
    </ul>
  </section>

  <section class="wrap about-contact" aria-labelledby="bolge">
    <div>
      <p class="location">${icon('MapPin',18)}Hizmet bölgelerimiz</p>
      <h2 id="bolge">Eskişehir ve Bilecik’te mobilya montajı</h2>
      <p>Eskişehir’in <a href="../hizmet-bolgelerimiz/">14 ilçesinde</a>, <a href="../hizmet-bolgelerimiz/bilecik-mobilya-montaji/">Bilecik Merkez’de</a> ve <a href="../hizmet-bolgelerimiz/bozuyuk-mobilya-montaji/">Bozüyük’te</a> düzenli olarak <a href="../hazir-mobilya-montaji/">hazır mobilya montajı</a> yapıyoruz. Taşınıyorsanız <a href="../mobilya-sokme-takma/">mobilyalarınızı söküp yeni adresinizde kuruyoruz</a>.</p>
      <p>WhatsApp’tan mahallenizi yazıp mobilyanızın fotoğrafını veya ürün bağlantısını gönderin. Fiyatı ve randevu saatini birlikte netleştirelim.</p>
    </div>
    <div class="about-buttons">
      <a class="button primary" href="${contact}" ${dis}>${icon('WhatsApp',22)}WhatsApp’tan Fiyat Al</a>
      <a class="text-link" href="${tel}">${icon('Phone',18)}${firma.telefon}</a>
    </div>
  </section>`;
}
