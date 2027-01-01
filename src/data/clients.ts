/**
 * Birebir çalışılan gerçek markalar (2025–2026).
 * Sayı iddiası yerine listenin kendisi kanıttır — bu yüzden hepsi isimle.
 *
 * Ana sayfadaki marka şeridi (ClientMarquee) bu listeden türetilir — tek kaynak.
 */
export interface ClientGroup {
  sector: string;
  clients: {
    name: string;
    note?: string;
    /** Ana sayfa şeridinde görünen kısa ad; yoksa name kullanılır */
    marquee?: string;
    /** Şeride ve müşteri listesine girmez (ör. düğün — kişi, marka değil) */
    hidden?: boolean;
    /** Instagram kullanıcı adı. Yalnızca profili açılıp doğrulanan yazılır (1 Ocak 2027); bilinmiyorsa boş kalır. */
    instagram?: string;
    /** Müşterinin kendi sitesi */
    site?: string;
    /** Google'daki yorumun sahibi; google-reviews.ts içindeki name ile aynı */
    googleReviewer?: string;
  }[];
}

export const clientGroups: ClientGroup[] = [
  {
    sector: "Tiyatro & Sanat",
    clients: [
      { name: "Afife Tiyatro Oyunu", marquee: "Afife Tiyatro", note: "Ocak 2026'dan beri sürüyor", instagram: "afife.tiyatro.oyunu", googleReviewer: "Öykü Okur" },
      { name: "Zuhal", note: "Edinburgh Festivali'ne katılmaya hak kazandı — Öykü Su Okur", instagram: "zuhalburada" },
      { name: "Atopos Tiyatro", note: "Bovary oyunu", instagram: "atopostiyatro", googleReviewer: "Atopos Tiyatro" },
      { name: "Pürtelaş Tiyatro", note: "PSM Atölye videosu", instagram: "purtelastiyatro" },
    ],
  },
  {
    sector: "Sağlık & Medikal",
    clients: [
      { name: "Vethouse Pet Sağlık Merkezi", marquee: "Vethouse", note: "Aylık düzenli, sürüyor", instagram: "vethousepsm", site: "https://vethouse.com.tr" },
      { name: "VetMR Pet Görüntüleme Merkezi", marquee: "VetMR", note: "Tanıtım ve röportaj videoları", instagram: "vetmrpgm", site: "https://vetmr.com.tr" },
      { name: "Pet Address Veteriner Polikliniği", marquee: "Pet Address", note: "Tanıtım filmi", instagram: "petaddress", site: "https://www.petaddress.com.tr" },
      { name: "Dt. Ayzıt Umay Dal", marquee: "Dt. Ayzıt Umay", note: "Klinik ve ressamlık sayfası", instagram: "ayzt_umay", site: "https://umaydal.com.tr", googleReviewer: "Umay Dal" },
    ],
  },
  {
    sector: "Eğitim & Danışmanlık",
    clients: [
      { name: "Derya Kayaalp", note: "Şan eğitmeni", instagram: "deryaninstudyosu", site: "https://www.deryaninstudyosu.com", googleReviewer: "Derya Kayaalp" },
      { name: "Mukaddes Gün", note: "Storytelling eğitmeni", instagram: "mukaddestorytelling" },
      { name: "Bilal Şendir", note: "Matematik öğretmeni ve koç", instagram: "bilal_sendir" },
      { name: "Melis Ulaş Wellness", note: "Wellness eğitmeni", instagram: "melisulaswellness" },
    ],
  },
  {
    sector: "E-Ticaret & Perakende",
    clients: [
      { name: "Vavelya Home", note: "Ev tekstili ve çeyiz", instagram: "vavelyahome", site: "https://vavelyahome.com" },
      { name: "Herwish Home", note: "Çanta" },
      { name: "MK Fashion", note: "Deri ve kürk giyim" },
      { name: "Boogold Kuyumculuk", note: "Altın takı tasarımı", instagram: "boogoldkuyumculuk", site: "https://boogold.com" },
      { name: "Doğal Köpükler", note: "Doğal sabun", instagram: "dogal_kopukler" },
    ],
  },
  {
    sector: "Kafe & Yeme-İçme",
    clients: [
      { name: "ZaKofi", note: "Fatih'te kafe", instagram: "zakofi1974" },
      { name: "Handilicake", note: "Ev yapımı kek", instagram: "handilicake" },
    ],
  },
  {
    sector: "Spor & Etkinlik",
    clients: [
      { name: "Uyaran Spor Kulübü", note: "Özel çocuklara yönelik spor kulübü", instagram: "uyaranotizm" },
      { name: "Ekremcan Arslandağ", note: "Düğün çekimi", hidden: true },
    ],
  },
];

export const clientCount = clientGroups.reduce((n, g) => n + g.clients.length, 0);

/** Şerit için düz ad listesi — sektör sırası korunur */
export const marqueeNames = clientGroups.flatMap((g) =>
  g.clients.filter((c) => !c.hidden).map((c) => c.marquee ?? c.name)
);
