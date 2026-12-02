/** Gerçek fiyatlar — tek seferlik projeler kapsama göre değiştiği için rakamsız. */
export interface Package {
  id: string;
  name: string;
  price: string;
  unit?: string;
  includes: string[];
  featured?: boolean;
  note?: string;
}

export const packages: Package[] = [
  {
    id: "aylik",
    name: "Aylık Üretim",
    price: "30.000 ₺",
    unit: "/ ay başlangıç",
    includes: [
      "Ayda 8 video",
      "2 çekim günü",
      "Senaryo, çekim, kurgu",
      "Kamera önü koçluğu",
      "Bittikçe teslimat",
    ],
    featured: true,
  },
  {
    id: "tam",
    name: "Tam Kapsam",
    price: "50.000 ₺",
    unit: "/ ay bandı",
    includes: [
      "Aylık üretimin tamamı",
      "Sosyal medya yönetimi",
      "Meta reklam yönetimi",
    ],
  },
  {
    id: "proje",
    name: "Tek Seferlik Proje",
    price: "Projeye göre",
    includes: [
      "Lansman, teaser, açılış",
      "Etkinlik ve düğün çekimi",
      "Kurumsal tanıtım filmi",
    ],
    note: "Kapsam çok değiştiği için sabit fiyat vermiyorum — görüşmede netleştiriyoruz.",
  },
];

/**
 * Fiyatların en son doğrulandığı tarih (ISO). Yalnızca fiyat ya da paket içeriği gerçekten
 * değiştiğinde veya Semih yeniden teyit ettiğinde güncellenir — süs olsun diye ilerletilmez.
 * Yapay zekâ asistanları tarihli fiyatı daha güvenilir buluyor (GEO raporu, 2 Aralık 2026).
 */
export const PRICES_CHECKED = "2026-12-02";
const pricesCheckedTr = new Date(PRICES_CHECKED).toLocaleDateString("tr-TR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Istanbul",
});

export const pricingNotes = [
  "Ödemeyi ilk çekim gününün sonunda, ayın tamamı için alıyorum.",
  "Drone çekimi pakete dahil değil; günlük ayrı kalem olarak fiyatlandırıyorum.",
  `Fiyatlar ${pricesCheckedTr} itibarıyla güncel.`,
];
