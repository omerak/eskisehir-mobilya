import {readFileSync} from 'node:fs';
import {firma, gorseller, tumHizmetler} from './icerik.mjs';
import {articles} from './blog.mjs';
import {icon, image, picture, html, dis, whats, tel, faq} from './ortak.mjs';

export const regions=JSON.parse(readFileSync(new URL('./bolgeler.json',import.meta.url),'utf8'));
export const regionRoot='hizmet-bolgelerimiz/';
export const regionPath=r=>regionRoot+r.slug+'-mobilya-montaji/';
const bySlug=slug=>regions.find(r=>r.slug===slug);
const guide=r=>articles.find(a=>a.id===r.rehber);
const pics={mutfak:'mutfak-dolabi',dolap:'gardirop',yatak:'yatak-odasi',tv:'tv-unitesi',sokum:'sokme-takma',hazir:'eskisehir-mobilya-montaji',banyo:'dolap-kapagi'};
const services=r=>r.hizmet.map(key=>tumHizmetler.find(h=>h.resim===pics[key]));
const label=r=>r.ad==='Bilecik'?'Bilecik Merkez':r.ad+' / '+r.il;
const contact=r=>whats+'?text='+encodeURIComponent('Merhaba, '+label(r)+' için mobilya montaj fiyatı ve uygun randevu saatlerini öğrenmek istiyorum.');
const subject=r=>r.ad+' mobilya montajı';
const business={'@id':firma.alan+'#isletme'};
const directory=firma.alan+regionRoot;
const pageItem=(position,name,item)=>({'@type':'ListItem',position,name,item});

export function areaSpec(r=null){
  const url=r?firma.alan+regionPath(r):directory;
  const title=r?r.ad+' Mobilya Montajı ve Kurulum | Eskişehir Mobilya':'Hizmet Bölgelerimiz | Eskişehir ve Bilecik Mobilya Montajı';
  const desc=r?r.aciklama:'Eskişehir’in 14 ilçesi, Bilecik Merkez ve Bozüyük’te mobilya montajı ve sökme takma hizmeti. Bölgenizi seçip yerinde kurulum için fiyat ve randevu alın.';
  const photo=r&&guide(r);
  const social=photo?firma.alan+'assets/blog/'+photo.resim+'-1000.webp':firma.alan+'assets/images/eskisehir-mobilya-montaji.jpg';
  const crumbs=[pageItem(1,'Ana Sayfa',firma.alan),pageItem(2,'Hizmet Bölgelerimiz',directory)];
  if(r)crumbs.push(pageItem(3,r.ad,url));
  const graph=[
    {'@type':'WebSite','@id':firma.alan+'#site',url:firma.alan,name:firma.ad,publisher:business,inLanguage:'tr-TR'},
    {'@type':'BreadcrumbList','@id':url+'#yol',itemListElement:crumbs},
    {'@type':r?'WebPage':'CollectionPage','@id':url+'#sayfa',url,name:title,description:desc,image:social,publisher:business,inLanguage:'tr-TR',isPartOf:{'@id':firma.alan+'#site'},breadcrumb:{'@id':url+'#yol'},mainEntity:{'@id':url+'#ana'}}
  ];
  if(r){
    graph.push({'@type':'Service','@id':url+'#ana',name:subject(r),url,provider:business,serviceType:'Yerinde mobilya montajı',description:r.giris,image:social,
      areaServed:{'@type':'AdministrativeArea',name:r.ad==='Bilecik'?'Bilecik Merkez':r.ad,containedInPlace:{'@type':'AdministrativeArea',name:r.il,containedInPlace:{'@type':'Country',name:'Türkiye'}}},
      hasOfferCatalog:{'@type':'OfferCatalog',name:r.ad+' montaj hizmetleri',itemListElement:services(r).map(s=>({'@type':'Offer',url:firma.alan+s.yol+'/',itemOffered:{'@type':'Service','@id':firma.alan+s.yol+'/#hizmet',name:s.ad,provider:business}}))}});
  }else{
    graph.push({'@type':'ItemList','@id':url+'#ana',name:'Hizmet Bölgelerimiz',numberOfItems:regions.length,itemListElement:regions.map((a,i)=>pageItem(i+1,subject(a),firma.alan+regionPath(a)))});
  }
  return {kind:r?'area':'areas',prefix:r?'../../':'../',url,title,desc,social,alt:photo?photo.alt:gorseller['eskisehir-mobilya-montaji'].alt,graph,region:r,whatsapp:r?contact(r):whats};
}

function crumbs(r){
  return `<nav class="breadcrumbs" aria-label="Sayfa yolu">
    <a href="${r?'../../':'../'}">Ana Sayfa</a><span aria-hidden="true">/</span>
    ${r?'<a href="../">Hizmet Bölgelerimiz</a><span aria-hidden="true">/</span>':''}
    <span aria-current="page">${r?r.ad:'Hizmet Bölgelerimiz'}</span>
  </nav>`;
}

const areaQuestions = [
  ['Mahallemi listede bulamazsam ne yapmalıyım?',
    'Aramada her ilçeden birkaç örnek mahalle yer alıyor. İlçenizi seçip teklif formundaki “Mahalle” alanına mahallenizin adını yazabilirsiniz. Eskişehir’in 14 ilçesine de geliyoruz.'],
  ['Bilecik ve Bozüyük’e düzenli geliyor musunuz?',
    'Evet, Bilecik Merkez’de ve Bozüyük’te düzenli olarak mobilya montajı yapıyoruz. Bölgenizi seçip mahallenizi ve size uygun günü yazın. Randevu saatini birlikte belirleyelim.'],
  ['İlçe merkezinin dışındaki adresler için yol ücreti var mı?',
    'Ulaşım masrafı adrese göre değişebilir. İlçenizi ve mahallenizi paylaştığınızda varsa yol ücretini de hesaba katarak randevudan önce toplam fiyatı bildiriyoruz.'],
  ['Montaj fiyatı almak için hangi bilgileri göndermeliyim?',
    'Mahallenizi, kurulacak mobilyaların türünü ve adedini yazın. WhatsApp mesajına ürün bağlantısını veya fotoğrafını ekleyebilirsiniz. Gardırop için kapak sayısı, mutfak dolabı için modül sayısı da fiyatı belirlememize yardımcı olur.'],
  ['Bugün teslim edilen mobilyamı aynı gün kurabilir misiniz?',
    'Aynı gün kurulum, adresinize ve ekibimizin o günkü programına bağlı. Paketlerinizin tamamı geldiyse bizi arayıp bölgeniz için en yakın boş saati öğrenebilirsiniz.'],
  ['Mobilyamı bir ilçede söküp başka bir ilçede kuruyor musunuz?',
    'Evet. Örneğin Tepebaşı’ndaki gardırobunuzu söküp taşınma sonrasında Odunpazarı’ndaki evinizde yeniden kurabiliriz. İki mahallenin adını ve nakliye saatini paylaşırsanız söküm ve kurulum için ayrı saatler planlayabiliriz.']
];

export function areaIndex(){
  const chat=whats+'?text='+encodeURIComponent('Merhaba, adresimde mobilya montajı için bilgi almak istiyorum.');
  return `<section class="regions-index"><div class="wrap">
    ${crumbs(null)}
    <svg class="region-routes" viewBox="0 0 1280 200" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 9" stroke-linecap="round">
        <path d="M-60 159C26 158 29 65 103 82S167 197 275 139"/>
        <path d="M1010 112C1100 162 1106 42 1197 62S1264 157 1340 146"/>
      </g>
      <g stroke="white" stroke-width="4" fill="currentColor">
        <circle cx="103" cy="82" r="8"/><circle cx="1197" cy="62" r="8"/>
      </g>
      <g fill="currentColor" fill-rule="evenodd">
        <path d="M275 139s-21-20-21-35a21 21 0 1 1 42 0c0 15-21 35-21 35Zm0-43a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z"/>
        <path d="M1010 112s-21-20-21-35a21 21 0 1 1 42 0c0 15-21 35-21 35Zm0-43a8 8 0 1 0 0 16 8 8 0 1 0 0-16Z"/>
      </g>
    </svg>
    <div class="region-title">
      <h1>Hizmet <span>Bölgelerimiz</span></h1>
      <p>Eskişehir’in 14 ilçesinde, Bilecik Merkez’de ve Bozüyük’te mobilyalarınızı adresinizde kuruyoruz.</p>
    </div>
    <div class="area-finder" hidden>
      <label for="bolge-ara" class="sr-only">İlçe veya mahalle ara</label>
      <div>${icon('Search',22)}<input type="search" placeholder="İlçe veya mahalle ara" id="bolge-ara" autocomplete="off" aria-controls="bolge-listesi"></div>
      <span role="status" id="bolge-sayisi">${regions.length} bölge</span>
    </div>
    <ul class="area-grid" id="bolge-listesi">${regions.map(r=>`
      <li data-keywords="${html([label(r),...r.mahalle].join(' '))}">
        <a href="${r.slug}-mobilya-montaji/">
          ${icon('MapPin',23)}
          <span><strong>${r.ad}</strong>Mobilya montajı</span>${icon('ChevronRight',19)}
        </a>
      </li>`).join('')}
    </ul>
    <div id="bolge-bulunamadi" hidden>
      <p>Bu isimle eşleşme bulamadık. Mahalleniz listede yer almıyorsa ilçe adını deneyin.</p>
      <button type="button">Tüm bölgeleri göster</button>
    </div>
  </div></section>
  ${faq(areaQuestions,null,chat)}`;
}

function quote(r,featured){
  return `<aside class="quote local-quote" id="fiyat" aria-labelledby="fiyat-baslik">
    <h2 id="fiyat-baslik">Montaj fiyatı alın</h2>
    <p>Bölgeniz seçili. Mobilyanızı seçip teklif isteyin.</p>
    <form id="teklif" data-phone="${whats}" hidden>
      <label for="bolge">Hizmet bölgesi</label>
      <div class="local-address"><input name="bolge" id="bolge" readonly value="${label(r)}"><a href="../" aria-label="Hizmet bölgesini değiştir">Değiştir</a></div>
      <label for="urun">Montaj hizmeti</label>
      <div class="select-wrap"><select id="urun" name="urun" required>
        ${tumHizmetler.map(s=>`<option value="${s.ad}"${s===featured?' selected':''}>${s.ad}</option>`).join('')}
        <option value="Diğer mobilyalar">Birden fazla ürün veya diğer</option>
      </select>${icon('ChevronDown',20)}</div>
      <label for="mahalle">Mahalle <span>(isteğe bağlı)</span></label>
      <input name="mahalle" id="mahalle" autocomplete="address-level3" placeholder="Örn. ${r.mahalle[0]}" maxlength="90">
      <label for="detay">Ürün ve adet <span>(isteğe bağlı)</span></label>
      <textarea name="detay" id="detay" rows="2" maxlength="500" placeholder="${html(r.ornek)}"></textarea>
      <button type="submit" class="button primary">${icon('WhatsApp',22)}WhatsApp’ta devam et</button>
      <p class="help">Mesaj WhatsApp’ta açılır. Fotoğraf ekleyebilir, göndermeden önce düzenleyebilirsiniz.</p>
    </form>
    <noscript><a class="button primary" href="${contact(r)}" ${dis}>WhatsApp’tan teklif isteyin</a></noscript>
  </aside>`;
}

function serviceBanners(r,items){
  return `<section class="wrap section area-services" aria-labelledby="yerel-hizmetler">
    <div class="section-head"><h2 id="yerel-hizmetler">${r.ad} montaj hizmetleri</h2>
      <a class="text-link" href="../../#hizmetler">Tüm hizmetler ${icon('ChevronRight',18)}</a></div>
    <div class="local-banners">${items.map(s=>`
      <article class="local-service">
        <a class="service-banner" href="../../${s.yol}/">
          ${image(s.resim,'../../','(max-width:700px) 90vw, (max-width:1440px) 28vw, 412px').replace(/alt="[^"]*"/,'alt=""')}
          <h3>${s.ad}</h3>
          <span>Hizmeti incele ${icon('ChevronRight',18)}</span>
        </a>
        <button type="button" data-offer="${s.ad}" aria-label="${s.ad} için fiyat al" hidden>${icon('WhatsApp',19)}Fiyat al</button>
      </article>`).join('')}
    </div>
  </section>`;
}

export function areaDetail(r){
  const a=guide(r),items=services(r),src='../../assets/blog/'+a.resim;
  return `<section class="area-intro"><div class="wrap">
    ${crumbs(r)}
    <div class="area-split">
      <div>
        <p class="location">${icon('MapPin',18)}${label(r)}</p>
        <h1>${r.ad} <span>mobilya montajı</span></h1>
        <p class="lead">${r.giris}</p>
        <div class="actions">
          <a class="button local-chat" href="${contact(r)}" ${dis}>${icon('WhatsApp',22)}WhatsApp’tan Sor</a>
          <a class="button secondary" href="#fiyat">Teklif formu ${icon('ChevronDown',18)}</a>
        </div>
      </div>
      ${picture(src+'-500.webp',`<img class="place-hero" width="1000" height="500" src="${src}-1000.webp" srcset="${src}-500.webp 500w, ${src}-1000.webp 1000w" sizes="(max-width:767px) 90vw, (max-width:1260px) 43vw, (max-width:1480px) 41vw, 600px" style="object-position:${a.odak} 50%" alt="${html(a.alt)}" fetchpriority="high" loading="eager">`)}
    </div>
  </div></section>
  <div class="wrap section area-main">
    <section class="area-copy" aria-labelledby="plan">
      <p class="overline">Kurulum planı</p>
      <h2 id="plan">${r.baslik}</h2>
      ${r.metin.map(t=>`<p>${html(t)}</p>`).join('')}
      <h3>${r.ad} için fiyat nasıl belirlenir?</h3><p>${html(r.fiyat)}</p>
      <a class="guide-link" href="../../blog/${a.yol}/">${icon('BookOpen',24)}<span>${html(a.title)}</span>${icon('ChevronRight',19)}</a>
    </section>
    ${quote(r,items[0])}
  </div>
  ${serviceBanners(r,items)}
  <section class="section area-questions" id="sorular"><div class="wrap faq-grid">
    <div class="faq-intro"><p class="overline">${r.ad} · Randevu</p><h2>Sık sorulan sorular</h2>
      <p>Her gün ${firma.saat.join(' – ')} arasında arayabilirsiniz.</p><a class="text-link" href="${tel}">${icon('Phone',20)}${firma.telefon}</a>
    </div><div class="questions">${r.sorular.map(([q,answer],i)=>`
      <details name="sss"${i===0?' open':''}><summary>${html(q)}<span>${icon('Plus',20)}${icon('Minus',20)}</span></summary><p>${html(answer)}</p></details>`).join('')}</div>
  </div></section>
  <nav class="wrap other-areas" aria-label="Diğer hizmet bölgeleri">
    <a href="../">Tüm bölgeler</a>
    ${r.yakin.map(slug=>`<a href="../${slug}-mobilya-montaji/">${subject(bySlug(slug))} ${icon('ChevronRight',17)}</a>`).join('')}
  </nav>`;
}
