export const firma = {
  ad: 'Eskişehir Mobilya',
  telefon: '0530 231 87 24',
  instagram: 'https://www.instagram.com/eskisehir_mobilyaa/',
  alan: 'https://eskisehirmobilya.com/',
  saat: ['09:00', '20:00']
};

export const gorseller = {
  'mobilya-imalati-olcu': {
    alt: 'Atölyede ahşap mobilya panelini gönye ve kalemle işaretleyen usta',
    boyut: [1280, 853], kaynak: 'Temsili atölye görseli'
  },
  'eskisehir-mobilya-montaji': {
    alt: 'Usta, beyaz dolabın üst tablasını gövdeyle birleştiriyor',
    boyut: [1280, 854], enler: [640, 960, 1280, 1680, 2160], kaynak: '2786745121'
  },
  'mutfak-dolabi': {
    alt: 'Mutfak dolabının çekmece rayını kontrol eden usta',
    boyut: [1280, 853], kaynak: '2612167879'
  },
  'gardirop': {
    alt: 'Ahşap gardırobun iç raflarının montajı',
    boyut: [1280, 853], enler: [480, 800, 1280, 1680], kaynak: '2655999773'
  },
  'tv-unitesi': {
    alt: 'Ahşap TV ünitesinin metal ayağı gövdeye sabitleniyor',
    boyut: [1280, 921], kaynak: '2769531487'
  },
  'dolap-kapagi': {
    alt: 'Dolap kapağının menteşesini ayarlayan montaj ustası',
    boyut: [1280, 853], kaynak: '2303997973'
  },
  'yatak-odasi': {
    alt: 'Ahşap mobilyanın bağlantı vidası sıkılıyor',
    boyut: [1280, 853], enler: [480, 800, 1280, 1680], kaynak: '2635720177'
  },
  'sokme-takma': {
    alt: 'Yeniden kurulum için mobilyanın parçalarını hazırlayan usta',
    boyut: [1280, 853], kaynak: '2237455379'
  }
};

export const hizmetler = [
  {
    yol: 'mutfak-dolabi-montaji', ad:'Mutfak dolabı montajı', kisa:'Mutfak dolabı',
    resim:'mutfak-dolabi',
    ozet:'Alt ve üst dolaplar, boy dolapları, çekmeceler ve kapak ayarları.',
    aciklama:'Eskişehir’de hazır mutfak dolaplarınızı kuruyor, modülleri hizalıyor ve çekmece raylarını ayarlıyoruz. Montaj fiyatı için mutfak planınızı paylaşın.',
    giris:'Hazır mutfağınızın alt ve üst dolaplarını plana göre yerleştiriyor, kapakları hizalıyor ve çekmeceleri tek tek kontrol ediyoruz.',
    baslik:'Modüllerin yerleşiminden kapak ayarına',
    metin:'Yan yana duran iki mutfak dolabının kapakları birbirine değebilir. Bu yüzden önce zemini ve duvarı kontrol ediyor, gövdeleri aynı seviyeye getiriyoruz. Boy dolabının ve ankastre cihazlar için bırakılacak boşlukların yerini mutfak planınıza göre belirliyoruz.',
    kapsam:['Alt, üst ve boy dolaplarının gövde kurulumu','Dolapların hizalanması ve uygun yüzeye sabitlenmesi','Raf, kulp, menteşe ve çekmece raylarının montajı'],
    teklif:'Mutfak planını veya ürün bağlantılarını, dolap sayısını ve kurulum yapılacak duvarın fotoğrafını paylaşın. Eski bir mutfağın sökülmesi gerekiyorsa belirtin.',
    sorular:[
      ['Sadece bir üst dolap için gelebilir misiniz?', 'Evet. Tek modül için de randevu alabilirsiniz. Dolap ölçüsünü ve asılacağı duvarın fotoğrafını paylaşmanız yeterli.'],
      ['Tezgâh kesimi ve tesisat da fiyata dahil mi?', 'Teklifimiz dolap montajı içindir. Tezgâh, su, elektrik ve gaz bağlantısı gibi ayrı işler varsa kapsamı randevudan önce netleştirelim.']
    ]
  },
  {
    yol:'gardirop-montaji', ad:'Gardırop montajı', kisa:'Gardırop',
    resim:'gardirop',
    ozet:'Sürgülü ve menteşeli gardıroplar, raflar, askılar ve iç çekmeceler.',
    aciklama:'Eskişehir’de sürgülü ve menteşeli gardırop montajı, kapak ayarı ve taşınma sonrası tekrar kurulum. Modelinizi iletin, montaj fiyatını öğrenin.',
    giris:'Sürgülü veya menteşeli gardırobunuzu odanızda kuruyor, iç düzenini yerleştiriyor ve kapakları rahat açılıp kapanacak şekilde ayarlıyoruz.',
    baslik:'Gardırobunuz odanıza sığıyor mu?',
    metin:'Özellikle tavana yakın dolaplarda kurulum için gereken boşluk, dolabın yüksekliğinden fazla olabilir. Tavan yüksekliğini, süpürgelikleri ve kapakların açılacağı mesafeyi kurulumdan önce inceliyoruz. Dar odalarda montaj sırasını buna göre planlıyoruz.',
    kapsam:['Gövde, arkalık, raflar ve askı borularının kurulumu','Sürgülü kapak raylarının veya menteşelerin ayarı','Zemin dengesi ve üreticinin belirttiği sabitleme noktalarının kontrolü'],
    teklif:'Kapak sayısını, gardırobun ölçülerini ve tavan yüksekliğini yazın. IKEA PAX gibi modüler bir sistem için planın ekran görüntüsünü de gönderebilirsiniz.',
    sorular:[
      ['Sürgülü gardırop montajı daha uzun sürer mi?', 'Ray sistemi, kapak boyutları ve iç çekmece sayısı süreyi etkiler. Modeli ve iç düzeni gördükten sonra tahmini süreyi paylaşabiliriz.'],
      ['Taşınırken gardırobumu söküp tekrar kuruyor musunuz?', 'Evet. Eski ve yeni adresin ilçesini, dolabın iç ve dış fotoğraflarını gönderin. Söküm ve tekrar kurulum için uygun saatleri birlikte planlayalım.']
    ]
  },
  {
    yol:'tv-unitesi-montaji', ad:'TV ünitesi montajı', kisa:'TV ünitesi',
    resim:'tv-unitesi',
    ozet:'Ayaklı ve asma üniteler, duvar panelleri, raflar ve alt modüller.',
    aciklama:'Eskişehir’de ayaklı ve duvara asılan TV ünitesi montajı. Alt modül, panel ve raf kurulumunu planlamak için ürün fotoğrafınızı gönderin.',
    giris:'TV ünitenizi kuruyor, duvar raflarını ve panelleri prizlere ve kablo geçişlerine erişebileceğiniz şekilde yerleştiriyoruz.',
    baslik:'Prizler ve kablolar için yer ayırıyoruz',
    metin:'TV ünitesinin yeri birkaç santimetre değiştiğinde bile prizler panelin arkasında kalabilir. Montaja başlamadan önce alt modülün ve rafların konumunu sizinle belirliyor, çekmecelerin önünde yeterli boşluk olduğundan emin oluyoruz.',
    kapsam:['Ayaklı sehpa veya alt modülün birleştirilmesi','Duvar yapısı uygunsa asma dolap, panel ve rafların sabitlenmesi','Kapakların, çekmecelerin ve kablo geçişlerinin kontrolü'],
    teklif:'Ünitenin modelini, genişliğini ve duvarın tamamını gösteren bir fotoğrafı paylaşın. Duvara asılacak parçaları ve biliyorsanız duvar türünü belirtin.',
    sorular:[
      ['Televizyonun duvara asılması da dahil mi?', 'Mobilya montajı TV ünitesinin parçalarını kapsar. Televizyon için ayrı bir askı aparatı kullanacaksanız bunu teklif alırken belirtin.'],
      ['Üst raf olmadan yalnızca alt modül kurulabilir mi?', 'Evet. Ürünün kurulum planı buna uygunsa yalnızca ihtiyacınız olan modül için fiyat verebiliriz.']
    ]
  },
  {
    yol:'yatak-odasi-montaji', ad:'Yatak odası montajı', kisa:'Yatak odası',
    resim:'yatak-odasi',
    ozet:'Karyola, baza, başlık, komodin ve şifonyer kurulumu.',
    aciklama:'Eskişehir’de yatak odası takımı, karyola, baza, başlık, komodin ve şifonyer montajı. Tek parça veya takım için randevu ve fiyat alın.',
    giris:'Tek bir karyoladan tüm yatak odası takımına kadar mobilyalarınızı, odanın kullanım alanını dikkate alarak yerinde kuruyoruz.',
    baslik:'Önce odanın yerleşimini planlıyoruz',
    metin:'Karyola kurulduktan sonra gardırobun uzun yan panelleri için yerde yeterli alan kalmayabilir. Takım montajında büyük parçaların yerini ve kurulum sırasını baştan belirliyoruz. Son olarak komodin ve şifonyer çekmecelerinin rahatça açıldığını kontrol ediyoruz.',
    kapsam:['Karyola gövdesi, yatak destekleri, baza ve başlığın montajı','Komodin, şifonyer ve varsa gardırop kurulumu','Bağlantıların, ayakların ve hareketli parçaların kontrolü'],
    teklif:'Kurulacak parçaları tek tek yazın. Yatak ölçüsü, baza tipi ve takımda gardırop varsa kapak sayısı fiyatı netleştirmemize yardımcı olur.',
    sorular:[
      ['Yalnızca yatak başlığı veya karyola kurulumu yapıyor musunuz?', 'Evet. Parçanın modelini ve bağlanacağı mobilyanın fotoğrafını paylaşın. Mevcut bağlantı noktalarını birlikte değerlendirelim.'],
      ['Montajdan önce odayı boşaltmam gerekir mi?', 'Odanın tamamını boşaltmanız gerekmeyebilir. Panellerin açılabileceği bir zemin ve mobilyanın kurulacağı alana rahat erişim yeterli olur.']
    ]
  },
  {
    yol:'banyo-dolabi-montaji', ad:'Banyo dolabı montajı', kisa:'Banyo dolabı',
    resim:'dolap-kapagi',
    ozet:'Lavabo altı modüller, aynalı üst dolaplar ve banyo boy dolapları.',
    aciklama:'Eskişehir’de banyo dolabı montajı için lavabo altı dolap, aynalı üst modül ve boy dolabı kurulumunun kapsamını inceleyin, WhatsApp’tan fiyat alın.',
    giris:'Lavabo altı dolabınızı, aynalı modülü ve boy dolabını banyonuzdaki tesisat çıkışlarına ve kullanım alanına göre yerleştiriyoruz.',
    baslik:'Dar alanda kapak ve çekmece payı',
    metin:'Lavabo altındaki gider, çekmecenin kapanmasına engel olabilir. Üst dolap açıldığında armatüre veya yan duvara çarpabilir. Kurulum öncesinde dolap derinliğini, mevcut tesisatın yerini ve kapakların açılma yönünü kontrol ediyoruz.',
    kapsam:['Lavabo altı ve boy dolabının gövde montajı','Uygun yüzeylerde aynalı üst modülün yerleştirilmesi','Dolap kapakları, raflar ve çekmecelerin ayarlanması'],
    teklif:'Dolabın enini, boyunu, derinliğini ve lavabonun bulunduğu alanın fotoğrafını gönderin. Asma ya da ayaklı bir model olduğunu belirtin.',
    sorular:[
      ['Su ve gider bağlantıları montaj ücretine dahil mi?', 'Fiyat mobilya kurulumuna göre belirlenir. Sıhhi tesisat bağlantısı gerekiyorsa bu işi randevudan önce ayrıca planlamanız için sizi bilgilendiririz.'],
      ['Mevcut lavabonun altına dolap takılabilir mi?', 'Dolabın açıklığı, lavabo ölçüleri ve gider konumu birbiriyle uyumlu olmalı. Ölçüleri ve fotoğrafları paylaşırsanız kurulumdan önce değerlendirebiliriz.']
    ]
  },
  {
    yol:'mobilya-sokme-takma', ad:'Mobilya sökme ve takma', kisa:'Sökme ve takma',
    resim:'sokme-takma',
    ozet:'Taşınırken mobilyalarınızın sökümü ve yeni adresinizde tekrar kurulumu.',
    aciklama:'Eskişehir’de taşınma öncesi dolap, yatak ve modüler mobilya sökümü ile yeni adreste tekrar kurulum. İki adresi ve ürünleri paylaşarak fiyat alın.',
    giris:'Taşınma öncesinde mobilyalarınızı söküyor, bağlantı parçalarını grupluyor ve yeni adresinizde tekrar kuruyoruz.',
    baslik:'Parçalar karışmadan yeniden kurulum',
    metin:'Birbirine benzeyen rafların ve dolap kapaklarının yerini sökümden önce işaretliyoruz. Menteşeleri, kulpları ve vidaları ait oldukları modülle birlikte ayırıyoruz. Yeni evinizde dolabı kurarken zemine göre kapak ve ray ayarlarını tekrar yapıyoruz.',
    kapsam:['Sökülecek parçaların kontrolü ve düzenli şekilde ayrılması','Vida, ray ve menteşelerin mobilya bazında gruplanması','Yeni konumda montaj, hizalama ve çalışma kontrolü'],
    teklif:'Söküm ve kurulum yapılacak mahalleleri, taşınma tarihini ve mobilyaların fotoğraflarını paylaşın. Yalnızca söküm ya da kurulum istiyorsanız belirtin.',
    sorular:[
      ['Taşıma da sökme ve takma fiyatına dahil mi?', 'Söküm, nakliye ve tekrar kurulum ayrı ayrı planlanır. Nakliye de istiyorsanız ilk mesajınızda belirtin, fiyatı birlikte netleştirelim.'],
      ['Önceden sökülmüş mobilyamı kurabilir misiniz?', 'Evet. Varsa kurulu hâlinin fotoğrafını ve ürün modelini gönderin. Mobilyanın parçalarını ve bağlantı elemanlarını montaj öncesinde kontrol ederiz.']
    ]
  }
];

export const hazir = {
  yol:'hazir-mobilya-montaji', ad:'Hazır mobilya montajı', kisa:'Hazır mobilya',
  resim:'eskisehir-mobilya-montaji',
  ozet:'IKEA, Koçtaş, Bauhaus ve diğer markalardan aldığınız kutulu mobilyalar.',
  aciklama:'Eskişehir’de IKEA, Koçtaş, Bauhaus ve internetten aldığınız demonte mobilyalar için yerinde kurulum. Ürün bağlantısını gönderin, fiyat alın.',
  giris:'IKEA, Koçtaş, Bauhaus veya bir internet mağazasından aldığınız demonte mobilyaları Eskişehir’de adresinize gelerek kuruyoruz.',
  baslik:'Kutudan çıkan parçaları birlikte kontrol ediyoruz',
  metin:'Aynı görünüme sahip kitaplıkların bile raf bağlantıları farklı olabilir. Paketleri ürün kodlarına göre ayırıyor, parçaları markanın montaj şemasıyla karşılaştırıyoruz. Eksik ya da hasarlı bir parça varsa hangi pakete ait olduğunu belirleyip size gösteriyoruz.',
  kapsam:['Kitaplık, çalışma masası, şifonyer, ayakkabılık ve portmanto kurulumu','Modüler sistemlerin ürün planına göre birleştirilmesi','Ürünün gerektirdiği sabitlemelerin ve hareketli parçaların kontrolü'],
  teklif:'IKEA için ürün numarasını veya planlayıcı görselini, Koçtaş ve Bauhaus için ürün kodunu ya da mağaza bağlantısını paylaşabilirsiniz. Siparişinizdeki kişisel bilgileri göndermeniz gerekmez.',
  sorular:[
    ['Mağazaların yetkili servisi misiniz?', 'Eskişehir Mobilya bağımsız bir montaj ekibidir. Marka adlarını hangi mağazaların ürünlerini kurduğumuzu açıklamak için kullanıyoruz.'],
    ['Ürün henüz elime ulaşmadı. Fiyat alabilir miyim?', 'Evet. Ürün bağlantısını, kaç adet aldığınızı ve teslimatın beklendiği günü iletin. Montaj gününü paketlerin teslimine göre planlayabiliriz.']
  ]
};

export const tumHizmetler = [...hizmetler, hazir];
export const sorular = [
  ['Mobilya montaj fiyatı nasıl belirleniyor?', 'Mobilyanın modeli, parça sayısı, montaj süresi ve duvara sabitleme ihtiyacı fiyatı etkiler. Ürün bağlantısını veya fotoğrafını ve mahallenizi WhatsApp’tan gönderin. Ücretsiz ön fiyat veriyor, randevudan önce kapsamı ve toplam ücreti netleştiriyoruz.'],
  ['Eskişehir’in hangi ilçelerine geliyorsunuz?', 'Tepebaşı ve Odunpazarı başta olmak üzere Eskişehir’in tüm ilçelerine hizmet veriyoruz. Merkez dışındaki adresler için ilçenizi ve mahallenizi yazın, ulaşım ve randevu planını birlikte belirleyelim.'],
  ['IKEA, Koçtaş ve Bauhaus ürünlerini kuruyor musunuz?', 'Evet. Bu mağazalardan ve diğer markalardan aldığınız demonte mobilyaları ürünün montaj şemasına göre kuruyoruz. Eskişehir Mobilya bağımsız montaj hizmeti verir.'],
  ['Aynı gün montaj için randevu alabilir miyim?', 'O günkü programımıza ve adresinize göre uygun saati kontrol edebiliriz. Ürün teslim edildiyse doğrudan arayarak en yakın randevuyu sorabilirsiniz.'],
  ['Montajdan önce ne hazırlamalıyım?', 'Paketlerin tamamının geldiğini kontrol edin ve mobilyanın kurulacağı alanda yer açın. Kutuları önceden açmanız gerekmez. Varsa kurulum şemasını ve ürünle gelen parçaları bir arada tutun.'],
  ['Taşınırken mobilyalarımı söküp yeniden kuruyor musunuz?', 'Evet. Sökülecek mobilyaların fotoğraflarını, iki adresin mahallelerini ve taşınma gününü paylaşın. Söküm ve yeniden kurulum için ayrı saatler planlayabiliriz.']
];
