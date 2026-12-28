/** Gerçek fiyatlar — tek seferlik projeler kapsama göre değiştiği için rakamsız. */
export interface Package {
  id: string;
  name: string;
  price: string;
  unit?: string;
  /** Paketin kime uyduğu — tek cümle. */
  desc: string;
  includes: string[];
  featured?: boolean;
  note?: string;
}

export const packages: Package[] = [
  {
    id: "aylik",
    name: "Aylık Üretim",
    desc: "Hesabını kendi yönetip düzenli videoya ihtiyacı olanlar için.",
    price: "40.000 ₺",
    unit: "/ ay",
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
    desc: "Videoların yanında hesabını ve reklamlarını da bana bırakanlar için.",
    price: "60.000 ₺",
    unit: "/ ay",
    includes: [
      "Aylık üretimin tamamı",
      "Sosyal medya yönetimi",
      "Meta reklam yönetimi",
    ],
    note: "Reklam harcaması fiyata dahil değil; tutarına siz karar verirsiniz.",
  },
  {
    id: "proje",
    name: "Tek Seferlik Proje",
    desc: "Tek bir film, etkinlik ya da duyuru için.",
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
export const PRICES_CHECKED = "2026-12-29";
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
