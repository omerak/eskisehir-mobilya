(() => {
  'use strict';
  const $ = (q, node = document) => node.querySelector(q);
  const $$ = (q, node = document) => [...node.querySelectorAll(q)];
  // Dosyayı Finder'dan açınca da dizin bağlantıları çalışsın.
  if (location.protocol === 'file:') {
    $$('a[href]').forEach(a => {
      const url = new URL(a.href);
      if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
        url.pathname += 'index.html';
        a.href = url.href;
      }
    });
  }
  document.documentElement.classList.add('js');

  const menu = $('#main-nav'), menuBtn = $('.nav-toggle'), shade = $('.scrim');
  const dropdown = $('.dropdown'), dropBtn = $('.drop-toggle'), drop = $('#service-menu');
  const mobile = matchMedia('(max-width: 1080px)');
  const expanded = b => b.getAttribute('aria-expanded') === 'true';
  function showDrop(visible) {
    dropBtn.setAttribute('aria-expanded', String(visible));
    dropBtn.setAttribute('aria-label', visible ? 'Hizmet listesini kapat' : 'Hizmet listesini aç');
    drop.hidden = !visible;
  }
  function showMenu(visible) {
    if (!visible) showDrop(false);
    menuBtn.setAttribute('aria-expanded', String(visible));
    menuBtn.setAttribute('aria-label', visible ? 'Menüyü kapat' : 'Menüyü aç');
    menu.classList.toggle('open',visible);
    shade.hidden = !visible;
    document.body.classList.toggle('nav-open',visible);
  }
  menuBtn.addEventListener('click', () => {
    showMenu(!expanded(menuBtn));
    if (expanded(menuBtn)) $('a',menu).focus({preventScroll:true});
  });
  dropBtn.addEventListener('click', () => showDrop(!expanded(dropBtn)));
  dropdown.addEventListener('keydown', e => {
    if(e.key === 'ArrowDown' && e.target.closest('button')) {
      e.preventDefault(); showDrop(true); $('a',drop).focus();
    }
  });
  menu.addEventListener('click', e => { if (e.target.closest('a')) showMenu(false); });
  document.addEventListener('click', e => {
    if (!dropdown.contains(e.target)) showDrop(false);
    if (!menu.contains(e.target) && !menuBtn.contains(e.target)) showMenu(false);
  });
  document.addEventListener('focusin', e => {
    if(!dropdown.contains(e.target)) showDrop(false);
    if(expanded(menuBtn) && !e.target.closest('.topbar')) showMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (expanded(dropBtn)) { showDrop(false); dropBtn.focus(); }
    else if (expanded(menuBtn)) { showMenu(false); menuBtn.focus(); }
  });
  mobile.addEventListener('change', () => showMenu(false));

  const frames = $$('.frame'), photos = $('.photos');
  if (frames.length) {
    const indicators = $$('.dots i'), live = $('.gallery-controls [aria-live]');
    let index = 0;
    function slide(delta) {
      frames[index].classList.remove('current');
      frames[index].setAttribute('aria-hidden', 'true');
      indicators[index].classList.remove('selected');
      index = (index + delta + frames.length) % frames.length;
      const frame = frames[index];
      frame.classList.add('current');
      frame.removeAttribute('aria-hidden');
      indicators[index].classList.add('selected');
      live.textContent = (index+1)+' / '+frames.length+' — '+$('img', frame).alt;
    }
    $$('[data-change]').forEach(b => b.addEventListener('click', () => slide(Number(b.dataset.change))));
    let initial = null;
    photos.addEventListener('touchstart',e=>{ initial=e.touches.length===1?e.touches[0]:null; }, {passive:true});
    photos.addEventListener('touchend', e => {
      if (!initial) return;
      const dx = e.changedTouches[0].clientX - initial.clientX;
      const dy = e.changedTouches[0].clientY - initial.clientY;
      if (Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.8) slide(dx<0?1:-1);
      initial=null;
    }, {passive:true});
  }

  const form = $('#teklif');
  if (form) {
    form.hidden = false;
    form.addEventListener('submit',e=>{
      e.preventDefault();
      const fields = new FormData(form);
      const service = fields.get('urun');
      const place = fields.get('mahalle').trim();
      const model = fields.get('detay').trim();
      const lines = ['Merhaba, '+(service==='Diğer mobilyalar'?'mobilya montajı':service.toLocaleLowerCase('tr'))+' için fiyat almak istiyorum.'];
      if(place) lines.push('İlçe / mahalle: '+place);
      if(model) lines.push('Ürün: '+model);
      const url = form.dataset.phone+'?text='+encodeURIComponent(lines.join('\n'));
      window.open(url,'_blank','noopener,noreferrer');
    });
  }
  const controls=$('.journal-controls');
  if(controls){
    const buttons=$$('[data-filter]',controls), items=$$('[data-topic]');
    controls.hidden=false;
    buttons.forEach(b=>b.addEventListener('click',()=>{
      const topic=b.dataset.filter;
      buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      items.forEach(x=>{x.hidden=!!topic && x.dataset.topic!==topic;});
      $('#story-count').textContent=items.filter(x=>!x.hidden).length+' yazı';
    }));
  }
  const quick = $('.quick');
  const sections = $$('.nav-link[data-section]').map(a=>[a,$('#'+a.dataset.section)]).filter(([,s])=>s);
  const home = document.body.classList.contains('home');
  const end = $('footer'), cta = $('.actions') || $('.journal-intro') || $('.list-heading');
  let queued = false;
  function update() {
    queued = false;
    const last = end.getBoundingClientRect().top < innerHeight*.72 || Math.ceil(scrollY+innerHeight)>=document.documentElement.scrollHeight-2;
    quick.hidden = !(cta.getBoundingClientRect().bottom < 40 && !last);
    if(!home) return;
    let section = 'anasayfa';
    for (const [a, s] of sections) {
      if (s.getBoundingClientRect().top <= 142) section = a.dataset.section;
    }
    if (last) section = 'iletisim';
    for(const [a] of sections) {
      if (a.dataset.section === section) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('pageshow',schedule);
  update();
})();
