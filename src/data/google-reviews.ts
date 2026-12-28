/**
 * Google İşletme Profili yorumları. Sayı ve puan elle okunur; tarih, son okunan gündür.
 * Sözler birebir alınır (yazım hataları dahil); kısaltılan yer "…" ile gösterilir.
 * Şemaya aggregateRating olarak EKLENMEZ: Google, işletmenin kendi sitesinde kendisi için
 * yayımladığı puan işaretlemesini kabul etmiyor.
 */
export const GOOGLE_RATING = {
  score: "5,0",
  count: 17,
  checkedLabel: "29 Aralık 2026",
  url: "https://www.google.com/maps?cid=6559962034234113851",
};

export const googleReviews = [
  {
    name: "Öykü Okur",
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
    quote:
      "… onunla yaptığımız ön görüşmelerde o kadar güvendim ki yol masraflarını da göze alıp kendisinden hizmet aldım.",
  },
  {
    name: "Kaan Kılıç",
    quote:
      "Semih bey ile yeni tanıştık, ilk işimizde çok guzel bir enerji yakaladık ve oldukça keyifli bir çekim yaptık. Yönlendirmeleri ve işine verdiği emek çok kıymetli.",
  },
];
