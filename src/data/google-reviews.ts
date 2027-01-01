/**
 * Google İşletme Profili yorumları. Sayı ve puan elle okunur; tarih, son okunan gündür.
 * Sözler birebir alınır (yazım hataları dahil); kısaltılan yer "…" ile gösterilir.
 * Şemaya aggregateRating olarak EKLENMEZ: Google, işletmenin kendi sitesinde kendisi için
 * yayımladığı puan işaretlemesini kabul etmiyor.
 */
export const GOOGLE_RATING = {
  score: "5,0",
  count: 22,
  checkedLabel: "1 Ocak 2027",
  url: "https://www.google.com/maps?cid=6559962034234113851",
};

export const googleReviews: {
  name: string;
  /** Yorumu yazanın işletmesi ya da işi; yalnızca kesin biliniyorsa yazılır */
  client?: string;
  quote: string;
}[] = [
  {
    name: "Atopos Tiyatro",
    client: "Bovary oyunu",
    quote:
      "Atopos Tiyatro olarak BOVARY- Bir Madam Bovary Yankısı oyunumuzun tanıtım videoları için birlikte çalıştık. Yaratıcı bakış açısı, titizliği ve iş birliğine açık yaklaşımıyla çok güzel bir çalışma süreci geçirdik. …",
  },
  {
    name: "Derya Kayaalp",
    client: "Şan eğitmeni",
    quote:
      "Semih Bey, işini büyük bir özenle yapan, ne yaptığını çok iyi bilen ve iş etiği yüksek biri. Çekim sürecini son derece profesyonel bir şekilde yönetti. …",
  },
  {
    name: "Öykü Okur",
    client: "Afife Tiyatro Oyunu",
    quote:
      "Semih ile Afife Tiyatro oyunundan tanışıyoruz. Sosyal medya içeriklerimizi, fotoğraflarımızı, videolarımızı, keyifli eğlenceli viral içeriklerimizi o çekiyor. … Başka başka işlerim olsa yine kendisiyle çalışmak isterim.",
  },
  {
    name: "İrem Keskin",
    quote:
      "Uluslararası bir fuarda videolarımı çekti Semih bey sağolsun. Gerçekten hem yetenekli, kendini kamera karşısında rahat hissettiriyor. Deneyiminiz yoksa bile halledecektir.",
  },
  {
    name: "Umay Dal",
    client: "Diş hekimi, Ankara",
    quote:
      "… onunla yaptığımız ön görüşmelerde o kadar güvendim ki yol masraflarını da göze alıp kendisinden hizmet aldım.",
  },
  {
    name: "Kaan Kılıç",
    quote:
      "Semih bey ile yeni tanıştık, ilk işimizde çok guzel bir enerji yakaladık ve oldukça keyifli bir çekim yaptık. Yönlendirmeleri ve işine verdiği emek çok kıymetli.",
  },
];
