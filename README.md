# Eskişehir Mobilya

[eskisehirmobilya.com](https://eskisehirmobilya.com/) için ana sayfa, [Hakkımızda](https://eskisehirmobilya.com/hakkimizda/), [16 hizmet bölgesi ve bölge dizini](https://eskisehirmobilya.com/hizmet-bolgelerimiz/), 7 hizmet sayfası ve [21 yazılık montaj rehberi](https://eskisehirmobilya.com/blog/) bulunur. GitHub Pages, `main` dalındaki `docs/` klasöründen yayın yapar.

## Güncelleme

1. Metinleri ve iletişim bilgilerini [site/src](site/src) altında düzenleyin. [İçerik kılavuzu](site/README.md) yazı ve hizmet kartı alanlarını açıklar.
2. Proje kökünde Node.js 20 veya üzeri ile `npm run build` çalıştırın. Ek paket gerektirmeyen bu komut sayfaları üretir, bağlantıları denetler ve doğrulanan çıktıyı `docs/` içine kopyalar. Alan adı `docs/CNAME` ile eşleşmelidir.
3. `docs/index.html` ve `docs/blog/index.html` dosyalarını yerel olarak açın. Kaynak ve yayın değişikliklerini birlikte inceleyip aynı commit'e alın.

Üst menüdeki yeşil düğme WhatsApp sohbetini açar. Arama düğmeleri telefon uygulamasını açar. Google Analytics, yalnızca sitenin kendi alan adında yüklenir.

Her bölgenin metni, aramada kullanılan mahalleler, öne çıkan üç hizmet, rehber ve komşu sayfalar [bolgeler.json](site/src/bolgeler.json) içindedir. İlk hizmet teklifte varsayılan seçimdir. Form, müşterinin WhatsApp üzerinden kendisinin gönderebileceği bir mesaj hazırlar.

## Yerel geliştirme

`npm run build:site` sadece `site/dist/` çıktısını hazırlar ve denetler. Vite ile önizleme için önce `npm ci`, sonra `npm run dev` çalıştırın. Kaynak değiştikten sonra yeniden derleyin. Eski React uygulaması kök dizindeki `src/` klasöründe korunur. Ona ait komutlar `npm run dev:legacy`, `npm run build:legacy` ve `npm run preview:legacy` şeklindedir.
