import {readFileSync} from 'node:fs';
import {firma, gorseller, tumHizmetler} from './icerik.mjs';

const paths = JSON.parse(readFileSync(new URL('icons.json', import.meta.url),'utf8'));
paths.WhatsApp = '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M12 1A10.93 10.93 0 0 0 2.57 17.4L1 23.15l5.91-1.55A10.97 10.97 0 1 0 12 1Zm.02 1.85a9.12 9.12 0 1 1-4.63 16.97l-.34-.2-3.43.9.92-3.33-.22-.36a9.1 9.1 0 0 1 7.7-13.98ZM8.84 6.9c-.17-.4-.36-.41-.54-.42h-.47c-.19 0-.49.07-.75.35-.25.28-.97.95-.97 2.31s.99 2.67 1.13 2.86c.14.18 1.95 2.98 4.72 4.17 2.28.99 2.77.79 3.27.75.5-.05 1.61-.66 1.84-1.31.23-.64.23-1.2.16-1.31-.07-.12-.25-.19-.53-.33l-1.89-.87c-.25-.1-.44-.14-.62.14l-.88 1.09c-.16.19-.33.21-.6.08-.28-.14-1.17-.44-2.23-1.38a8.13 8.13 0 0 1-1.53-1.91c-.16-.27-.02-.42.12-.56.13-.12.28-.32.42-.48.14-.17.18-.28.27-.46.1-.19.05-.35-.02-.49Z"/>';
paths.Instagram = '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.5" r="1.18" stroke="none" fill="currentColor"/>';
export const icon = (name, size=22) => {
  if (!paths[name]) throw Error('Simge bulunamadı '+name);
  return `<svg class="ic ic-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]}</svg>`
};
export const html = text => String(text).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const num='9'+firma.telefon.replace(/\D/g,'');
export const tel='tel:+'+num;
export const whats='https://wa.me/'+num;
export const fiyat=(name)=>name?whats+'?text='+encodeURIComponent('Merhaba, '+name.toLocaleLowerCase('tr')+' için fiyat almak istiyorum.'):whats;
export const dis='target="_blank" rel="noopener noreferrer"';
// Dar ekranlarda 1.000 piksel ve üzeri dosyaları indirmeden fotoğrafı göster.
export const picture=(small,img)=>`<picture><source media="(max-width: 440px)" srcset="${small}">${img}</picture>`;
export const image=(key, prefix, sizes, isHero=false, cls='')=>{
  const meta=gorseller[key];
  const file=prefix+'assets/images/'+key;
  const widths=meta.enler || [480,800,1280];
  const tag=`<img class="${cls}" width="${meta.boyut[0]}" height="${meta.boyut[1]}" alt="${meta.alt}" src="${file}-1280.webp"
     srcset="${widths.map(w=>file+'-'+w+'.webp '+w+'w').join(', ')}"
     sizes="${sizes}" ${isHero?'fetchpriority="high" loading="eager"':'loading="lazy"'} decoding="async">`;
  return picture(file+'-'+widths[0]+'.webp',tag);
};
export const actions = (s,css='') => `<div class="actions ${css}">
  <a class="button primary" ${dis} href="${fiyat(s?.ad)}">${icon('WhatsApp',25)}WhatsApp’tan Fiyat Al</a>
  <a class="button secondary" href="${tel}">${icon('Phone',20)}Hemen Ara</a>
</div>`;

function brand(prefix) {
  return `<a class="brand" href="${prefix || '#anasayfa'}" aria-label="Eskişehir Mobilya ana sayfa">
    <img src="${prefix}assets/marka.svg" alt="" width="48" height="52"><span>Eskişehir<br>Mobilya</span>
  </a>`;
}
function header(prefix,view) {
  const about = view?.kind === 'about';
  const blog = view && !view.kind;
  const faqPrefix = about || (blog && !view.post) ? prefix : '';
  return `<a class="skip" href="#icerik">İçeriğe geç</a>
  <header class="topbar">
    <div class="wrap top-row">
      ${brand(prefix)}
      <nav class="nav" id="main-nav" aria-label="Ana menü">
        <a class="nav-link" data-section="anasayfa" href="${prefix}#anasayfa" ${!prefix?'aria-current="page"':''}>Ana Sayfa</a>
        <a class="nav-link" href="${prefix}hakkimizda/" ${about?'aria-current="page"':''}>Hakkımızda</a>
        <div class="dropdown">
          <a class="nav-link" data-section="hizmetler" href="${prefix}#hizmetler" ${prefix&&!view?'aria-current="true"':''}>Hizmetlerimiz</a>
          <button type="button" class="drop-toggle" aria-label="Hizmet listesini aç" aria-controls="service-menu" aria-expanded="false">${icon('ChevronDown',16)}</button>
          <div class="subnav" id="service-menu" hidden>${tumHizmetler.map(s=>`<a href="${prefix}${s.yol}/">${s.ad}</a>`).join('')}</div>
        </div>
        <a class="nav-link" data-section="surec" href="${prefix}#surec">Nasıl Çalışıyoruz?</a>
        <a class="nav-link" data-section="sorular" href="${faqPrefix}#sorular">Sık Sorulanlar</a>
        <a class="nav-link" href="${prefix}blog/" ${blog?'aria-current="page"':''}>Blog</a>
        <a class="nav-link" data-section="iletisim" href="#iletisim">İletişim</a>
        <a class="button primary mob-only" href="${view?.whatsapp || whats}" ${dis}>${icon('WhatsApp',22)}WhatsApp’tan Fiyat Al</a>
      </nav>
      <div class="header-contact">
        <a class="header-phone" href="${view?.whatsapp || whats}" ${dis} aria-label="${firma.telefon} numarasına WhatsApp’tan yaz" title="WhatsApp’tan yaz">${icon('WhatsApp',21)}<span>${firma.telefon}</span></a>
        <button type="button" class="nav-toggle" aria-label="Menüyü aç" aria-expanded="false" aria-controls="main-nav">${icon('Menu',26)}${icon('X',26)}</button>
      </div>
    </div>
  </header>
  <div class="scrim" hidden></div>`;
}

export function faq(list,s=null,chat=fiyat(s?.ad)) {
  return `<section class="faq section" id="sorular">
    <div class="wrap faq-grid">
      <div class="faq-intro">
        <p class="overline">Merak ettikleriniz</p>
        <h2>Sık sorulan sorular</h2>
        <p>Başka bir sorunuz mu var?</p>
        <a class="text-link" href="${chat}" ${dis}>${icon('WhatsApp',21)}WhatsApp’tan sorun</a>
      </div>
      <div class="questions">
        ${list.map(([q,a],i)=>`<details name="sss" ${i===0?'open':''}><summary>${q}<span>${icon('Plus',20)}${icon('Minus',20)}</span></summary><p>${a}</p></details>`).join('\n')}
      </div>
    </div>
  </section>`
}
export function cards(list,prefix=''){
  return `<div class="cards">${list.map(s=>`<a class="service-card" href="${prefix}${s.yol}/">
    <div class="card-photo">${image(s.resim,prefix,'(max-width: 639px) 92vw, (max-width: 979px) 44vw, (max-width: 1440px) 29vw, 402px')}</div>
    <h3>${s.ad}</h3>
    <p>${s.ozet}</p>
  </a>`).join('\n')}</div>`
}
function footer(prefix,s,chat){
  return `<footer id="iletisim">
    <div class="wrap">
      <div class="footer-grid">
        <div class="company">
          ${brand(prefix)}
          <p>Eskişehir’in 14 ilçesinde, Bilecik Merkez’de ve Bozüyük’te yerinde mobilya montajı.</p>
          <a class="footer-areas" href="${prefix}hizmet-bolgelerimiz/">${icon('MapPin',21)}Hizmet Bölgelerimiz</a>
          <a class="instagram" href="${firma.instagram}" ${dis}>${icon('Instagram',22)}@eskisehir_mobilyaa</a>
        </div>
        <div>
          <h2>Hizmetlerimiz</h2>
          <ul class="service-links">${tumHizmetler.map(a=>`<li><a href="${prefix}${a.yol}/">${a.ad}</a></li>`).join('')}</ul>
        </div>
        <div class="contacts">
          <h2>İletişim</h2>
          <a href="${tel}">${icon('Phone',19)}${firma.telefon}</a>
          <a href="${chat || whats}" ${dis}>${icon('WhatsApp',22)}WhatsApp’tan yazın</a>
          <p>${icon('Clock',20)}Her gün ${firma.saat.join(' – ')}</p>
        </div>
      </div>
      <div class="credit"><span>© ${new Date().getFullYear()} Eskişehir Mobilya</span><a href="${prefix}hakkimizda/">Hakkımızda</a><a href="${prefix}blog/">Montaj rehberi</a><a href="#anasayfa">Sayfa başına dön</a></div>
    </div>
  </footer>
  <aside class="quick" hidden aria-label="Hızlı iletişim">
    <a class="button secondary" href="${tel}">${icon('Phone',19)}Ara</a>
    <a class="button primary" href="${chat || fiyat(s?.ad)}" ${dis}>${icon('WhatsApp',21)}WhatsApp’tan Fiyat Al</a>
  </aside>`;
}

const site = firma.alan;
const province = name=>({'@type':'AdministrativeArea',name,containedInPlace:{'@type':'Country',name:'Türkiye'}});
const area = [province('Eskişehir'), ...['Bilecik Merkez','Bozüyük'].map(name=>({
  '@type':'AdministrativeArea',name,containedInPlace:province('Bilecik')
}))];
const org = {'@type':'HomeAndConstructionBusiness','@id':site+'#isletme',name:firma.ad,url:site,telephone:'+'+num,
  logo:site+'assets/marka.svg',image:site+'assets/images/eskisehir-mobilya-montaji.jpg',
  areaServed:area, sameAs:[firma.instagram],
  openingHoursSpecification:[{'@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'], opens:firma.saat[0], closes:firma.saat[1]}]};
const metadata=s=>{
  const url=s?site+s.yol+'/':site;
  const title=s?'Eskişehir '+s.ad.split(' ').map(w=>w==='ve'?w:w[0].toLocaleUpperCase('tr')+w.slice(1)).join(' ')+' | '+firma.ad:'Eskişehir Mobilya Montajı | Uygun Fiyatlı Yerinde Kurulum';
  const desc=s?s.aciklama:'Eskişehir’de gardırop, mutfak ve banyo dolabı, yatak odası ve TV ünitesi montajı. IKEA, Koçtaş ve Bauhaus ürünleri için WhatsApp’tan fiyat alın.';
  const graph = [org,{'@type':'WebSite','@id':site+'#site',name:firma.ad,url:site,inLanguage:'tr-TR',publisher:{'@id':org['@id']}},
   {'@type':'WebPage','@id':url+'#sayfa',url,name:title,description:desc,inLanguage:'tr-TR',isPartOf:{'@id':site+'#site'},mainEntity:{'@id':s?url+'#hizmet':site+'#katalog'}}];
  if(s) graph.push({'@type':'Service','@id':url+'#hizmet',url,name:'Eskişehir '+s.ad,serviceType:s.ad,provider:{'@id':org['@id']},description:s.giris,areaServed:area,image:site+'assets/images/'+s.resim+'-1280.webp'},
   {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Ana Sayfa',item:site},{'@type':'ListItem',position:2,name:s.ad,item:url}]});
  else graph.push({'@type':'OfferCatalog','@id':site+'#katalog',name:'Eskişehir mobilya montaj hizmetleri',itemListElement:tumHizmetler.map(a=>({'@type':'Offer',url:site+a.yol+'/',itemOffered:{'@type':'Service','@id':site+a.yol+'/#hizmet',name:a.ad,provider:{'@id':org['@id']}}}))});
  return {graph,url,title,desc};
};

export function page(content,s=null,view=null) {
  const prefix=view?view.prefix:s?'../':'';
  const spec=view||metadata(s);
  const {url,desc,title}=spec;
  const graph=view?[org,...spec.graph]:spec.graph;
  const social=view?view.social:s?site+'assets/images/'+s.resim+'-1280.webp':site+'assets/images/eskisehir-mobilya-montaji.jpg';
  const pageClass=view?.kind || (view?(view.post?'journal-post':'journal-index'):s?'detail':'home');
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${html(title)}</title>
  <meta name="description" content="${html(desc)}">
  <meta name="theme-color" content="#ffffff">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${url}">
  <link rel="icon" href="${prefix}assets/marka.svg" type="image/svg+xml">
  <link rel="preload" href="${prefix}assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${prefix}assets/fonts/inter-tr-wght.woff2" as="font" type="font/woff2" crossorigin>
  <meta property="og:site_name" content="${firma.ad}">
  <meta property="og:type" content="${view?.post?'article':'website'}">
  ${view?.post?'<meta property="article:published_time" content="'+view.stamp+'">':''}
  <meta property="og:locale" content="tr_TR">
  <meta property="og:title" content="${html(title)}">
  <meta property="og:description" content="${html(desc)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${social}">
  <meta property="og:image:alt" content="${html(view?.alt||gorseller[s?.resim||'eskisehir-mobilya-montaji'].alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="${prefix}assets/site.css?v=20261214d">
  <link rel="stylesheet" href="${prefix}assets/${pageClass==='about'?'hakkimizda':['area','areas'].includes(pageClass)?'bolgeler':'blog'}.css?v=20261214d">
  <script>
    if (location.protocol === 'http:' && location.hostname === "${new URL(site).hostname}") {
      location.replace("${url}" + location.search + location.hash);
    } else if (location.hostname === "${new URL(site).hostname}") {
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-3ESFJHDD8D';
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', 'G-3ESFJHDD8D');
      document.head.appendChild(tag);
    }
  </script>
  <script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':graph})}</script>
  <script defer src="${prefix}assets/site.js?v=20261214b"></script>
</head>
<body id="anasayfa" class="${pageClass}">
  ${header(prefix,view)}
  <main id="icerik">${content}</main>
  ${footer(prefix,view?.service||s,view?.whatsapp)}
</body>
</html>\n`.replace(/[ \t]+$/gm, '');
}
