# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Birincil:** İşini büyütmekte olan KOBİ sahibi ve kişisel marka — diş hekimi, doktor, koç,
danışman, kuyumcu, butik marka sahibi. 30–50 yaş, pazarlama uzmanı değil. Durumu ve işi:
"Instagram'da düzgün görünmem lazım ama kamera karşısında donuyorum ve bununla uğraşacak
vaktim yok." Site ona genelde telefondan, iki iş arasında bakılıyor.

**İkincil:** Tiyatro ve kültür-sanat kurumları (teaser, turne, oyun tanıtımı). Kendi çekim
düzenini kurmak isteyen içerik üreticisi (anahtar teslim stüdyo).

Kaynak: `TONE.md` → Context (onaylanmış).

## Product Purpose

İstanbul'da markalar için video çekmek ve kurgulamak; metinden teslimata kadar süreci tek
elden yürütmek. Sitenin işi tek bir şey: **15 dakikalık ücretsiz görüşme talebi almak**
(demand gen). Satış görüşmede kapanır, sitede değil.

Başarı ölçüsü, doğru müşteriden gelen görüşme talebi — hacim değil.

## Positioning

Arada temsilci veya ajans katmanı yok: metni yazan, çeken ve kurgulayan aynı kişi.
Ayırt edici mekanizma, ekipman değil **kamera önü koçluğu**: dört yıl tiyatro oyunculuğu ve
sertifikalı yaratıcı drama liderliği geçmişi, çekim anında donan kişiyi kendi doğal tonuna
getirmek için kullanılıyor. Komşu bir prodüksiyon şirketinin dürüstçe kopyalayamayacağı iddia
budur — "tek kişi" bir eksiklik değil, ürünün kendisi.

İkinci ayırt edici: fiyat sitede açık yazıyor ve çalışılmayan iş tipleri açıkça sayılıyor.

## Operating Context

- **Ritim:** Ayda iki çekim günü, günde hedef 4 Reels (3–5 arası değişir), toplam aylık 8 video.
- **Çekim günü:** Genelde öğleden sonra. Müşteriden tek beklenen, belirlenen saatte sette olmak.
- **Metin:** Sete gitmeden önce net. Semih yazar; müşteri isterse kendi yazar; ya da ana
  konulardan birlikte kurulur.
- **Teslim:** Kurgu ertesi gün başlar, videolar bittikçe sırayla teslim edilir — ay sonu
  toplu teslim yok.
- **Ödeme:** İlk çekim gününün sonunda, ayın tamamı için alınır.
- **Geçmiş (Semih, 3 Aralık 2026):** Erciyes Üniversitesi RTS bölümü 2020 mezunu; okurken iki yaz IFP (İstanbul Film Prodüksiyon, Sarıyer) prodüksiyon asistanı, büyük reklam setleri; sonra ajanslar, ardından kendi işi. "2020'den beri" yazılabilir.
- **Revizyon, fatura, haklar (Semih, 3 Aralık 2026):** Video başına 2 revizyon hakkı. Şirket üzerinden fatura kesilir. Videoların kullanım hakkı müşteride. Ham görüntü istenirse Drive'a yüklenir (log çekim — renk işlemi gerekir). Yasal yapı: Semih Hasanoğlu şahıs şirketi (VKN sitede yayımlanmıyor — GEO'ya katkısı yok, Semih: gerekli değilse ekleme).
- **Randevu:** Cal.com gömülü widget (`WizardShell`). Form gönderimleri Web3Forms üzerinden. Akış 22-23 Eylül 2026'da uçtan uca test edildi: sihirbaz → form → takvim çalışıyor.
- **Ölçüm:** Vercel Analytics (çerezsiz) + GA4 `G-VY99XYWRS0` + Meta Pixel (ikisi çerez onaylı); tek giriş `src/lib/track.ts`. Olaylar: wizard_open, booking_success, form_submit, pdf_download, video_play, telefon/WhatsApp/e-posta tıklamaları.
- **Sette kullanılan ekipman:** Sony FX30, Tamron 17–70mm, DJI RS4 Gimbal, tripod,
  Rode Wireless GO II.

## Capabilities and Constraints

**Yapılan iş (3 hizmet):** sosyal medya videosu (dikey 9:16) — asıl iş; kurumsal tanıtım
filmi (yatay 16:9) — nadiren, tek örnek var, sayfa olduğu gibi duruyor (karar: 2026-09-22);
anahtar teslim stüdyo (mekân analizi, ekipman listesi, kurulum, kamera önü provası).
YouTube içerik üretimi hiç yapılmadı, sayfası 2026-09-22'de kaldırıldı ve sosyal medya
sayfasına yönlendirildi — yeniden eklenmez. Düğün ve etkinlik çekimi gerçekten alınan işler.

**Süre ve ödeme:** En az bir ay (iki çekim günü, sekiz video); aydan aya devam, yıllık
sözleşme yok. Ödeme ilk çekim gününün sonunda, ayın tamamı için alınır.

**Coğrafya:** Türkiye'nin her yerine gidilir, yol ve konaklama müşteri tarafından karşılanır.
Marmara ve yakın iller öncelikli; uzak şehirler görüşmeye bağlı. Kanıt: Dt. Ayzıt Umay için
üç ay Ankara'ya gidildi (iş bitti, sürmüyor; video sayısı kesin bilinmiyor — sayı yazılmaz).

**Müşteri kimlikleri (sayfa yazarken):** Derya Kayaalp — şan eğitmeni; Bilal Şendir —
matematik koçu; Vet House — veteriner kliniği, aylık düzenli müşteri, iş sürüyor (Semih, 2026-12-14; başlangıç ayı bilinmiyor — süre yazılmaz); Pet Address (sitede 1 Ocak 2027'ye kadar yanlışlıkla "Petadress" yazıyordu) — veteriner kliniği, tanıtım filmi; Ayzıt Umay — diş hekimi.
Hekimlerle çalışmaya dair Semih'e özgü bir yöntem/bilgi yok — uydurulmaz, süreç ve
mevzuat bilgisiyle yazılır.

**Yazım kuralı:** yuvarlak/yaklaşık rakam yazılmaz ("civarı", "yaklaşık 20"). Sayı ya kesin
bilinir ya hiç yazılmaz.

**Fiyat (sitede açık):** Aylık üretim 40.000 ₺ · Tam kapsam 60.000 ₺. Net yazılır: "'den", "başlangıç", "bandı" ve video başı rakam kullanılmaz (Semih, 29 Aralık 2026). Reklam harcaması tam kapsama dahil değil, tutarına müşteri karar verir. KDV hariçtir ama SİTEYE YAZILMAZ: Semih görüşmede kendisi söyler; "KDV dahil" de yazılmaz (karar: 29 Aralık 2026)
(üretim + sosyal medya yönetimi + Meta reklam yönetimi) · Tek seferlik proje kapsama göre,
sabit fiyat verilmiyor.

**Yapılmayan iş — gelecekteki hiçbir metin bunun tersini ima etmemeli:**
- Grafik tasarım ve statik görsel (güvenilen isimlere yönlendirilir, süreç takip edilir).
- Drone çekimi pakete dahil değil; günlük ayrı kalem.
- "Bir ayda sonuç" sözü verilmez.
- Bütçesi oturmamış, ödemesi belirsiz işler alınmaz.

**Kapasite:** Tek kişilik üretim. Şu an denge durumda — site ne hacim üretmeye ne de daha sert
elemeye ayarlanacak; mevcut denge korunur, yapısal değişiklik yerine iyileştirme yapılır.
(Onay: 2026-08-17)

**Odak:** Önümüzdeki dönemde sitenin getirmesi istenen iş **aylık üretim (40.000 ₺)** koludur.
Diğer üç kol (tam kapsam, tek seferlik kurumsal proje, anahtar teslim stüdyo) durur ama
öncelik değildir. (Onay: 2026-08-17)

**Regülasyon:** Semih için özel bir rejim yok. Ancak müşterilerin bir kısmı hekim ve
Türkiye'de sağlık tanıtımı kısıtlı: klinik işlerinden söz edilirken tedavi sonucu veya hasta
kazanımı vaat edilmez, yalnızca yapılan video işi anlatılır. Formlar KVKK'ya tabi.

**Teknik:** Next.js 16 (App Router), React 19, TypeScript, Tailwind v3, Vercel; `main`'e push
otomatik deploy. `vercel.json` silinemez (proje eski "Vite" preset'iyle kurulu, içindeki
`{"framework":"nextjs"}` onu eziyor). Detaylar `README.md`'de.

## Brand Commitments

- **İsim:** Fennix Medya → **Semih Hasanoğlu** (karar: Semih, 14 Aralık 2026; ek yok — Stüdyo/Films/Medya değil). Geçiş kademeli: 1. adım (14 Aralık) sitede ad öne alındı, Google profili "Fennix Medya: Semih Hasanoğlu"; 2. adım semihhasanoglu.com'a taşınma + fennixmedya.com yönlendirmesi; yorum kampanyası isim oturduktan sonra. Sebep: "Fenix Medya" adıyla İstanbul ve Konya'da aynı işi yapan başka işletmeler var. Tek kişi: Semih Hasanoğlu. İstanbul.
- **Açılış cümlesi (Semih, 29 Aralık 2026):** "İşinizi anlatmak bu kadar zor olmamalı." Eski "Takım Elbiseniz" başlığı kalktı. Üst menüde ve sayfa altında imza **Semih Hasanoğlu**; "Fennix Medya" alt satırda ve şemada durur.
- **Müşteri eleme dili yok:** "şununla çalışmam" listesi yerine kime yaradığı anlatılır (`WhoItsFor.tsx`).
- **WhatsApp iki tık (Semih, 2 Ocak 2027):** düğme önce küçük pencere açar, oradaki düğme WhatsApp'a gider. Sebep: yanlışlıkla dokunan siteden çıkmasın. Tek tıka geri çevrilmez.
- **Blog (2 Ocak 2027):** yazılar müşterinin derdinden çıkar, kısa cümleyle akar; her yazı tek ve özel bir soruya cevap verir, "Kısa cevap:" ile açılır (`ShortAnswer.tsx`). Haftada bir yazı; toplu üretim yok. Sıradakiler: "koçum, Instagram'da ne paylaşmalıyım", "butik mağazam var, videoda ben mi konuşayım ürünü mü göstereyim", "kendimi videoda izleyemiyorum", "video çektirdim, kimse izlemedi".
- **Ses:** `TONE.md` **bağlayıcıdır** ve bu dosyadan önce gelir. Kullanıcıya görünen her Türkçe
  metin — başlık, buton, form etiketi, hata mesajı, meta açıklaması, `alt` metni — ona uyar.
  Marka **ben** der, okuyucuya **siz** der, "biz" hiç kullanılmaz. Yasaklı terim tablosu
  (algı, otorite inşası, uçtan uca, premium, fark yaratmak, ajans, kıtlık ve huni rozetleri)
  geçerlidir.
- **Doğrulanmamış sayı ve uydurma müşteri alıntısı yazılmaz.** Müşteri sözleri birebir kalır,
  tona uydurulmaz.
- **Dil ve pazar:** yalnızca tr-TR / İstanbul. Şu an İngilizce veya ikinci pazar hedefi yok.
- **Okunabilirlik hedefi:** pazarlama terimi bilmeyen bir diş hekiminin ilk okuyuşta anlaması.

## Evidence on Hand

Hepsi gerçek ve elde mevcut:

- **26 portfolyo işi** video + poster karesiyle (`src/data/portfolio.ts`, `public/videos/portfolyo/`); sektör alanıyla filtrelenir (`?sektor=`), `sitemap-video.xml`'de listelenir.
- **16 isimli müşteri, 5 sektör grubunda** (`src/data/clients.ts`) — sayı iddiası yerine
  listenin kendisi kanıt olarak kullanılıyor.
- **4 referans, isim ve unvanla** (`src/data/testimonials.ts`): Esranur Umurbeyli, Orhan Yardım
  (Boogold), Mukaddes Gün, Berke Derelioğlu (Sistemler.io). Sözler birebir; tona uydurulmaz.
- **32 set fotoğrafı** (`public/foto/set-01…32`); ana sayfada iş başında olan 12'si (`SetWall.tsx`) + portre (`semih-portre-4x5-v2.jpg`, Eylül 2026).
- **Google yorumları** — 17 yorum, 5,0 (29 Aralık 2026; `src/data/google-reviews.ts`). Sayı elle güncellenir.
- **Hero videosu** — Semih'in kendi hesabından, sesli (`public/videos/hero-semih.mp4`).
- **18 blog yazısı** (`src/data/blog-posts.json`), 5 kategori (`?kategori=` filtresi).
- **Google İşletme Profili** — 23 Eylül 2026'da açıldı ve doğrulandı (kategori: Video Prodüksiyon Hizmeti; logo, portre kapak, 14 set karesi; rezervasyon → Cal.com). Profil bağlantısı (share.google/veTnGkrDVmErLOFpO, KG `/g/11zyxpr6h9`) 24 Eylül'de şemaya eklendi. LinkedIn şirket sayfası: `linkedin.com/company/fennix-medya` (açıklaması eski, yenilenecek).
- **Stüdyo kurulum rehberi PDF'i** (`public/studyo-kurulum-rehberi.pdf`), e-posta karşılığı.
- **Sayaçlar: 500+ üretilen video, 10M+ toplam erişim, 9 sektör** — Semih'in kendi kayıtlarıyla
  doğrulanmış (onay: 2026-08-17; 9. sektör kafe/ZaKofi ile, onay: 2026-09-22). Korunur; büyütülmez, yuvarlanmaz.

**Elde olmayan ve uydurulmaması gerekenler:** telefon/sinematik karşılaştırma karesi (eskisi 29 Aralık 2026'da kaldırıldı; gerçek çekim olduğu doğrulanmadı), vaka çalışması / ölçülmüş müşteri sonucu
(dönüşüm, satış, takipçi artışı) yok. Basın, ödül, sertifika görseli yok. Yukarıda sayılmayan
hiçbir müşteri, rakam veya alıntı üretilmez.

## Product Principles

1. **Kanıt iddiadan önce gelir.** Anlatmak yerine göstermek: iş kareleri, isimli müşteriler ve
   set fotoğrafları, sıfat yığınının yerini tutar.
2. **Ne yapmadığını da söyle.** Çalışılmayan iş tipleri, ödeme koşulu ve fiyat sitede açık
   durur — eleme, satıştan sonra değil önce yapılır.
3. **Ziyaretçi kamera karşısında donan kişidir, pazarlamacı değil.** Her metin ve her akış onu
   rahatlatmak için kurulur; jargon rahatsız eder.
4. **Tek kişi olmak saklanmaz.** Ölçek iddiası yerine doğrudan temas vaadi satılır.
5. **Sitenin tek görevi görüşme talebidir.** Her bölüm bu tek eyleme hizmet eder ya da
   yerini bir başkasına bırakır.

## Accessibility & Inclusion

Ürüne özel yasal bir standart tanımlanmadı. Bilinen gerçek ihtiyaçlar: içerik telefonda ve
düşük dikkatle okunuyor; okuyucu pazarlama terimi bilmiyor; hero videosu sessiz başlıyor ve
sesi kullanıcı açıyor. Uzun videolarda otomatik oynatma bilinçli olarak kapalı — ekranın
üstünde onlarca megabayt kullanıcı istemeden inmesin diye (`LazyHeroVideo` eşiği).
