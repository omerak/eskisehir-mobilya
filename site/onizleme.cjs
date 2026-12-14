const fs=require('node:fs');
const out=require('node:path').resolve(process.argv[2] || 'Eskisehir-Mobilya-Blog.html');
process.chdir(__dirname);
const read=filename=>fs.readFileSync('dist/'+filename,'utf8');
function uri(filename,mime) {
  return 'data:'+mime+';base64,'+fs.readFileSync('dist/assets/'+filename).toString('base64')
}
const pages={},media={};
const css=['site','blog','hakkimizda','bolgeler'].map(name=>read('assets/'+name+'.css')).join('\n').replace(/url\((fonts\/[^)]+)\)/g,(_,file)=>'url('+uri(file,'font/woff2')+')');
const master='https://eskisehirmobilya.com/';
const directories=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(([,s])=>new URL(s).pathname.slice(1));
for(const dir of directories) {
  const page=read(dir+'index.html');
  const body=page.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1]
    .replace(/<source [^>]*>/g,'')
    .replace(/\s*srcset="[^"]+"\s*sizes="[^"]+"/g,'')
    .replace(/src="(?:\.\.\/)*assets\/([^"]+)"/g,(_,file)=>{
       media[file] ??= uri(file,file.endsWith('.svg')?'image/svg+xml':'image/webp');
       return 'data-media="'+file+'"';
    })
    .replace(/href="([^"]+)"/g,(_,href)=>{
       const u =new URL(href,master+dir);
       if(u.origin+'/'!==master) return _;
       return 'href="#'+u.pathname+(u.hash?'!'+u.hash.slice(1):'')+'"';
    });
  pages['/'+dir]={body,cls:page.match(/<body[^>]*class="([^"]+)"/)[1],title:page.match(/<title>(.+?)<\/title>/)[1]};
}
let js = read('assets/site.js')
  .replace(/  \/\/ Dosyayı[\s\S]*?  document.documentElement.classList.add/, '  document.documentElement.classList.add')
  .replaceAll("document.addEventListener(","on(document,")
  .replaceAll("mobile.addEventListener(","on(mobile,")
  .replaceAll("\n  addEventListener(","\n  on(window,");
const html=`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title>Eskişehir Mobilya</title>
<link rel="icon" href="${media['marka.svg']}">
<style>${css}</style>
</head>
<body id="anasayfa">
<noscript>Bu tek dosyalık önizleme için JavaScript’i etkinleştirin.</noscript>
<script>
const pages=${JSON.stringify(pages).replaceAll('<','\\u003c')};
const media=${JSON.stringify(media)};
let current, listeners;
function setup(){
  listeners?.abort();
  listeners=new AbortController();
  const on=(target,event,callback,options={})=>target.addEventListener(event,callback,{...options,signal:listeners.signal});
  ${js}
}
function route(){
  const [key,anchor]=location.hash.slice(1).split('!');
  const path=Object.hasOwn(pages,key)?key:'/blog/';
  const next=pages[path];
  const changed=current!==path;
  if(changed){
    document.title=next.title;
    document.body.className=next.cls;
    document.body.innerHTML=next.body;
    document.querySelectorAll('[data-media]').forEach(el=>el.src=media[el.dataset.media]);
    current=path;
    setup();
  }
  const spot=document.getElementById(anchor||'anasayfa');
  if(spot)spot.scrollIntoView({behavior:changed?'instant':'auto',block:'start'});
}
window.addEventListener('hashchange',route);
route();
</script>
</body>
</html>`;
fs.writeFileSync(out,html);
console.log(out,Math.ceil(Buffer.byteLength(html)/1024)+' KiB');
