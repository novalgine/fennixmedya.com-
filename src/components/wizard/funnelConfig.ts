import type { ContactFields, WizardConfig } from "./types";

export type FunnelAnswers = ContactFields & {
  format: string;
  model: string;
  content: string;
  /** Paket butonundan gelindiyse paketin adı; adım olarak sorulmaz. */
  paket: string;
};

export const funnelConfig: WizardConfig<FunnelAnswers> = {
  id: "funnel",
  initialAnswers: { format: "", model: "", content: "", paket: "", name: "", email: "", phone: "" },
  steps: [
    {
      key: "format",
      title: "Hangi formata ihtiyacınız var?",
      subtitle: "Prodüksiyonunuzun ana mecrasını belirleyelim.",
      options: [
        {
          value: "Dikey (Sosyal Medya, Reels)",
          title: "Dikey (Sosyal Medya, Reels)",
          description: "Reels, TikTok, Shorts için özel kurgulanmış",
        },
        {
          value: "Yatay (Tanıtım filmi, etkinlik)",
          title: "Yatay (Tanıtım filmi, etkinlik)",
          description: "Tanıtım filmi, etkinlik ve düğün çekimi, klip",
        },
      ],
    },
    {
      key: "model",
      title: "Çalışma modeli nasıl olsun?",
      subtitle: "İhtiyacınızın süresini belirleyelim.",
      options: [
        {
          value: "Uzun Soluklu / Aylık",
          title: "Aylık Düzenli Üretim",
          description: "Ayda iki çekim günü, sekiz video",
          badge: "ÖNERİLEN",
        },
        {
          value: "Tek Seferlik",
          title: "Tek Seferlik",
          description: "Belirli bir kampanya veya deneme çekimi",
        },
      ],
    },
    {
      key: "content",
      title: (a) => (a.format.includes("Dikey") ? "Metin" : "Video Türü"),
      subtitle: (a) =>
        a.format.includes("Dikey") ? "Metni kim yazsın?" : "Nasıl bir içerik planlıyorsunuz?",
      options: (a) =>
        a.format.includes("Dikey")
          ? [
              {
                value: "Metinden kurguya bende",
                title: "Metin, çekim ve kurgu",
                description: "Konuları birlikte belirleriz, metni ben yazarım",
              },
              {
                value: "Sadece Çekim ve Kurgu",
                title: "Yalnızca çekim ve kurgu",
                description: "Metni siz yazarsınız, ben çekip kurgularım",
              },
            ]
          : ["Tanıtım Filmi", "Etkinlik / Düğün", "Müzik Klibi", "Diğer"].map((v) => ({
              value: v,
              title: v,
            })),
    },
  ],
  contact: {
    title: "Size nasıl ulaşayım?",
    subtitle:
      "Bilgilerinizi bırakın, ardından takvimden size uyan saati seçin.",
    submitLabel: "Uygun Saatleri Gör →",
  },
  submit: {
    subject: (a) => `Yeni Form Başvurusu (Sihirbaz): ${a.name}`,
    fromName: "fennixmedya.com formu",
    mapPayload: (a) => ({
      "Ad Soyad": a.name,
      "E-posta": a.email,
      "Telefon": a.phone,
      ...(a.paket ? { "Paket": a.paket } : {}),
      "Format": a.format,
      "Model": a.model,
      "İçerik/Senaryo Türü": a.content,
    }),
  },
  cal: { link: "semihhasanoglu/15min" },
};

/**
 * Paket butonuna basan ziyaretçiye cevabı belli sorular tekrar sorulmaz.
 * Anahtarlar data/pricing.ts'teki paket kimlikleri; değerler yukarıdaki seçeneklerle birebir aynı.
 */
export const PAKET_SECIMI: Record<string, Partial<FunnelAnswers>> = {
  aylik: {
    paket: "Aylık Üretim",
    format: "Dikey (Sosyal Medya, Reels)",
    model: "Uzun Soluklu / Aylık",
  },
  tam: {
    paket: "Tam Kapsam",
    format: "Dikey (Sosyal Medya, Reels)",
    model: "Uzun Soluklu / Aylık",
  },
  proje: { paket: "Tek Seferlik Proje", model: "Tek Seferlik" },
};
