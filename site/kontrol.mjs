import {regions,regionPath,regionRoot,areaSpec} from './src/bolgeler.mjs';
import {articles} from './src/blog.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {firma, gorseller, tumHizmetler} from './src/icerik.mjs';
import {tel,whats} from './src/ortak.mjs';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const read = file=>fs.readFileSync('dist/'+file,'utf8');
const sitemap = read('sitemap.xml');
const pages = ['','hakkimizda/',regionRoot,...regions.map(regionPath),...tumHizmetler.map(s=>s.yol+'/'),'blog/',...articles.map(p=>'blog/'+p.yol+'/')];
for(const key of ['resim','yol','mesaj','cagri','id']) assert.equal(new Set(articles.map(p=>p[key])).size,articles.length,key);
assert.equal(regions.length,16);
assert.equal(regions.filter(r=>r.il==='Eskişehir').length,14);
assert.equal(new Set(regions.map(regionPath)).size,regions.length);
assert.equal(new Set(regions.flatMap(r=>r.sorular.map(([q])=>q))).size,regions.length*2);
const names = new Set(), descs = new Set();
let links=0,wa=0,tels=0;
for(const dir of pages) {
  const html = read(dir+'index.html');
  const url = firma.alan+dir;
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1,dir);
  assert.ok(html.includes('property="og:url" content="'+url+'"')&&html.includes('lang="tr"'),url);
  const social=html.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(social?.startsWith(firma.alan)&&fs.existsSync(path.join('dist',social.slice(firma.alan.length))),dir);
  for(const [img] of html.matchAll(/<img [^>]+>/g)){
    for(const attr of ['alt','width','height'])assert.ok(img.includes(' '+attr+'="'),dir+' '+attr);
  }
  const ids = Array.from(html.matchAll(/\sid="(.*?)"/g),m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,dir);
  const region=regions.find(r=>dir===regionPath(r));
  const chat=region?areaSpec(region).whatsapp:whats;
  const footerLink=html.match(/<footer[^>]*>[\s\S]*?class="footer-areas" href="([^"]+)"/);
  assert.equal(new URL(footerLink[1],url).href,firma.alan+regionRoot);
  const headerLink=html.match(/<a class="header-phone"[^>]*>.*?<\/a>/g);
  assert.equal(headerLink?.length,1,dir);
  assert.ok(headerLink[0].includes('href="'+chat+'"') && headerLink[0].includes('ic-WhatsApp') && headerLink[0].includes('<span>'+firma.telefon+'</span>'),dir);
  assert.ok(headerLink[0].includes('aria-label="') && headerLink[0].includes('WhatsApp’tan yaz') && headerLink[0].includes('rel="noopener noreferrer"'),dir);
  assert.ok(html.includes('href="'+tel+'"'),dir);
  assert.ok(html.includes('gtag/js?id=G-3ESFJHDD8D'),dir);
  assert.ok(html.includes('location.replace("'+url+'" + location.search + location.hash)'),dir);
  assert.ok(sitemap.includes('<loc>'+url+'</loc>'),url);
  assert.ok(html.includes('rel="canonical" href="'+url+'"'),url);
  names.add(html.match(/<title>(.*?)<\/title>/)[1]);
  descs.add(html.match(/<meta name="description" content="(.*?)"/)[1]);
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
  assert.equal(data[0].telephone,tel.slice(4));
  if(dir)assert.equal(data.find(n=>n['@type']==='BreadcrumbList')?.itemListElement.at(-1).item,url);
  const aboutURL=firma.alan+'hakkimizda/';
  for (const element of ['header','footer']){
    const part=html.match(new RegExp('<'+element+'[^>]*>([\\s\\S]*?)</'+element+'>'))[1];
    const href=part.match(/<a [^>]*href="([^"]+)"[^>]*>Hakkımızda<\/a>/)?.[1];
    assert.equal(new URL(href,url).href,aboutURL,dir+' '+element);
  }
  const type=dir==='hakkimizda/'?'AboutPage':(dir==='blog/'||dir===regionRoot)?'ItemList':dir.startsWith('blog/')?'BlogPosting':dir?'Service':'OfferCatalog';
  assert.ok(data.some(o=>o['@type']===type));
  assert.ok(!html.includes('undefined'),dir);
  if(dir===regionRoot){
    const list=data.find(n=>n['@type']==='ItemList');
    assert.ok(html.includes('data-section="sorular" href="#sorular"'));
    assert.ok(html.indexOf('id="sorular"')>html.indexOf('id="bolge-listesi"'));
    assert.equal((html.match(/<details name="sss"/g)||[]).length,6);
    assert.equal((html.match(/<details name="sss" open>/g)||[]).length,1);
    assert.equal(list.numberOfItems,regions.length);
    assert.deepEqual(list.itemListElement.map(item=>item.item),regions.map(r=>firma.alan+regionPath(r)));
    for(const r of regions)assert.ok(html.includes('href="'+r.slug+'-mobilya-montaji/"'));
  }
  if(region){
    const service=data.find(n=>n['@type']==='Service');
    assert.equal(service.areaServed.containedInPlace.name,region.il);
    assert.ok(service.areaServed.name.startsWith(region.ad));
    const offers=service.hasOfferCatalog.itemListElement;
    assert.equal(new Set(offers.map(item=>item.url)).size,3,dir);
    assert.deepEqual([...html.matchAll(/class="service-banner" href="([^"]+)"/g)].map(m=>new URL(m[1],url).href),offers.map(item=>item.url));
    assert.deepEqual([...html.matchAll(/data-offer="([^"]+)"/g)].map(m=>m[1]),offers.map(item=>item.itemOffered.name));
    assert.ok(html.includes('value="'+offers[0].itemOffered.name+'" selected'));
    assert.equal((html.match(/<details /g)||[]).length,2);
    assert.ok(html.includes('name="bolge" id="bolge" readonly value="'+region.ad));
    assert.ok(html.includes('id="teklif" data-phone="'+whats+'"'));
    assert.ok(html.includes('class="button local-chat" href="'+chat+'"'));
    assert.ok(new URL(chat).searchParams.get('text').includes(region.ad));
  }
  if(type==='AboutPage'){
    const about=data.find(o=>o['@type']==='AboutPage');
    assert.equal(about.mainEntity['@id'], data[0]['@id']);
    assert.equal(about.url,aboutURL);
    assert.equal(data.find(o=>o['@id']===about.breadcrumb['@id']).itemListElement.at(-1).item,aboutURL);
    assert.ok(html.includes('property="og:image" content="'+about.image+'"'));
    assert.ok(html.includes('href="../hakkimizda/" aria-current="page">Hakkımızda</a>'));
    assert.equal((html.split('</header>')[0].match(/aria-current=/g)||[]).length,1);
    assert.ok(html.includes('class="actions"') && html.includes('class="about-cover"'));
    assert.ok(!html.includes('undefined') && !html.includes('class="journal-post"'));
  }
  if(dir==='blog/'){
    const list=data.find(o=>o['@type']==='ItemList');
    const articleUrls=articles.map(p=>url+p.yol+'/');
    assert.equal(list.numberOfItems,articles.length);
    assert.deepEqual(list.itemListElement.map(item=>item.item),articleUrls);
    assert.deepEqual([...html.matchAll(/<a [^>]*href="([^"]+)"[^>]* data-topic=/g)].map(([,href])=>new URL(href,url).href),articleUrls);
  }
  if(type==='BlogPosting'){
    assert.ok(html.includes('href="../../hakkimizda/" rel="author"'));
    const p=articles.find(a=>dir==='blog/'+a.yol+'/');
    assert.ok(p.count>=800 && p.count<=1200,p.yol+' kelime '+p.count);
    const target='../../'+p.hedef+(p.hedef.startsWith('#')?'':'/');
    assert.ok(html.includes('class="em-link em-main" href="'+target+'"'));
    assert.ok(html.includes('>'+(p.whatsappDugme||'WhatsApp’tan fiyat al')+'</a>'));
    assert.ok(html.includes(encodeURIComponent('Merhaba, '+p.mesaj+'.')));
    assert.equal((html.match(/<aside class="em-promo"/g)||[]).length,1);
    assert.equal((html.match(/<details>/g)||[]).length,3);
    assert.ok(!/<!-- hizmet -->|\bundefined\b|\[.+\]\(\.\.\//.test(html));
    assert.equal(data.find(t=>t['@type']==='BlogPosting').url,url);
    assert.ok(html.includes('alt="'+p.alt+'"'));
    assert.ok(html.match(/<aside class="em-promo"[\s\S]*?<\/aside>/)?.[0].includes('assets/blog/'+p.resim+'-1000.webp'));
    assert.ok(p.ilgili.length===3 && new Set(p.ilgili).size===3 && p.ilgili.every(id=>id!==p.id && articles.some(x=>x.id===id)));
    assert.ok([...read('blog/index.html').matchAll(/href="([^"]+)"/g)].some(([,v])=>new URL(v,firma.alan+'blog/').href===url),p.yol);
  }
  assert.ok(html.includes('href="'+firma.instagram+'"'));
  assert.equal((html.match(/fetchpriority="high"/g)||[]).length,dir===regionRoot?0:1,dir);
  for(const [,v] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(v.startsWith('tel:')){assert.equal(v,tel);tels++;continue}
    if(v.startsWith('https://wa.me/')){assert.equal(v.split('?')[0],whats);wa++;continue}
    if(v===firma.instagram)continue;
    const u=new URL(v,url);
    if(u.origin+'/'!==firma.alan){
      assert.ok(dir.startsWith('blog/') && u.protocol==='https:' && ['armut.com','www.ikea.com.tr','www.montajservis.com.tr','www.istanbulmontaj.com.tr','montajal.com'].includes(u.host),v);continue;
    }
    let file=u.pathname.slice(1);
    if(!file||file.endsWith('/'))file+='index.html';
    assert.ok(fs.existsSync(path.join('dist',file)),file+' bulunamadı');
    if(u.hash)assert.ok(read(file).includes('id="'+u.hash.slice(1)+'"'),v);
    links++;
  }
  for(const [,set] of html.matchAll(/srcset="([^"]+)"/g)){
    for (const part of set.split(', ')) assert.ok(fs.existsSync(path.join('dist',dir,part.split(' ')[0])),part);
  }
}
assert.equal(names.size,pages.length);
assert.equal(descs.size,pages.length);
assert.equal((sitemap.match(/<loc>/g)||[]).length,pages.length);
assert.ok(read('robots.txt').includes(firma.alan+'sitemap.xml'));
assert.equal(gorseller['eskisehir-mobilya-montaji'].kaynak,'2786745121');
assert.ok(read('index.html').includes('class="frame current"'));
assert.ok(read('index.html').includes('data-phone="'+whats+'"'));
for(const [,asset] of read('assets/site.css').matchAll(/url\(([^)]+)\)/g))assert.ok(fs.existsSync('dist/assets/'+asset));
for(const file of ['site.css','site.js','marka.svg','hakkimizda.css','bolgeler.css'])assert.equal(read('assets/'+file),fs.readFileSync('src/'+file,'utf8'));
console.log(`${pages.length} sayfa, ${links} iç bağlantı ve kaynak, ${tels} arama ve ${wa} WhatsApp bağlantısı doğrulandı.`);
