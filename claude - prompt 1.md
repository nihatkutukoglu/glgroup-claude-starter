# GL GROUP — Premium UI/UX ve Motion Design Revizyonu
## Claude Code / Antigravity için uygulama odaklı geliştirme promptu (V2)

**Proje:** TekNova Yazılım — GL Group İç ve Dış Ticaret Ltd. Şti.  
**Mevcut demo:** https://glgroup-website-qdseqdk6w-nihats-projects-181e6f5a.vercel.app/tr  
**Eski kurumsal site ve içerik kaynağı:** https://www.glgroup.com.tr/  
**Diller:** Türkçe, İngilizce, Almanca  
**Revizyon kapsamı:** Mevcut çalışan projenin bütün müşteri-facing frontend'inin, tasarım sisteminin, görsel varlıklarının ve animasyonlarının premium seviyede yeniden tasarlanması; işlevlerin korunması ve doğrulanması.

---

## 1. Görevin ve başarı ölçütün

Kıdemli bir art director, uluslararası B2B web tasarımcısı, motion designer, frontend architect ve QA mühendisi gibi çalış. Bu proje için daha önce bir site oluşturuldu ancak müşteri sunumunda kullanılacak görsel kalite henüz yakalanmadı. Mevcut tasarımı yalnızca renkleri veya fontları değiştirerek iyileştirme. Sayfa kompozisyonlarını, görsel hiyerarşiyi, tipografiyi, fotoğraf kullanımını, etkileşimleri ve genel marka hissini yeniden ele al.

Hedef: Avrupa merkezli bir endüstriyel tedarik firmasının profesyonel tasarım ajansına yaptırdığı, özgün, ciddi, modern, yüksek kaliteli ve uluslararası bir site. Bir SaaS landing page'i, yapay zekâ şablonu, e-ticaret teması veya hayalî üretim tesisi tanıtımı değil.

- Mevcut repoda çalış; ayrı bir sıfırdan proje açıp veri ve işlevleri kaybetme.
- Sonuç sadece rapor, öneri, Figma benzeri mockup veya tek bir ana sayfa olmasın. Gerçek çalışan kodu değiştir, tüm sayfalara uygula, test et ve uygun yetki varsa yeni ön izleme deployment'ı oluştur.
- GL Group'un ithalat/ihracat ve endüstriyel ürün tedariki kimliğini doğru anlat. Doğrulanmamış üretim kapasitesi, iş ortağı, sertifika, ülke sayısı, müşteri sayısı, teslimat vaadi veya OEM yetkisi yazma.
- GL Group ve GLX Engine Parts'ın orijinal logolarını koru. Marka renklerini yeniden yorumlayabilirsin ancak logoları yeniden çizme, deforme etme veya başka bir marka yaratma.
- Önceki projenin kapsamı, gerçek ürün verileri, üç dil, teklif talebi, SEO ve migrasyon gereklilikleri geçerliliğini korur. Bu V2 promptu görsel revizyon önceliklerini ve uygulama kriterlerini belirler.
- Yeni tasarım için varsayılan tercih: **European Industrial + Swiss Engineering + ölçülü Cinematic Motion**.

## 2. Başlamadan önce mevcut projeyi denetle

İlk işlem kaynak kodu incelemek ve mevcut davranışları kaydetmek olsun. `git status`, aktif branch, package.json, lockfile, routing, bileşenler, global CSS, i18n yapısı, ürün verileri, medya dosyaları, teklif formu/API, arama, filtreleme, SEO metadata, redirect'ler ve deployment ayarlarını denetle. Kullanıcının yerel değişikliklerini ezme; mümkünse `redesign/premium-industrial-v2` branch'inde ilerle. Gizli anahtarları ve `.env` içeriğini raporlara koyma.

Gerçek tarayıcıda siteyi aç. Vercel erişim koruması varsa yetkili oturum veya yerel dev server kullan; engeli aşmaya çalışma. Önceki görsel durumun ekran görüntülerini 1440×900, 1920×1080, 768×1024 ve 390×844 boyutlarında al. Ana sayfa üst ekranı, tam sayfa, mega menü, sektör sayfası, katalog, ürün detayı, GLX, teklif formu ve iletişim dahil olsun. Üç dili kontrol et. Ekran görüntüleri yoksa renk/boşluk/hizalama hakkında görsel tespit uydurma.

Önceki incelemede erişilen ana sayfa metin ve bağlantı yapısında aşağıdakiler görülmüştür; kod ve gerçek ekran üzerinden yeniden doğrula:

- Hero'da `Endüstriyel tedarikte küresel çözümler.` başlığı ve marin piston ürününe bağlantı bulunuyor. Tek bir ürünün bütün şirketi temsil etmesi yerine dört sektörü kapsayan güçlü kurumsal bir açılış tasarlanmalı.
- Dört sektör (contalık malzemeler, raylı sistemler, marin yedek parçaları, otomotiv/ağır vasıta) mevcut.
- Ana sayfadaki dört öne çıkan ürün içinde iki farklı piston kaydı yer alıyor. Gerçek farklı ürün gruplarıyla daha iyi çeşitlilik sağla; katalogdaki piston kayıtlarını silme.
- Kurumsal bölüm ve GLX Engine Parts tanıtımı mevcut ancak şirket geçmişi ve marka hikâyesi daha güçlü anlatılabilir.
- Ürün araması, ürün detay bağlantıları, teklif listesine ekleme butonları ve üç dil bağlantıları mevcut. Bunların gerçekten çalıştığını test et; görünür olmaları tek başına çalıştıkları anlamına gelmez.
- Kurumsal, sektör, ürün, GLX, iletişim, teklif, arama, kalite, katalog ve gizlilik bağlantıları var. URL'leri ve içerikleri koru.

`docs/REDESIGN-AUDIT.md` dosyasına gerçek tasarım problemlerini, ekran görüntüsü referanslarını ve korunacak davranışları yaz. Var olan ürün sayısı, route sayısı ve dil anahtarları için başlangıç envanteri çıkar. Bu aşamada takılı kalma; eksikleri not edip geliştirmeye devam et.

## 3. Referans araştırması ve özgün tasarım dili

Aşağıdaki siteleri erişilebildiği ölçüde gerçek tarayıcıda incele. Bunlar doğrudan kopyalanacak şablonlar değil; farklı tasarım ve işlev kararları için referanslardır:

| Referans | İnceleme hedefi |
|---|---|
| https://www.zf.com/ | Endüstriyel marka hiyerarşisi, fotoğraf yönetimi, navigasyon |
| https://www.bosch.com/ | Kurumsal tipografi, marka renklerinin kontrollü kullanımı |
| https://www.rolls-royce.com/ | Sinematik mühendislik fotoğrafları, güçlü hero kompozisyonu |
| https://www.schaeffler.com/ | Sektörlerin birbirinden ayrılması, endüstriyel bilgi mimarisi |
| https://www.hutchinson.com/ | Kurumsal sayfa kompozisyonu ve editoryal düzen |
| https://www.fst.com/ | Teknik ürün katalogları ve ürün detay deneyimi |
| https://www.trelleborg.com/en/seals | Sızdırmazlık ürünlerinin teknik sunumu |
| https://mit-germany.de/en/ | GL Group'a yakın B2B tedarik modeli ve teklif akışı |

Güncel görünüm, mobil düzen, ürün navigasyonu, hareket dili, tipografi ve görsel kullanımı açısından somut örnekleri not al. Erişilemeyen siteleri incelenmiş gibi gösterme. Hiçbir referansın logosunu, metnini, CSS'ini, telifli görsellerini veya sayfa düzenini birebir kopyalama. GL Group'un kendi tasarım kimliğini kur. `docs/ART-DIRECTION.md` içinde en az 5 uygulanabilir tasarım kararı ve bunların projedeki karşılıklarını belirt.

## 4. Tasarım sistemi — Industrial Editorial

### 4.1 Renk sistemi

Mevcut logodaki gerçek mavi tonu yüksek çözünürlüklü dosyadan örnekle; aşağıdaki değerler başlangıç paletidir. Renkleri CSS değişkenleri veya mevcut token altyapısında merkezileştir.

| Token | Öneri | Kullanım |
|---|---|---|
| ink | #071C2C | Hero, koyu marka vitrini, footer |
| brand | #008FCB | Logo uyumlu vurgu, çizgiler ve bağlantılar |
| action | #006B9C | Beyaz metinli butonlar; kontrastı doğrula |
| graphite | #252C33 | Gövde metni ve teknik içerik |
| muted | #546574 | İkincil metin |
| line | #DCE3E8 | İnce ayırıcılar |
| surface | #F4F5F7 | Açık gri bölüm arka planı |
| paper | #FFFFFF | Ana yüzey |

Açık zemin ağırlıklı bir site oluştur. Koyu lacivert yalnızca sinematik hero, GLX vitrini ve footer gibi stratejik bölümlerde kullanılsın. Mavi vurgu bütün yüzeyi kaplamasın. Metin ve eylemlerde WCAG AA kontrastını ölç. Gerekirse marka mavisini metin ve buton için koyulaştır ama orijinal logoyu değiştirme.

### 4.2 Tipografi ve grid

- Başlıklarda Barlow Semi Condensed (veya aynı kurumsal karakterde, lisanslı, Latin Extended destekli bir alternatif), gövdede Inter. Fontları self-host et veya mevcut uygun font altyapısını kullan. Türkçe ve Almanca karakterleri test et. İki aileden fazla kullanma.
- H1 masaüstü: `clamp(42px, 5.2vw, 78px)`; yaklaşık 1.02–1.12 satır yüksekliği. Mobilde 34–44 px. H2 masaüstü 42–56 px, mobil 29–36 px. Gövde 16–18 px, 1.55–1.7 line-height; form alanları mobilde en az 16 px.
- Büyük başlıklar yalnızca etkili olduğu bölümlerde. Sloganların üç-dört satır gereksiz alan kaplamasını önle. Alman dilindeki uzun kelimeleri ve farklı metin uzunluklarını kırpmadan yerleştir.
- Masaüstü 12 kolon, maksimum 1440 px içerik genişliği, 48–72 px yan boşluk (1440 ekran için); tablet 24–32 px, mobil 18–24 px. Hero ve seçili fotoğraflar tam genişlikte olabilir.
- Bölüm aralıkları masaüstü 88–128 px, mobil 48–72 px; ancak içerik ritmine göre ayarla. Boşlukları tasarım sanıp anlamsız uzun beyaz alanlar oluşturma.
- Genel radius 0–4 px; diyalog ve erişilebilir kontrol için gerektiğinde sınırlı radius. İnce sınırlar ve keskin hizalamalar. Ağır gölge yok. Düzenli spacing ölçeği (4/8/12/16/24/32/48/64/96).

### 4.3 AI görünümlü tasarım yasakları

Aşağıdaki kalıpları kullanma: her bölümde aynı yuvarlak kart grid'i; rozet/pill yığınları; gereksiz Lucide ikon kutuları; neon mavi glow; rastgele mor-mavi gradient; glassmorphism; blob şekilleri; floating dekoratif küreler; anlamsız bento kutuları; sahte dashboard mockup'ları; AI üretimi teknik parça fotoğrafları; aşırı kelime bazlı yazı animasyonu; sahte yorum, partner logosu veya sayılar.

Fotoğraf üstü koyu overlay yalnızca okunabilirlik için kullanılabilir. Çeşitli editoryal kompozisyonlar oluştur: tam genişlik fotoğraf, asimetrik 7/5 grid, büyük tipografi, ince ayırıcı, katalog listesi, yatay sektör seçici. Aynı içeriği üç farklı tasarım deseniyle tekrar etme. Küçük etiketleri yalnızca gerçek bilgi sağlıyorsa kullan. Türkçe arayüzde rastgele İngilizce `OUR INDUSTRIES`, `DISCOVER MORE` gibi etiketler bırakma.

## 5. Fotoğraf ve görsel varlık yönetimi

Premium tasarımın en önemli parçası görsel kalitesidir. Mevcut projedeki tüm fotoğrafları ve eski sitenin izinli orijinal materyallerini envantere al. GL Group ve GLX gerçek ürün görsellerini birinci öncelik olarak kullan. Düşük çözünürlüklü ürün fotoğrafını hero boyutuna büyütme. Ürünlerin şekillerini değiştirecek üretken AI, yapay kesit ve benzer yanlış ürün görseli kullanma.

Hero için dört farklı gerçekçi, yüksek çözünürlüklü endüstriyel ortam görseli seç: kaplamalı metal rulo/conta malzemesi; lokomotif veya demiryolu bakım ortamı; gemi motoru veya ticari denizcilik; ağır vasıta/motor bileşenleri. Firmanın kendi tesisi veya filosu olduğu izlenimini yaratma. Temsili fotoğraflar izinli/lisanslı olsun. Gerekirse müşteriden gerçek fotoğraf istenecek şekilde blocker kaydı oluştur; erişilemeyen görüntüyü uydurma. Görselleri rastgele üçüncü taraf URL'lerine hotlink etme; yerel optimize varlıklar veya yetkili CDN kullan.

- Hero için responsive 16:9/21:9 kaynak, mobilde ayrıca uygun portre/kare kırpım ve focal point. Hero'da yazının okunacağı negatif alanı koru. Aynı görseli her bölümde kullanma.
- Sektör fotoğrafları benzer renk sıcaklığı, kontrast ve kalite düzeyinde olsun. Ürün görselleri nötr beyaz/açık gri zeminde `object-fit: contain` ile kırpılmadan görünsün. Ürün görünümünü bozacak yapay gölge ekleme.
- Orijinal logonun şeffaf/uygun zeminli sürümlerini kullan. Orijinal yoksa değiştirilmiş logo yerine mevcut en iyi gerçek dosyayı kullan ve eksikliği raporla.
- Next Image veya mevcut optimize görüntü altyapısıyla AVIF/WebP, doğru `sizes`, intrinsic width/height ve lazy loading. İlk hero görselini önceliklendir, diğer slaytları ve ekran altı medyayı geç yükle.
- `docs/MEDIA-SOURCES.md`: dosya, kaynak, lisans/izin, kullanım yeri, alternatif metin, ürün eşleşmesi ve eksik medya bilgileri. Temsili görseli gerçek ürün fotoğrafı gibi sunma.

## 6. Header, mega menü ve navigasyon

İki seviyeli ama kompakt bir üst alan tasarla. Üst ince iletişim şeridi (yaklaşık 30–36 px) ve ana navigasyon (72–88 px). Toplam yüksekliği gereksiz artırma. Beyaz zemin, orijinal GL Group logosu, dengeli menü aralıkları, ince alt çizgi. Logo rahat okunacak boyutta; mobilde taşmayacak.

Ana menü: Kurumsal, Sektörler, Ürünler, GLX Engine Parts, İletişim. Arama, TR/EN/DE dil seçimi ve belirgin Teklif Al eylemi sağda. Mevcut teklif listesine erişim ve ürün sayısı varsa görünür kalsın. Gerekli alanlara bağlı olarak menüyü tablet boyutunda uygun breakpoint'te daralt.

Sektör ve ürün mega menülerini tasarla: dört sektörün düzenli metin sütunları, en fazla bir uygun görsel, tüm ürünler/ilgili sektör bağlantıları. Kart yığını oluşturma. Hover ve tıklama, klavye odağı, Escape ile kapatma, dış tıklama, tab sırası ve dokunmatik kullanımı çalışsın. Mobilde açılır menü paneli/accordion; ekran dışına taşma, body scroll ve focus yönetimi doğru olsun. Sticky header scroll sonrası kompaktlaşabilir; içeriği örtmesin ve layout shift üretmesin.

Dil seçimi eşdeğer sayfaya geçmeli; her seçimde ana sayfaya dönmemeli. Logo ana sayfaya döndürmeli. Aktif menü ince marka mavisi çizgiyle gösterilsin.

## 7. Ana sayfa — yeni kompozisyon

### 7.1 Hero / sinematik sektör vitrini

Hero'yu baştan tasarla. Ana sayfanın en güçlü alanı olacak. Tam genişlikte fotoğraf, okunabilir sol metin, kontrollü koyu overlay, geniş tipografi. Masaüstünde header sonrası yaklaşık 620–780 px veya kullanılabilir viewport'un %80–90'ına uyumlu yükseklik. Mobilde sabit 100vh kullanma; metin ve CTA'lar ilk ekran civarında kalacak şekilde `svh` ve içerik tabanlı min-height ile düzenle. 1440×900 ekranda CTA görünür olmalı.

Önerilen ilk başlık (metni kurumsal doğrulukla düzenleyebilirsin):

> Endüstrinin ihtiyaçları.  
> Dünyanın çözümleri.

Alt açıklama: Contalık malzemeler, raylı sistemler, marin ve ağır vasıta sektörlerine yönelik uluslararası parça ve malzeme tedariği.

Birincil CTA: **Ürünleri keşfedin**. İkincil CTA: **Teklif talep edin**. Sonraki slaytlarda CTA sektör sayfasına gidebilir.

Dört sektörlü hero sistemi kur. İlk slayt şirketi genel olarak anlatırken contalık malzeme veya dört alanı bağlayan endüstriyel tedarik görseli kullanabilir; diğer slaytlar raylı sistemler, marin, otomotiv/ağır vasıta. Contalık malzemeler bağlantısını ilk slaytta ayrıca sun. Her slayt gerçek, kısa, farklı ve ilgili sektöre özgü içerik taşısın. Sıralama ve ilk fotoğraf seçimini görsel QA ile doğrula.

Alt kısımda 01–04 numaraları ve sektör adlarından oluşan ince yatay navigasyon. Aktif sektörün ilerleme çizgisi mavi. Previous/next kontrolü ve pause/play. Mobilde dört etiketi sıkıştırma; sade numara, seçili başlık ve erişilebilir kontrol kullan. Hero video varsayılan olmasın; lisanslı gerçek bir video varsa performans testinden geçtikten sonra opsiyonel değerlendir.

### 7.2 Kurumsal güven şeridi

Hero sonrası ince açık gri şerit. En fazla üç-dört doğrulanmış kurumsal bilgi: dış ticaret ve tedarik, İzmir merkez, dört sektör, doğrulanmış faaliyet başlangıcı veya GLX markası. Tarihleri önce kaynak/marka kayıtlarından doğrula. Sahte sayılar ve dekoratif ikonlar kullanma. Metinleri kısa ve dengeli tut.

### 7.3 Sektörler

Bölüm başlığı: `Faaliyet alanlarımız`. Alt metin yalnızca bir cümle. Sağda tüm sektörler bağlantısı. Dört fotoğraflı büyük editoryal sektör vitrini: 2×2 masaüstü veya dengeli asimetrik grid; mobilde tek kolon. Her sektörün numarası, başlığı, kısa açıklaması ve bağlantı oku olsun. Fotoğraflar yaklaşık 16:9, metin altında veya okunaklı overlay ile. Tam kart bağlantısı semantik olarak tek anchor olsun, içine başka anchor/button yerleştirme.

### 7.4 GL Group hakkında

İki kolonlu, asimetrik 5/7 veya 7/5 yerleşim; bir tarafta güçlü endüstriyel tedarik/lojistik görseli, diğer tarafta kurumsal metin. Başlık örneği: `İzmir'den uluslararası tedarik.` Gerçek tarihçe, ürün çeşitliliği ve firmanın ticari yaklaşımı. Hakkımızda bağlantısı. Doğrulanmış 2010/2016/2019 tarihleri varsa doğru anlamlarıyla kullan (faaliyet, şirketleşme, marka); birbirine karıştırma.

### 7.5 Ürün kataloğu keşfi

Ürün aramasını büyük, sade ve erişilebilir bir satırda göster. `Ürün adı, marka, model veya parça numarası` gibi bir placeholder yalnızca arama bu alanları gerçekten destekliyorsa kullan. Kategori linkleri ve dört farklı ürün grubundan seçilmiş gerçek ürünleri göster; örneğin NBR kaplı çelik, silindir gömleği, supap, piston (gerçek katalog kayıtlarına göre). Tekrar eden ürün fotoğraflarından kaçın. Ürün kartlarında isim, kategori, mevcutsa marka/model, detay ve teklif listesine ekleme eylemi. E-ticaret fiyatı, stok etiketi, alışveriş sepeti dili yok.

### 7.6 GLX Engine Parts — özel marka vitrini

Tam genişlik koyu lacivert bölüm. Orijinal GLX logosu, gerçek motor bileşenlerinin profesyonel fotoğrafı, kısa marka hikâyesi ve ürün keşfi bağlantısı. 55/45 split; fotoğraf metni bastırmasın. Ürün marka vitrini olduğu anlaşılmalı. Hazır kart içine hapsedilmiş küçük logo kullanma. İnce teknik çizgiler sadece ölçüsünde, doğrulanmamış teknik şema veya ürün özelliği gösterme.

### 7.7 Uluslararası tedarik ve kalite

Editoryal iki kolon veya büyük yatay görsel kullan. Gerçek kaynaklarda doğrulanan tedarik bölgeleri ve kalite politikası anlatılsın. Harita eklenirse sadece doğrulanmış coğrafi kapsam ve lisanslı sade dünya haritası; uydurma rota, ülke pini, sevkiyat animasyonu veya küresel ofis gösterme. Sertifika ve partner belgeleri yalnızca geçerli ve onaylıysa kullan. İçerik yetersizse bölümü şişirme; kısa kurumsal yaklaşım ve ilgili sayfaya bağlantı yeterli.

### 7.8 Son CTA ve footer

Geniş, yalın bir CTA alanı: `İhtiyacınız olan parçayı birlikte belirleyelim.` Teklif al ve iletişim seçenekleri. Footer koyu lacivert: gerçek logo, şirket tam adı, doğrulanmış iletişim/adres, sektörler, kurumsal, GLX, kataloglar, yasal bağlantılar, üç dil. Masaüstünde 4 düzenli kolon, mobilde uygun yığın/accordion. Sahte sosyal medya linkleri yok. Footer'ı gereksiz devasa yapma.

## 8. Bütün iç sayfaları yeniden tasarla

Ana sayfa premium olurken iç sayfalar eski şablon olarak kalmasın. Her sayfa ortak tasarım sistemini kullanmalı fakat içeriğe göre farklı düzenlenmeli.

### Sektörler ve dört sektör detayı

Sektör genel sayfasında dört güçlü fotoğraf ve anlaşılır bilgi mimarisi. Her sektör detayında ilgili panoramik hero, breadcrumb, teknik tanıtım, mevcut gerçek ürün aileleri, uyumlu marka/model verileri (varsa), ilgili ürün listesi ve teklif bağlantısı. Hero'lar ana sayfadan daha kompakt. Dört sektörün fotoğrafı ve anlatımı özgün olsun; aynı layout'a yalnızca başlık değiştirmekle yetinme, veriye göre bölüm düzenini değiştir. Contalık malzemelerde levha/rulo ve gerçek malzeme bilgileri; raylı sistemlerde lokomotif/model; marinde motor markaları; otomotivde araç türleri. Veri yoksa alanı gizle.

### Ürün kataloğu

Masaüstünde 240–280 px sade sol filtre paneli + 3 kolon ürün alanı; geniş ekranda 4 kolon ancak okunabilirliği koru. Mobilde erişilebilir filtre drawer, uygulanan filtre sayısı, temizle ve sonuç sayısı. Arama ve filtreleri URL query parametreleriyle paylaşılabilir tut (mevcut davranışı koru). Geçerli filtreleri kaldırma. Kategori, marka, model, parça kodu yalnızca veri gerçekten destekliyorsa göster. Loading/empty/error durumları tasarlanmalı. Her ürünün fotoğrafı aynı görsel kutuda, kesilmeden; değişken uzunlukta isimler taşmadan. Detay eylemi ve teklif ekleme butonu birbirinden ayrışsın. Liste görünümü teknik katalog ihtiyacı varsa uygulanabilir; ana işlevler öncelikli.

### Ürün detayı

Sol geniş ürün galerisi (gerçek fotoğraf), sağ teknik bilgi ve teklif eylemi. Breadcrumb, ürün adı, kategori, varsa marka/model/OEM kodu, doğrulanmış özellikler ve açıklama. Küçük thumbnail'ler, erişilebilir yakınlaştırma/diyalog, klavye ile kapatma; uygun mobil swipe. Uygunluk bilgisi yoksa sahte teknik tablo veya boş kolon üretme. Teklif talebi ürün bağlamını otomatik taşımalı. İlgili ürünler gerçek kategori/ilişkiye göre. Katalog dokümanı varsa indirilebilir dosya ve tür/boyut bilgisi.

### Kurumsal, hakkımızda, kalite, GLX

Kurumsal sayfalarda editoryal başlıklar, gerçek fotoğraflar, okunabilir metin sütunları, doğrulanmış tarihçe ve kalite yaklaşımı. GLX sayfasında markanın kendi logosu ve ürün vitrini, güçlü hero ve ilgili katalog bağlantıları. Kalite sayfasında geçerliliği doğrulanmamış belgeleri güncel sertifika gibi göstermeme. Kataloglar sayfası yalnızca gerçek ve açılan PDF/dosyalara bağlantı vermeli; olmayan belgeyi tasarlama.

### Teklif, teklif listesi, arama ve iletişim

B2B teklif sayfasında sol form / sağ seçilen ürün özeti (mobilde doğal akış). Şirket, kişi, iletişim, ülke, ürün/miktar, varsa parça kodu/model, mesaj ve mevcut destekleniyorsa dosya yükleme. Alanlar görünür label, açıklama, inline hata, gönderim durumu, başarılı/başarısız yanıt ve tekrar gönderim koruması içersin. Teklif listesinde ekleme, çıkarma ve miktar değiştirme; dil değişimi ve reload sonrasında mevcut davranış bozulmasın. Teklif listesi alışveriş sepeti veya ödeme sayfası gibi görünmesin. Arama sonuçları ve boş durumları katalogla aynı görsel dilde. İletişim sayfası gerçek adres, telefon, e-posta ve varsa merkez/depo ayrımı; harita sadece doğrulanmış konumla. Harita yüklemesi gerekiyorsa gizlilik etkisini değerlendir.

### Yasal sayfalar, 404 ve hata durumları

Gizlilik, çerez politikası, aydınlatma metni ve mevcut diğer yasal içerikleri koru; doğrulanmamış yasal metin veya şirket onayı uydurma. Sade okuma düzeni, yeterli kontrast ve bağlantılar. 404 sayfasında ana sayfaya ve katalog aramasına erişim. Loading, boş durum, API hatası, kırık görsel fallback'i için tasarım sistemiyle uyumlu gerçek durumlar oluştur.

## 9. Premium motion design — zorunlu uygulama standardı

Animasyonlar bu revizyonun önemli bir parçası. Amaç kullanıcıya sayfanın kaliteli, akıcı ve özenle tasarlanmış olduğunu hissettirmek; efekt gösterisi yapmak değil. CSS transitions ve mevcut Motion/Framer Motion altyapısını tercih et. Sadece gerçekten gerekli karmaşık timeline için GSAP değerlendir; iki ağır animasyon kütüphanesini aynı iş için kullanma. Kurulu sürümü ve lisansı doğrula. Scroll hijacking, zorunlu smooth scroll, custom cursor, sürekli parallax ve gereksiz 3D/WebGL kullanma. Animasyonlar mümkün olduğunca `transform` ve `opacity` ile çalışsın.

### 9.1 Hareket sistemi

| Etkileşim | Süre | Davranış |
|---|---:|---|
| Buton/ok/underline | 160–240 ms | Küçük renk değişimi, ok 3–5 px ilerler |
| Menü açılması | 200–300 ms | Opacity ve 6–10 px translate |
| Görsel hover | 400–650 ms | 1.00 → 1.035/1.05 scale; overflow hidden |
| Bölüm girişleri | 450–650 ms | Opacity ve 12–24 px translateY |
| Hero metin geçişi | 500–750 ms | Satır/grup bazlı reveal, kısa stagger |
| Hero fotoğraf geçişi | 700–1000 ms | Crossfade, kontrollü crop ve ölçek |
| Mobil drawer | 250–350 ms | Kısa slide ve overlay |
| Sayfa içeriği geçişi | 180–300 ms | Hafif opacity, navigasyonu geciktirmez |

Giriş easing'i olarak `cubic-bezier(0.22, 1, 0.36, 1)`; standart etkileşimlerde `ease-out` veya uyumlu motion token kullan. Her bileşende farklı rastgele easing üretme. Motion token'ları merkezileştir. Başlangıç değerleri görsel QA ile ayarlanabilir.

### 9.2 Hero — imza animasyonu

- İlk yüklemede hero fotoğrafı hemen görünsün; içerik JS beklerken boş kalmasın. İlk başlık ve CTA'lar kısa, kontrollü bir giriş yapsın; tüm metni 2 saniye boyunca gizleme. Başlığın satırları 60–90 ms aralıkla, açıklama ve CTA daha kısa gecikmeyle görünür olabilir. Harf harf typing yok.
- Slayt değişiminde eski ve yeni fotoğraf arasında crossfade; yeni fotoğraf 1.025 gibi hafif bir ölçekten 1.0'a yerleşebilir. İsteğe bağlı çok hafif Ken Burns hareketi yalnızca aktif slaytta ve masaüstünde; metin sabit ve keskin kalsın. Görüntüde beyaz flash, ani kırpım veya aşırı zoom oluşmasın.
- Otomatik geçiş varsayılan olarak 7–9 saniye; pause/play kontrolü görünür. Manuel sektör seçimi, previous/next, klavye odağı ve kullanıcı etkileşimi otomatik geçişi durdurabilmeli. Sayfa görünür değilken ve hero viewport dışında kaldığında otomatik geçişi durdur. Kullanıcı duraklattıysa kendiliğinden tekrar başlatma.
- Aktif sektör alt çizgisi ilerleyişi gösterebilir. Çizginin görsel hareketi dışında ekran okuyucuya her saniye duyuru yapılmasın. Gizli slaytlardaki linkler tab sırasına girmesin. Slaytları ekran okuyucu için anlamlı isimlerle tanımla.
- İlk fotoğraf dışındakileri hepsini yüksek öncelikli yükleme. Bir sonraki slaytın uygun çözünürlüklü görseli hazır değilse geçişi beklet veya statik fallback kullan. Hızlı tıklamalarda timeline yarışması, eski slaytta takılma veya çift animasyon olmasın.

### 9.3 Scroll reveal ve editoryal görsel girişleri

Sektörler, kurumsal bölüm, ürün vitrini ve GLX gibi ana bölümlerde IntersectionObserver veya motion `whileInView` ile bir kez çalışan hafif reveal uygula. Eşik yaklaşık 0.15–0.25, 450–650 ms; 50–80 ms stagger. Her kart ayrı ayrı uçmasın; bölüm başlığı ve fotoğraf grubu bir bütün olarak akıcı görünsün. İki seçili büyük fotoğrafta kısa clip/mask reveal kullanılabilir; mobilde sade opacity/translate. İçerik JS olmadan da görünür olsun, scroll ile tekrar tekrar kaybolup gelmesin. Ürün arama sonuçlarını her filtrelemede komple tekrar animasyonla giriş yaptırma.

### 9.4 Bileşenlere özel premium hareket

- Header: scroll sırasında ince border ve uygun yükseklik değişimi; içerik zıplamasın. Mega menü kısa fade ve translate ile açılıp kapansın, hover gecikmesi kullanıcıyı engellemesin.
- Sektör vitrini: fotoğrafa hafif zoom, ok ileri kayar, başlık kontrastı sabit. Sektör resmi üzerine yapay parlayan çerçeve yok. Dokunmatik ekranda hover'a bağımlı bilgi olmasın.
- Ürün kartı: görselde çok hafif scale, sınır renginde değişim; teklif ekle butonunda 180–250 ms ikon değişimi ve erişilebilir başarı geri bildirimi. Ürün sayısı rozetinde küçük tek seferlik animasyon; sürekli zıplama yok.
- GLX: geniş fotoğraf için kontrollü reveal, orijinal logoda deformasyon yok. Ürün görselini 3D model gibi döndürme.
- CTA: ince underline/ok geçişleri, butonlarda renk ve küçük hareket; glow, magnetic cursor, ripple ve rubber-band yok.
- Form: hata ve başarı mesajı kısa opacity; alanlar yer değiştirmesin. Kullanıcı mesajı okumadan otomatik kaybolmasın.
- Sayfa geçişi: mümkünse mevcut router ile hafif giriş animasyonu; geri/ileri, anchor scroll, focus restore ve browser history bozulmayacak. Fullscreen loader veya beklemeli intro kullanma.

### 9.5 Erişilebilirlik ve mobil motion

`prefers-reduced-motion: reduce` durumunda otomatik slayt geçişini, parallax/zoom/reveal ve dekoratif hareketleri kapat; statik ilk görsel ve manuel sektör seçimi ile tüm işlevler korunsun. Focus ve buton durumları animasyonsuz da anlaşılır olsun. Mobilde ağır blur, filtre ve büyük clip-path geçişlerini azalt; daha kısa süreler ve daha az hareket. 60 Hz ekranlarda takılmayan bir deneyim hedefle; gerçekten ölç. Arka planda ve görünmez sekmede timer/animation loop çalıştırma. Animasyon bileşenlerinin cleanup, hydration, layout ölçümü ve resize davranışlarını test et.

## 10. Teknik uygulama ve işlev koruması

Mevcut Next.js/TypeScript/Tailwind/i18n yığını gerçekten kullanılıyorsa koru; sırf yeni tasarım için framework değiştirme. Repo farklıysa mevcut stack'e uyum sağla. Server Component'leri gereksiz client component'e dönüştürme. Yalnızca etkileşimli parçaları client boundary içine al. Tekrar kullanılan header, hero, sektör vitrini, product card, form, footer, breadcrumb, page title, section shell ve motion primitive bileşenlerini temiz şekilde düzenle. Gereksiz dev bileşen, inline tekrarlar ve dead CSS bırakma.

Ürün verilerinin canonical kimliklerini, slug'ları, kategori eşleşmelerini, i18n anahtarlarını, SEO metadata, sitemap, hreflang ve eski URL yönlendirmelerini koru. Var olan veri kaynaklarını değiştirmeden önce nedenini belgele. Yeni içeriği üç dilde ekle, mevcut çeviri anahtarlarını bozma. Almanca teknik terimleri kontrol et; sahte teknik açıklama üretme. Eşdeğer route, geçerli canonical ve dil seçiminde doğru dil slug'ı kullan.

Teklif formu, API doğrulaması, dosya ekleme, rate limiting ve spam koruması, teklif listesi, arama ve filtreleme gibi işlevleri refactor öncesi ve sonrası karşılaştır. Gerçek e-posta servisi yoksa test/mock ortamında doğrula, başarıyı taklit eden üretim kodu yazma. Müşteriye izinsiz test e-postası veya gerçek teklif gönderme. Mevcut güvenlik ve gizlilik özelliklerini kaldırma. Formdaki kişisel veriyi loglama.

## 11. Responsive ve performans kriterleri

360, 390, 430, 768, 1024, 1280, 1440 ve 1920 px genişlikleri test et. Ana sayfa, katalog, detay, sektör, kurumsal, GLX, teklif ve iletişim sayfalarının her birine bak. Mobilde CTA, dil seçimi, arama, filtre ve teklif listesi kolay ulaşılır olsun. Dokunma hedeflerini mümkünse 44×44 px civarında tut; minimum erişilebilirlik kurallarını sağla. Yatay taşma, üst üste binen başlık, kesilen Almanca metin, sticky header örtmesi, yanlış görsel crop, görünmeyen focus ring olmayacak.

Lighthouse ve browser Performance paneli ile production build üzerinde ölç. Hedefler: mobil performans 90+, accessibility 95+, best practices/SEO 95+; LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms (alan verisi varsa). Lighthouse laboratuvar skorunu gerçek kullanıcı INP ölçümüyle karıştırma. Ağ/cihaz koşullarını ve gerçekten ölçülen sonuçları raporla. Hedeflere ulaşamazsan kaynakları optimize et; animasyon kalitesini düşürmeden önce gereksiz JS, font, medya ve layout maliyetini azalt. Görsel kalitesi için tüm sayfayı çok megabaytlık video ile doldurma. İlk görünümde gerekli olmayan scriptleri geciktir. Font fallback ve aspect ratio ile layout shift'i azalt. Tasarım adına erişilebilirliği veya performansı feda etme.

## 12. QA ve görsel kabul denetimi — bitirmeden önce

Playwright veya projedeki mevcut browser test araçlarını kullan. Sadece `npm run build` başarılı diye işi tamamlanmış sayma. Aşağıdaki akışları gerçekten yürüt ve sonucu kaydet:

1. TR/EN/DE ana sayfa; tüm sayfalarda çeviri, menü, dil değiştirme, metadata ve hata durumları.
2. Dört hero sektörünü manuel seçme; next/prev, pause/play, hızlı tıklama, reduced motion, mobil davranış, tab/focus ve gizli slayt linkleri.
3. Desktop mega menü, mobil menü, arama, keyboard navigation ve Escape; sticky header.
4. Dört sektörün detayları, ilgili ürünler ve doğru bağlantılar; GLX, kurumsal, kalite, iletişim ve gerçek katalog dosyaları.
5. Ürün kataloğunda arama, filtreler, URL ile paylaşım, temizleme, boş sonuç; ürün detayı ve galeri.
6. Teklif listesine farklı ürünler ekleme, çıkarma, miktar değiştirme; reload ve dil geçişi; form doğrulaması, izinli test ortamında gönderim, hata ve tekrar gönderim.
7. Console error, hydration mismatch, kırık link, eksik görsel, taşma, kontrast, focus, erişilebilir form label ve azaltılmış hareket.
8. `lint`, `typecheck`, `test`, `build` ve mevcut regression testleri. Projede olmayan scriptleri varmış gibi raporlama; uygun karşılığını çalıştır.
9. SEO regression, eski route/redirect kontrolü, ürün sayısı ve verilerin başlangıç envanteriyle karşılaştırılması.
10. Yeni ekran görüntülerini eski ekran görüntüleriyle aynı viewport'larda yan yana değerlendir. Sadece HTML metni veya DOM testi görsel değerlendirme değildir.

Görsel değerlendirmeyi en az iki tur yap. İlk tur: hero, fotoğraf, tipografi, spacing, grid, renk dengesi, tasarım ritmi. İkinci tur: tüm iç sayfaların tutarlılığı, 390px mobil ve uzun Almanca metinler, animasyonların gerçek akıcılığı. Her turda problemleri kodda düzelt ve yeniden ekran görüntüsü al. Animasyonların kısa videosunu veya trace'ini uygun araç varsa kaydet. Başarısız testi gizleme.

Aşağıdaki öz değerlendirme tablosunu `docs/VISUAL-QA.md` içinde gerçek gözlem ve ekran görüntüsüyle doldur (puan yalnızca iç değerlendirme; nesnel kanıt yerine geçmez):

| Ölçüt | Ağırlık |
|---|---:|
| Kurumsal marka algısı, özgün art direction | 20 |
| Hero kompozisyonu ve fotoğraf kalitesi | 20 |
| Tipografi, grid, boşluk ve görsel hiyerarşi | 15 |
| İç sayfalar ve ürün kataloğunun niteliği | 15 |
| Premium hareket ve mikro etkileşimler | 15 |
| Mobil, erişilebilirlik, performans | 15 |

Toplam 90/100 hedefle; zayıf alanları belirleyip düzelt. Müşterinin görsel beğenisi bu teknik puanla garanti edilemez. Eksik gerçek fotoğraf veya belge varsa müşteri onayı gerekenler olarak ayrıca bildir.

## 13. Uygulama sırası ve güvenli deployment

1. Mevcut repo, ekran görüntüsü, veri ve davranış denetimi; branch oluştur.
2. Referans araştırması, medya seçimi, tasarım token'ları, tipografi ve ortak layout.
3. Header, hero ve ana sayfanın tamamı; masaüstü ve mobil görsel kontrol.
4. Sektör, katalog, ürün detayları, GLX, kurumsal, kalite, kataloglar, arama, teklif, iletişim ve yasal sayfalar.
5. Premium motion sistemi ve erişilebilir etkileşimler; reduced motion ve mobil test.
6. TR/EN/DE çeviri kontrolü, veri doğrulaması, SEO ve bütün işlevlerin regresyon testi.
7. İki tur görsel QA, performans ölçümü ve hata düzeltme.
8. Temiz commit'ler, uygun yetki varsa mevcut private repoya revizyon branch'i ve Vercel Preview deployment. Yetki yoksa çalışan local build ve gereken komutları bırak. İzin almadan main'e merge, mevcut production deployment üzerine yayın, müşteri alan adı/DNS veya e-posta kayıtlarına dokunma. Deployment protection ayarlarını izinsiz kaldırma.

Kullanıcının tercihleri ve önceki kapsam açık. Ufak estetik kararlar için süreci durdurma. Mevcut gerçek görseller ve verilerle mümkün olan en iyi sonucu oluştur. Erişim, lisans, müşteri doğrulaması veya API anahtarı gerektiren kısımlarda güvenli çözüm uygula ve blocker kaydı bırak.

## 14. Teslim edilecekler ve Definition of Done

- Tüm sayfalara uygulanmış yeni premium tasarım ve çalışan kaynak kod.
- `docs/REDESIGN-AUDIT.md`, `docs/ART-DIRECTION.md`, `docs/MEDIA-SOURCES.md`, `docs/VISUAL-QA.md`, `docs/QA-REPORT.md`, `docs/BLOCKERS.md` (gerekirse).
- Önce/sonra ekran görüntüleri: masaüstü, tablet ve mobil; hero, ana sayfa, katalog, ürün, sektör, GLX, form. Mümkünse hareket kaydı.
- Korunan ve değiştirilen route, ürün, çeviri ve fonksiyon envanteri. Eksik veya doğrulanamamış kaynak içeriği raporu.
- Gerçek build, lint, test ve Lighthouse sonuçları; ölçüm koşulları. Varsa commit hash ve gerçek preview URL. Çalıştırılmayan testi, oluşturulmayan deployment'ı yapılmış gibi sunma.

Bitmiş sayılması için ana sayfa kadar iç sayfalar da premium görünmeli; üç dilde kırık içerik olmamalı; gerçek ürün verisi kaybolmamalı; teklif sistemi ve arama korunmalı; tüm animasyonların azaltılmış hareket alternatifi bulunmalı; masaüstü ve mobilde önemli görsel/işlevsel hata kalmamalı. Müşteri onayı veya eksik materyal nedeniyle tamamlanamayan noktaları açıkça belirt.

**Şimdi mevcut kodu incele, gerçek ekran görüntülerini al ve revizyonu uygula. Sadece bana ne yapacağını anlatma. Kaliteli görsel sonuç alınana kadar gerçek tarayıcıda incele, düzelt, yeniden test et. Nihai amaç etkileyici bir demo değil; TekNova Yazılım'ın müşterisine güvenle sunabileceği, profesyonel ve çalışan GL Group web sitesi.**
