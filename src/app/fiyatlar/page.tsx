import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import PriceHeroWall from "@/components/PriceHeroWall";
import GoogleReviews from "@/components/GoogleReviews";
import WizardCta from "@/components/WizardCta";
import ServiceFaq, { type Faq } from "@/components/ServiceFaq";
import ServiceCta from "@/components/ServiceCta";
import { packages, pricingNotes, PRICES_CHECKED } from "@/data/pricing";

/**
 * Fiyat sayfası (2 Aralık 2026, GEO raporu): yapay zekâ asistanları "fiyatı ne kadar" sorusunda
 * fiyatını ayrı ve açık bir sayfada yazan siteleri kaynak gösteriyor. Rakamlar tek kaynaktan
 * (data/pricing.ts) gelir; bu sayfada yeni rakam uydurulmaz.
 */
const AYLIK = packages.find((p) => p.id === "aylik")!;
// Video başına düşen tutar başlangıç fiyatından hesaplanır (40.000 ₺ / 8 = 5.000 ₺) — elle yazılmaz.
const AYLIK_VIDEO = 8;
const VIDEO_BASI = `${(Number(AYLIK.price.replace(/[^0-9]/g, "")) / AYLIK_VIDEO).toLocaleString("tr-TR")} ₺`;
const OZET_RAKAM = [
  { value: String(AYLIK_VIDEO), label: "video, her ay" },
  { value: "2", label: "çekim günü" },
  { value: VIDEO_BASI, label: "video başına" },
];
const TAM = packages.find((p) => p.id === "tam")!;
const URL = "https://fennixmedya.com/fiyatlar";

const OZET = `Fennix Medya fiyatları: aylık sosyal medya video üretimi ${AYLIK.price}'den başlar (ayda 8 dikey video, 2 çekim günü). Sosyal medya ve Meta reklam yönetimi dahil tam kapsam ${TAM.price} bandı. Ne dahil, ne dahil değil, ödeme, fatura ve revizyon.`;

export const metadata: Metadata = {
  title: { absolute: `Fiyatlar · Aylık Sosyal Medya Video Paketi ${AYLIK.price}'den` },
  description: OZET,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: `Fiyatlar · Aylık Sosyal Medya Video Paketi ${AYLIK.price}'den`,
    description: OZET,
    siteName: "Semih Hasanoğlu · Fennix Medya",
    locale: "tr_TR",
  },
};

const DAHIL = [
  "Ayda iki çekim günü, sekiz dikey video (Reels, TikTok, Shorts)",
  "Metin: ben yazarım, isterseniz siz yazarsınız ya da birlikte kurarız",
  "Çekim ekipmanı: Sony FX30, Tamron 17-70mm, DJI RS4 gimbal, tripod, Rode Wireless GO II",
  "Kamera önü koçluğu: sette donduğunuz yerde birlikte çalışırız",
  "Kurgu, renk ve altyazı; kurgu ertesi gün başlar, videolar bittikçe gelir",
  "Her video için iki revizyon hakkı",
  "Videoların kullanım hakkı sizde",
];

const DAHIL_DEGIL = [
  "Drone çekimi — gerekirse günlük ayrı kalem",
  "Grafik tasarım ve statik görsel — güvendiğim isimlere yönlendiririm",
  "İstanbul dışında yol ve konaklama — müşteri tarafından karşılanır",
  "Sosyal medya ve reklam yönetimi — yalnızca tam kapsam paketinde",
];

const FAQS: Faq[] = [
  {
    q: "Aylık sosyal medya video paketi ne kadar?",
    a: `Aylık üretim ${AYLIK.price}'den başlıyor: ayda iki çekim günü, sekiz dikey video; metin, çekim, kurgu ve kamera önü koçluğu dahil. Sosyal medya yönetimi ve Meta reklam yönetimini de istiyorsanız tam kapsam ${TAM.price} bandında.`,
  },
  {
    q: "Video başına ne kadar düşüyor, bu fiyata neler dahil?",
    a: `Başlangıç fiyatıyla video başına ${VIDEO_BASI}. Bu tutara metnin yazılması, iki çekim günü, çekim, sette kamera önü koçluğu, kurgu, renk ve altyazı, her video için iki revizyon ve videoların kullanım hakkı dahil. Başka tekliflerle karşılaştırırken metni kimin yazdığını, kaç çekim günü olduğunu ve kaç revizyon hakkı verildiğini sorun.`,
  },
  {
    q: "Ödemeyi ne zaman yapıyorum?",
    a: "Ödemeyi ilk çekim gününün sonunda, ayın tamamı için alıyorum. Yıllık sözleşme yok; aydan aya devam ediyoruz.",
  },
  {
    q: "Fatura kesiyor musunuz?",
    a: "Evet, şirketim üzerinden fatura kesiyorum.",
  },
  {
    q: "Revizyon hakkım var mı?",
    a: "Her video için iki revizyon hakkınız var: kurgu, ritim, renk, altyazı gibi aşamalarda.",
  },
  {
    q: "Videoların kullanım hakkı kimde? Ham görüntüyü alabilir miyim?",
    a: "Teslim ettiğim videoların kullanım hakkı sizde. İsterseniz ham görüntüleri Drive'a yüklerim; log formatında çektiğim için ham kayıtları kullanmak renk düzeltmesi bilen birini gerektirir.",
  },
  {
    q: "En az ne kadar süre çalışmam gerekiyor?",
    a: "En az bir ay: iki çekim günü, sekiz video. Tek çekim günü satmıyorum; sosyal medyada sonuç tek videoyla değil, düzenli üretimle geliyor.",
  },
  {
    q: "Tek seferlik bir video ya da tanıtım filmi ne kadar?",
    a: "Tek seferlik işlerde kapsam çok değiştiği için sabit fiyat vermiyorum: lansman, etkinlik, düğün ya da kurumsal tanıtım filmi için görüşmede kapsamı netleştirip fiyatı söylüyorum.",
  },
];

export default function FiyatlarPage() {
  const tarih = new Date(PRICES_CHECKED).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  });

  return (
    <div className="min-h-screen bg-background pt-header">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Fennix Medya fiyatları",
          url: URL,
          itemListElement: packages
            .filter((p) => /\d/.test(p.price))
            .map((p) => ({
              "@type": "Offer",
              name: p.name,
              price: p.price.replace(/[^0-9]/g, ""),
              priceCurrency: "TRY",
              validFrom: PRICES_CHECKED,
              description: p.includes.join(", "),
              seller: { "@id": "https://fennixmedya.com/#organization" },
            })),
        }}
      />

      <section className="container-page pt-8 pb-12 md:pb-16">
        <Breadcrumbs items={[{ name: "Fiyatlar" }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <Reveal>
            <p className="font-heading font-semibold text-sm uppercase tracking-[0.25em] text-primary mb-4">
              Fiyatlar · {tarih} itibarıyla güncel
            </p>
            <h1 className="text-poster mb-6">
              <span className="block text-foreground">Aylık Üretim{" "}</span>
              <span className="block text-primary">{AYLIK.price}&apos;den</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-xl">
              İstanbul&apos;da işletmeler ve kişisel markalar için dikey sosyal medya videosu
              çekiyorum. Ayda iki çekim günü, sekiz video. Sosyal medya ve reklam yönetimini de
              istiyorsanız tam kapsam {TAM.price} bandında.
            </p>
            <dl className="mt-8 grid max-w-xl grid-cols-3 border-y border-border/40 py-5">
              {OZET_RAKAM.map((r) => (
                <div key={r.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-muted-foreground">{r.label}</dt>
                  <dd className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <WizardCta />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <PriceHeroWall />
          </Reveal>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.id}
              className={`card-surface p-6 md:p-8 ${p.featured ? "border-primary/40" : ""}`}
            >
              <h2 className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-3">
                {p.name}
              </h2>
              <p>
                <span className="font-heading text-4xl md:text-5xl font-bold text-foreground">
                  {p.price}
                </span>
                {p.unit && (
                  <span className="ml-2 text-sm font-body font-normal text-muted-foreground">
                    {p.unit}
                  </span>
                )}
              </p>
              <ul className="mt-6 space-y-2.5">
                {p.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground">
                    <Check className="w-4 h-4 text-primary mt-1 shrink-0" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              {p.note && <p className="mt-6 text-sm text-muted-foreground">{p.note}</p>}
            </div>
          ))}
        </div>
        <div className="container-page mt-8 space-y-1.5 text-sm text-muted-foreground">
          {pricingNotes.map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-page grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-display-2 text-foreground mb-4">Aylık Pakete Dahil</h2>
            <p className="mb-6 text-muted-foreground leading-relaxed">
              Video başına düşen {VIDEO_BASI} bunların hepsini kapsıyor. Başka tekliflerle
              karşılaştırırken neyin dahil olduğuna bakın.
            </p>
            <ul className="space-y-3">
              {DAHIL.map((d) => (
                <li key={d} className="flex items-start gap-3 text-foreground">
                  <Check className="w-4 h-4 text-primary mt-1.5 shrink-0" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-display-2 text-foreground mb-6">Dahil Olmayan</h2>
            <ul className="space-y-3">
              {DAHIL_DEGIL.map((d) => (
                <li key={d} className="flex items-start gap-3 text-muted-foreground">
                  <X className="w-4 h-4 mt-1.5 shrink-0" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted-foreground">
              Nasıl çalıştığımı adım adım{" "}
              <Link href="/hizmetler/sosyal-medya-video" className="text-primary hover:underline">
                sosyal medya video sayfasında
              </Link>{" "}
              anlattım; teklifleri karşılaştırırken sorulacak soruları{" "}
              <Link href="/blog/aylik-reels-cekimi-fiyati-neye-bakilir" className="text-primary hover:underline">
                bu yazıda
              </Link>{" "}
              topladım; teslim ettiğim işler{" "}
              <Link href="/portfolyo" className="text-primary hover:underline">
                portfolyoda
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="section-spacing bg-surface">
        <div className="container-page">
          <GoogleReviews className="" />
        </div>
      </section>

      <ServiceFaq faqs={FAQS} />

      <ServiceCta
        heading="Fiyat Tamam, Sıra Görüşmede"
        text="15 dakikalık görüşmede işinizi dinliyorum, hangi konuların video olacağını konuşuyoruz."
      />
    </div>
  );
}
