import {whats} from './ortak.mjs';
export function promo(d,service,photo,base='',focus='50%'){
 const path=d.hedef.startsWith('#')?d.hedef:d.hedef+'/';
 return `<div class="em-box"><aside class="em-promo" aria-label="${service}"><div class="em-content"><span class="em-caption">${service}</span><strong class="em-hook">${d.cagri}</strong><p class="em-copy">${d.metin}</p><div class="em-row"><a class="em-link em-main" href="${base+path}">${d.dugme} <i aria-hidden="true">→</i></a><a class="em-link em-second" href="${whats}?text=${encodeURIComponent('Merhaba, '+d.mesaj+'.')}" target="_blank" rel="noopener noreferrer">${d.resim==='ayni-gun'?'WhatsApp’tan saat sor':'WhatsApp’tan fiyat al'}</a></div></div><figure style="--f:${focus}">${photo}</figure></aside></div>`
}
