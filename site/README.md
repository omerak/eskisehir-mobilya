# Eskişehir Mobilya

## Önizleme

`dist/blog/index.html` ile montaj rehberini, `dist/index.html` ile ana sayfayı açın. Bu iki dosya da `dist` klasörünün içinden doğrudan çalışır. Yerel önizlemede hizmet sayfalarına geçiş için JavaScript açık olmalı. Siteyi oluşturan tüm dosyalar `dist` klasöründedir.

İsterseniz proje klasöründe `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` komutuyla yerel sunucu açıp tarayıcıdan `http://127.0.0.1:8000/` adresine gidebilirsiniz.

## Düzenleme

Siteyi güncellemek için Node.js 20 veya daha yeni bir sürüm yeterlidir. Harici paket ve veritabanı gerekmez.

- `src/icerik.mjs` içinde telefon, Instagram, çalışma saati, alan adı, hizmet içerikleri ve görsel bilgileri bulunur.
- `build.mjs` ana sayfayı, Hakkımızda sayfasını, 7 hizmet sayfasını, blog dizinini, 21 rehberi, site haritasını ve robots.txt dosyasını oluşturur.
- `src/hakkimizda.mjs` ekibin tanıtımını ve AboutPage verisini, `src/hakkimizda.css` sayfa tasarımını içerir. Kapak için yapay zekâyla üretilen temsili atölye görselinin üç WebP sürümü `src/assets/images/mobilya-imalati-olcu-*` adıyla saklanır.
- `src/ortak.mjs` ortak menüleri, üst ve alt bölümleri, meta etiketleri ve yapılandırılmış verileri içerir.
- `src/site.css`, `src/site.js`, `src/marka.svg` ve `src/icons.json` görünümü ve etkileşimleri belirler.
- WebP görselleri ve sosyal paylaşım fotoğrafı `src/assets/images` içinde, Türkçe destekli Inter dosyaları `src/assets/fonts` içindedir. Derleme bu kaynakları yayına hazır sürüme kopyalar.

## Blog ve hizmet kartları

- `src/yazilar/01.md` ile `21.md` arasındaki dosyalar yazı metinlerini içerir. Her yazıda `<!-- hizmet -->` satırı, kartın konumunu belirler. Kart satırının üstünde ve altında birer boş satır bırakın. Son bölümde `## Sık sorulan sorular` başlığının altında üç adet `###` soru ve kısa yanıt vardır.
- `src/rehber.json` dosyasında her yazının numarası, adresi, SEO başlığı ve açıklaması, görseli, hizmet hedefi, kart metinleri ve WhatsApp mesajı bulunur. Dosya sırası blogdaki gösterim sırasını belirler. İlk yazı öne çıkar. `ilgili` alanı diğer üç yazının numarasını içerir. Gerekirse `whatsappDugme` ile randevu veya fiyat talebine uygun düğme metni verilebilir.
- `src/blog.mjs` ve `src/blog.css` blog görünümünü, `src/banner.mjs` ve `src/banner.css` ise görsel hizmet kartını belirler. Kartlar ilgili hizmet sayfasını açar. Usta seçimi rehberi ana sayfadaki hizmet listesine yönlendirir.
- `src/assets/blog` içinde her yazıya özel temsili görsellerin 500 ve 1.000 piksel genişliğinde WebP sürümleri yer alır. Yapay zekâyla üretilen bu görseller tamamlanmış müşteri işlerini belgelemiyor.
- Yazılardaki fiyat ve süre örnekleri için metindeki kaynaklara bakabilirsiniz. Yayından önce tutarların güncelliğini kontrol edin. Gerçek yayın günü farklıysa `src/blog.mjs` içindeki `stamp` ve `dateLabel` alanlarını güncelleyin.

## Derleme ve kontrol

Değişiklikten sonra aşağıdaki komutları proje klasöründe çalıştırın.

```sh
node build.mjs
node kontrol.mjs
node onizleme.cjs ../Eskisehir-Mobilya-Blog.html
```

Son komut tek dosyalık bir önizleme oluşturur. Tarayıcıda bu dosyayı açarak blogdan başlayıp tüm siteyi gezebilirsiniz. Site içi geçişler için sunucu gerekmez. WhatsApp ve dış kaynaklar için internet bağlantısı gerekir. Önizleme arama motorlarına kapalıdır.

## İletişim ve görseller

Arama ve WhatsApp için 0530 231 87 24 kullanılır. Fiyat talebi formu metni tarayıcıda oluşturur ve WhatsApp sohbetini açar. Gönderim müşterinin onayına bağlıdır. Form verileri sitede saklanmaz.

Giriş fotoğrafının kaynak numarası 2786745121’dir. Sağlanan yedi Shutterstock görseli hizmetleri örneklemek için kullanılmıştır. Kaynak dosya numaraları `src/icerik.mjs` içinde yer alır. Gerçek uygulama örnekleri için Instagram profiline bağlantı verilir.

## Yayın

Yalnızca `dist` klasörünün içeriğini web sunucusunun kök dizinine kopyalayın. Sunucu her dizinde `index.html` dosyasını göstermelidir. Ana alan adı `https://eskisehirmobilya.com/` olarak ayarlandı. Sayfa adresleri sonu eğik çizgili sürüme işaret eder.

Yayından sonra ana sayfayı, hizmet adreslerini, arama ve WhatsApp düğmelerini kontrol edin. Search Console üzerinden `https://eskisehirmobilya.com/sitemap.xml` adresini gönderin. Gerçek çalışma adresi verilmediği için yapılandırılmış veride sokak adresi, konum koordinatı veya kullanıcı puanı yer almıyor.

Inter ve Lucide lisansları `dist/assets` altında bulunur.
