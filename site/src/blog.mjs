import {readFileSync} from 'node:fs';
import {firma,tumHizmetler} from './icerik.mjs';
import {icon,html,whats,dis,picture} from './ortak.mjs';
import {promo} from './banner.mjs';

 const data=JSON.parse(readFileSync(new URL('./rehber.json', import.meta.url),'utf-8'));
 const root=firma.alan,stamp='2026-12-14',dateLabel='14 Aralık 2026';
 const mkURL=p=>root+'blog/'+(p?p.yol+'/':'');
 const active=p=>tumHizmetler.find(s=>s.yol===p.hedef);
 const articles=data.map(p=>{
  const md=readFileSync(new URL('yazilar/'+String(p.id).padStart(2,'0')+'.md',import.meta.url),'utf-8').trim();
  const [name,lead,...rest]=md.split(/\n{2,}/);
  const title=name.replace(/^# /,'');
  const count=md.replace(/\[([^\]]+)\]\(.*?\)/g,'$1').match(/[\p{L}\p{N}]+(?:[’–.-][\p{L}\p{N}]+)*/gu).length;
  return {...p,title,lead,rest,count,minutes:Math.max(1,Math.round(count/200))};
 });
 const find=id=>articles.find(p=>p.id===id);
 const photo=(p,pre,hero=false,cls='',decorative=false)=>{
  const path=pre+'assets/blog/'+p.resim;
  return picture(path+'-500.webp',`<img src="${path}-1000.webp" srcset="${path}-500.webp 500w, ${path}-1000.webp 1000w" sizes="${hero?'(max-width: 880px) 94vw, 52vw':'(max-width: 640px) 93vw, (max-width: 980px) 44vw, 405px'}" class="${cls}" style="object-position:${p.odak} 50%" width="1000" height="500" alt="${decorative?'':html(p.alt)}" ${hero?'fetchpriority="high" loading="eager"':'loading="lazy"'} decoding="async">`)
 };
 const metaLine=p=>`<div class="journal-by"><span>${p.kategori}</span><span>${icon('Clock3',15)} ${p.minutes} dk okuma</span></div>`;
 const card=(p,pre,h=3)=>`<a class="journal-card" href="${pre}blog/${p.yol}/" data-topic="${p.kategori}"><div class="journal-cover">${photo(p,pre)}</div>${metaLine(p)}<h${h}>${html(p.title)}</h${h}><span class="read-link">Yazıyı oku ${icon('ChevronRight',17)}</span></a>`;
 const grid=(posts,pre,h)=>`<div class="journal-grid">${posts.map(p=>card(p,pre,h)).join('')}</div>`;
 function selection(pre='',ids=[16,18,1],heading='Montaj rehberleri'){
  return `<section class="wrap section reading"><div class="section-head"><h2>${heading}</h2><a href="${pre}blog/" class="text-link">Tüm yazılar ${icon('ChevronRight',18)}</a></div>${grid(ids.map(find).filter(Boolean),pre,3)}</section>`;
 }
 function inline(t){
  return html(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\(((?:\.\.\/|https:\/\/)[^)]+)\)/g,(_match,a,url)=>`<a href="${url}" ${url.startsWith('https:')?dis:''}>${a}</a>`);
 }
 function block(t,p){
  if(t==='<!-- hizmet -->'){
   const s=active(p);
   const photoHTML=photo(p,'../../',false,'',true);
   return promo(p,s?.ad||'Montaj hizmetleri',photoHTML,'../../',p.odak);
  }
  if(t.startsWith('### '))return `<h3>${html(t.slice(4))}</h3>`;
  if(t.startsWith('> '))return `<blockquote>${inline(t.slice(2))}</blockquote>`;
  if(t.startsWith('- '))return `<ul>${t.split('\n').map(l=>`<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
  if(t.startsWith('|')){
   const [top,,...rows]=t.split('\n'),cells=r=>r.slice(1,-1).split('|').map(c=>inline(c.trim()));
   const th=cells(top);
   const table=`<table><thead><tr>${th.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cells(r).map((c,i)=>`<td data-column="${th[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  return p.tabloyuOzetteGizle ? `<div data-nosnippet>${table}</div>` : table;
  }
  return `<p>${inline(t)}</p>`;
 }
 function article(p){
  const heads=p.rest.filter(t=>t.startsWith('## ')).map(t=>t.slice(3)),id=i=>i===heads.length-1?'sorular':'bolum-'+(i+1);
  const start=p.rest.indexOf('## Sık sorulan sorular'),sections=p.rest.slice(0,start),faqs=p.rest.slice(start+1);
  let j=0;
  const body=sections.map(t=>t.startsWith('## ')?`<h2 id="${id(j++)}">${html(t.slice(3))}</h2>`:block(t,p)).join('\n');
  const questions=faqs.map((q,i)=>i%2?'':`<details><summary>${html(q.slice(4))}<span>${icon('Plus',20)}${icon('Minus',20)}</span></summary><p>${inline(faqs[i+1])}</p></details>`).join('');
  const cta=`<a class="button primary" ${dis} href="${whats}?text=${encodeURIComponent('Merhaba, '+p.mesaj+'.')}">${icon('WhatsApp',21)}WhatsApp’tan sor</a>`;
  return `<article>
   <header class="journal-head"><div class="wrap">
    <nav aria-label="Sayfa yolu" class="breadcrumbs"><a href="../../">Ana Sayfa</a><span>/</span><a href="../">Blog</a><span>/</span><span aria-current="page">${p.kategori}</span></nav>
    <div class="journal-intro"><div>${metaLine(p)}<h1>${html(p.title)}</h1><p class="journal-author"><a href="../../hakkimizda/" rel="author">${firma.ad}</a> <span>·</span> <time datetime="${stamp}">${dateLabel}</time></p></div>
    ${photo(p,'../../',true,'journal-hero')}</div>
   </div></header>
   <div class="wrap story-layout">
    <aside class="story-aside"><nav aria-label="İçindekiler"><p class="overline">Bu yazıda</p>${heads.map((h,i)=>`<a href="#${id(i)}">${html(h)}</a>`).join('')}</nav>
    <div class="aside-action">${cta}</div></aside>
    <div class="story-body">
     <p class="story-lead">${inline(p.lead)}</p>${body}
     <section class="story-faq"><h2 id="sorular">Sık sorulan sorular</h2><div class="questions">${questions}</div></section>
     <div class="story-end"><div><strong>Kurulumu birlikte planlayalım</strong><p>Ürün fotoğrafı ve mahalle bilgisiyle başlayabiliriz.</p></div>${cta}</div>
    </div>
   </div></article>
   ${selection('../../',p.ilgili,'İlgili yazılar')}`;
 }
 function index(){
  const top=articles[0],filters=['Tümü',...new Set(articles.map(p=>p.kategori))];
  return `<section class="wrap journal-list">
   <nav aria-label="Sayfa yolu" class="breadcrumbs"><a href="../">Ana Sayfa</a><span>/</span><span aria-current="page">Blog</span></nav>
   <div class="list-heading"><div><p class="overline">Eskişehir Mobilya · Blog</p><h1>Montaj rehberi</h1></div><p>İlk ölçüden son kapak ayarına kadar, mobilyalarınızı kurdururken işinize yarayacak bilgiler.</p></div>
   <a href="${top.yol}/" class="journal-feature" data-topic="${top.kategori}">
   ${photo(top,'../',true)}<div>${metaLine(top)}<h2>${html(top.title)}</h2><p>${html(top.aciklama)}</p><span class="button primary">Rehberi oku ${icon('ChevronRight',18)}</span></div></a>
   <div class="journal-controls" hidden><div role="group" aria-label="Yazıları konuya göre filtrele">${filters.map((f,i)=>`<button type="button" data-filter="${i?f:''}" aria-pressed="${i===0}">${f}</button>`).join('')}</div><span aria-live="polite" id="story-count">${articles.length} yazı</span></div>
   ${grid(articles.slice(1),'../',2)}
   <div class="list-help"><div><h2>Hangi mobilya kurulacak?</h2><p>Montajın kapsamını ve teklif için gereken bilgileri inceleyin.</p></div><a class="button secondary" href="../#hizmetler">Hizmetlere göz at ${icon('ChevronRight',19)}</a></div></section>`;
 }
 function blogSpec(p=null){
  const title=p?.seo||'Eskişehir Mobilya Montaj Rehberi | Fiyatlar ve Kurulum',desc=p?.aciklama||'Eskişehir’de mobilya montajı, acil söküm, taşınma, IKEA ve Koçtaş ürünlerinin kurulumu için pratik rehberler, ölçü örnekleri ve fiyat bilgileri.';
  const url=mkURL(p),img=p||articles[0],social=root+'assets/blog/'+img.resim+'-1000.webp';
  const parent={'@id':root+'#isletme'},element=(position,name,item)=>({'@type':'ListItem',position,name,item});
  const crumbs=[element(1,'Ana Sayfa',root),element(2,'Blog',mkURL())];
  if(p)crumbs.push(element(3,p.title,url));
  const graph=[{'@type':'WebSite','@id':root+'#site',url:root,publisher:parent,name:firma.ad,inLanguage:'tr-TR'},
   {'@type':'BreadcrumbList','@id':url+'#yol',itemListElement:crumbs},
   {'@type':p?'WebPage':'CollectionPage','@id':url+'#sayfa',url,name:title,description:desc,inLanguage:'tr-TR',isPartOf:{'@id':root+'#site'},breadcrumb:{'@id':url+'#yol'},mainEntity:{'@id':url+'#ana'}}];
  if(p)graph.push({'@type':'BlogPosting','@id':url+'#ana',mainEntityOfPage:{'@id':url+'#sayfa'},url,headline:p.title,description:desc,image:social,datePublished:stamp,dateModified:stamp,articleSection:p.kategori,wordCount:p.count,author:parent,publisher:parent,inLanguage:'tr-TR',isPartOf:{'@id':mkURL()+'#sayfa'}});
  else graph.push({'@type':'ItemList','@id':url+'#ana',numberOfItems:articles.length,itemListElement:articles.map((a,i)=>element(i+1,a.title,mkURL(a)))});
  return {title,desc,url,graph,social,alt:img.alt,prefix:p?'../../':'../',post:p,service:p?active(p):null,stamp}
 }

export {articles, article, index, selection, blogSpec};
