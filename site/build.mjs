import {regions,regionPath,regionRoot,areaIndex,areaDetail,areaSpec} from './src/bolgeler.mjs';
import {articles, article, index, selection, blogSpec} from './src/blog.mjs';
import {about, aboutSpec} from './src/hakkimizda.mjs';
import {readFileSync,mkdirSync,writeFileSync,copyFileSync,cpSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {firma,hizmetler,hazir,sorular,tumHizmetler} from './src/icerik.mjs';
import {page,icon,image,actions,cards,faq,whats,dis,fiyat} from './src/ortak.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const write=(file,data)=>writeFileSync('dist/'+file,data);
const slides=['eskisehir-mobilya-montaji','gardirop','yatak-odasi'];
const features=[
  ['BadgeCheck','Profesyonel ekip','Deneyimli mobilya ustaları'],
  ['Tag','Uygun fiyat','Montaj öncesi net teklif'],
  ['CalendarCheck','Randevulu hizmet','Size uygun gün ve saat'],
  ['Sparkles','Temiz işçilik','Son kontrol ve temiz teslim']
];
const hero = `
  <section class="hero" aria-labelledby="ana-baslik">
    <div class="photos" id="kareler">
      ${slides.map((file,i)=>`<div class="frame${i===0?' current':''}" ${i?'aria-hidden="true" hidden':''}>${image(file,'','(max-width: 760px) 100vw, 85vw',i===0)}</div>`).join('')}
    </div>
    <div class="wrap hero-inner">
      <div class="hero-copy">
        <h1 id="ana-baslik">
          <span class="location">${icon('MapPin',19)}Eskişehir ve tüm ilçeleri</span>
          <span>Mobilya montajı</span> <span class="accent">usta ellerde.</span>
        </h1>
        <p>IKEA, Koçtaş ve Bauhaus gibi mağazalardan aldığınız mobilyaları evinizde uygun fiyatla kuruyoruz.</p>
        ${actions()}
      </div>
      <div class="gallery-controls" role="group" aria-label="Montaj fotoğrafları">
        <div class="dots" aria-hidden="true">${slides.map((_,i)=>`<i class="${i?'':'selected'}"></i>`).join('')}</div>
        <button type="button" data-change="-1" aria-label="Önceki fotoğraf" aria-controls="kareler">${icon('ChevronLeft',22)}</button>
        <button type="button" data-change="1" aria-label="Sonraki fotoğraf" aria-controls="kareler">${icon('ChevronRight',22)}</button>
        <span aria-live="polite" class="sr-only"></span>
      </div>
    </div>
  </section>
  <div class="benefits">
    <ul class="wrap benefit-list">${features.map(([ic,title,sub])=>`
      <li>${icon(ic,37)}<div><strong>${title}</strong><span>${sub}</span></div></li>
    `).join('')}</ul>
  </div>`;
const services=`
  <section class="section wrap services" id="hizmetler">
    <div class="section-head">
      <h2>Montaj hizmetlerimiz</h2>
      <a class="social" href="${firma.instagram}" ${dis}>${icon('Instagram',21)}İşlerimizi Instagram’da görün</a>
    </div>
    ${cards(hizmetler)}
    <article class="ready">
      <div>${icon('PackageOpen',41)}</div>
      <div>
        <h3>IKEA, Koçtaş ve Bauhaus mobilya montajı</h3>
        <p>Mağazadan veya internetten aldığınız demonte ürünleri, kutudan çıkan kurulum şemasına göre evinizde kuruyoruz.</p>
      </div>
      <a class="button secondary" href="${hazir.yol}/">Hazır mobilya montajı</a>
    </article>
  </section>`;
const steps = [
  ['Ürünü paylaşın','Mobilyanın fotoğrafını ya da ürün bağlantısını ve mahallenizi WhatsApp’tan iletin.'],
  ['Fiyatı ve günü netleştirelim','Montaja nelerin dahil olduğunu ve toplam ücreti belirleyip size uygun bir saat seçelim.'],
  ['Evinizde kurup kontrol edelim','Ekibimiz mobilyanızı kursun, son ayarları yapsın. Teslimden önce birlikte kontrol edelim.']
];
const processBlock=`
  <section class="section how" id="surec">
    <div class="wrap how-grid">
      <div>
        <p class="overline">Randevu ve montaj</p>
        <h2>Nasıl çalışıyoruz?</h2>
        <ol class="steps">${steps.map(([a,b],i)=>`<li><span aria-hidden="true">${i+1}</span><div><h3>${a}</h3><p>${b}</p></div></li>`).join('')}</ol>
        <a class="steps-areas" href="${regionRoot}">${icon('MapPin',20)}Hizmet bölgelerimizi görün ${icon('ChevronRight',18)}</a>
      </div>
      <div class="quote" id="fiyat">
        <h3>Montaj fiyatı alın</h3>
        <p>Ürününüzü seçin, WhatsApp mesajınız hazır olsun.</p>
        <form id="teklif" data-phone="${whats}" hidden>
          <label for="urun">Hangi mobilya kurulacak?</label>
          <div class="select-wrap">
            <select id="urun" name="urun" required>
              <option value="">Mobilya seçin</option>
              ${tumHizmetler.map(s=>`<option value="${s.ad}">${s.kisa}</option>`).join('')}
              <option value="Diğer mobilyalar">Diğer</option>
            </select>${icon('ChevronDown',20)}
          </div>
          <label for="mahalle">İlçe veya mahalle <span>(isteğe bağlı)</span></label>
          <input name="mahalle" id="mahalle" placeholder="Örn. Tepebaşı, Batıkent" maxlength="90" autocomplete="address-level3">
          <label for="detay">Model, adet veya ürün linki <span>(isteğe bağlı)</span></label>
          <input name="detay" id="detay" placeholder="Örn. 3 kapılı gardırop" maxlength="500">
          <button class="button primary" type="submit">${icon('WhatsApp',23)}WhatsApp’ta devam et</button>
          <p class="help">Mesajı göndermeden önce WhatsApp’ta fotoğraf ekleyebilirsiniz.</p>
        </form>
        <noscript>${actions()}</noscript>
      </div>
    </div>
  </section>`;
function detail(s){
  const rest=tumHizmetler.filter(h=>h!==s);
  const next=rest.slice(0,3);
  return `
    <section class="detail-hero">
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Sayfa yolu">
          <a href="../">Ana Sayfa</a><span>/</span><a href="../#hizmetler">Hizmetler</a><span>/</span><span aria-current="page">${s.kisa}</span>
        </nav>
        <div class="detail-grid">
          <div>
            <p class="location">${icon('MapPin',19)}Eskişehir, Bilecik ve Bozüyük</p>
            <h1>${s.ad}</h1><p class="lead">${s.giris}</p>
            ${actions(s)}
          </div>
          ${image(s.resim,'../','(max-width: 820px) 94vw, (max-width: 1420px) 45vw, 630px',true,'main-img')}
        </div>
      </div>
    </section>
    <section class="wrap section scope">
      <div>
        <p class="overline">Hizmet kapsamı</p>
        <h2>${s.baslik}</h2>
        <p>${s.metin}</p>
        <ul>${s.kapsam.map(item=>`<li>${icon('CircleCheck',21)}${item}</li>`).join('')}</ul>
      </div>
      <aside>
        ${icon('Camera',34)}
        <h3>Fiyat için neler gerekli?</h3>
        <p>${s.teklif}</p>
        <a class="text-link" href="${fiyat(s.ad)}" ${dis}>${icon('WhatsApp',21)}WhatsApp’tan fiyat alın</a>
      </aside>
    </section>
    ${faq([...s.sorular,sorular[0],sorular[1]],s)}
    ${selection('../',({
      'gardirop-montaji':[21,4,12], 'mobilya-sokme-takma':[16,17,6], 'yatak-odasi-montaji':[17,15,4],
      'tv-unitesi-montaji':[14,3,11], 'hazir-mobilya-montaji':[18,19,20], 'mutfak-dolabi-montaji':[13,11,1],
      'banyo-dolabi-montaji':[3,13,5]
    })[s.yol],'Kurulumdan önce okuyun')}
    <section class="section wrap more">
      <div class="section-head"><h2>Diğer hizmetlerimiz</h2><a class="text-link" href="../#hizmetler">Tüm hizmetler</a></div>
      ${cards(next,'../')}
    </section>
  `;
}

mkdirSync('dist/assets',{recursive:true});
cpSync('src/assets','dist/assets',{recursive:true});
for (const filename of ['marka.svg','site.css','site.js','hakkimizda.css','bolgeler.css']) copyFileSync('src/'+filename,'dist/assets/'+filename);
write('assets/blog.css',readFileSync('src/blog.css','utf8')+'\n'+readFileSync('src/banner.css','utf8'));
write('index.html',page(hero+services+processBlock+selection()+faq(sorular)));
mkdirSync('dist/hakkimizda',{recursive:true});
write('hakkimizda/index.html',page(about(),null,aboutSpec));
mkdirSync('dist/'+regionRoot,{recursive:true});
write(regionRoot+'index.html', page(areaIndex(),null,areaSpec()));
for (const r of regions){
  mkdirSync('dist/'+regionPath(r),{recursive:true});
  write(regionPath(r)+'index.html', page(areaDetail(r),null,areaSpec(r)));
}
mkdirSync('dist/blog',{recursive:true});
write('blog/index.html',page(index(),null,blogSpec()));
for (const p of articles){
  mkdirSync('dist/blog/'+p.yol,{recursive:true});
  write('blog/'+p.yol+'/index.html',page(article(p),null,blogSpec(p)));
}
for (const service of tumHizmetler){
  mkdirSync('dist/'+service.yol,{recursive:true});
  write(service.yol+'/index.html',page(detail(service),service));
}
write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+firma.alan+'sitemap.xml\n');
const routes=['','hakkimizda/',regionRoot,...regions.map(regionPath),...tumHizmetler.map(h=>h.yol+'/'),'blog/',...articles.map(p=>'blog/'+p.yol+'/')];
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(p=>`  <url><loc>${firma.alan+p}</loc></url>`).join('\n')}
</urlset>
`);
console.log(routes.length+' sayfa hazır.');
