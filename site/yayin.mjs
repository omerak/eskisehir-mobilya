import { cpSync, readFileSync, writeFileSync } from 'node:fs';
import { firma } from './src/icerik.mjs';

const docs = new URL('../docs/', import.meta.url);
const domain = readFileSync(new URL('CNAME', docs), 'utf8').trim();
if (domain !== new URL(firma.alan).hostname) {
  throw new Error('docs/CNAME ile site alan adı eşleşmiyor.');
}

// Eski bağlantılar ve CNAME korunurken kontrol edilmiş çıktıyı kopyala.
cpSync(new URL('./dist/', import.meta.url), docs, { recursive: true });
writeFileSync(new URL('.nojekyll', docs), '');
console.log('GitHub Pages dosyaları docs/ klasörüne kopyalandı.');
