import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import PriceHeroWall from "@/components/PriceHeroWall";
import GoogleReviews from "@/components/GoogleReviews";
import WizardCta from "@/components/WizardCta";
import ServiceFaq, { type Faq } from "@/components/ServiceFaq";
import ServiceCta from "@/components/ServiceCta";
import { packages, PRICES_CHECKED } from "@/data/pricing";

/**
 * Fiyat sayfası (2 Aralık 2026, GEO raporu): yapay zekâ asistanları "fiyatı ne kadar" sorusunda
 * fiyatını ayrı ve açık bir sayfada yazan siteleri kaynak gösteriyor. Rakamlar tek kaynaktan
 * (data/pricing.ts) gelir; bu sayfada yeni rakam uydurulmaz.
 */
const AYLIK = packages.find((p) => p.id === "aylik")!;
const TAM = packages.find((p) => p.id === "tam")!;
const URL = "https://fennixmedya.com/fiyatlar";

const OZET = `Video çekim fiyatları: aylık sosyal medya video üretimi ${AYLIK.price} (ayda 8 dikey video, 2 çekim günü). Sosyal medya ve Meta reklam yönetimi dahil tam kapsam ${TAM.price}. Ne dahil, ne dahil değil, ödeme, fatura ve revizyon.`;

export const metadata: Metadata = {
  title: { absolute: `Fiyatlar · Aylık Sosyal Medya Video Paketi ${AYLIK.price}` },
  description: OZET,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: `Fiyatlar · Aylık Sosyal Medya Video Paketi ${AYLIK.price}`,
    description: OZET,
    siteName: "Semih Hasanoğlu · Fennix Medya",
    locale: "tr_TR",
  },
};

const GUVENCE = [
  "Yıllık sözleşme yok, aydan aya",
  "Ödeme ilk çekim gününün sonunda",
  "Her video için iki revizyon",
  "Kullanım hakkı sizde",
];

/** true = dahil, false = dahil değil, metin = miktar. Sıra: Aylık Üretim, Tam Kapsam. */
type Deger = boolean | string;
const SATIRLAR: { ad: string; not?: string; aylik: Deger; tam: Deger }[] = [
  { ad: "Dikey video", not: "Reels, TikTok, Shorts", aylik: "Ayda 8", tam: "Ayda 8" },
  { ad: "Çekim günü", aylik: "Ayda 2", tam: "Ayda 2" },
  {
    ad: "Metin",
    not: "Ben yazarım, isterseniz siz yazarsınız ya da birlikte kurarız",
    aylik: true,
    tam: true,
  },
  {
    ad: "Kamera önü koçluğu",
    not: "Sette donduğunuz yerde birlikte çalışırız",
    aylik: true,
    tam: true,
  },
  {
    ad: "Çekim ekipmanı",
    not: "Sony FX30, Tamron 17-70mm, DJI RS4 gimbal, Rode Wireless GO II",
    aylik: true,
    tam: true,
  },
  {
    ad: "Kurgu, renk ve altyazı",
    not: "Kurgu ertesi gün başlar, videolar bittikçe gelir",
    aylik: true,
    tam: true,
  },
  { ad: "Revizyon", aylik: "Her videoda 2", tam: "Her videoda 2" },
  { ad: "Sosyal medya yönetimi", aylik: false, tam: true },
  { ad: "Meta reklam yönetimi", not: "Reklam harcaması hariç", aylik: false, tam: true },
];

const AYRICA = [
  { ad: "Reklam harcaması", durum: "Meta'ya ödenen tutar ayrıdır, ne kadar olacağına siz karar verirsiniz." },
  { ad: "Drone çekimi", durum: "Gerekirse eklenir, günlük ayrı fiyatlanır." },
  { ad: "İstanbul dışı çekim", durum: "Yol ve konaklama size ait." },
  {
    ad: "Grafik tasarım ve statik görsel",
    durum: "Yapmıyorum, güvendiğim isimlere yönlendiririm.",
  },
];

function Hucre({ d }: { d: Deger }) {
  if (typeof d === "string") return <span className="font-medium text-foreground">{d}</span>;
  return d ? (
    <>
      <Check className="inline w-5 h-5 text-primary" aria-hidden />
      <span className="sr-only">Dahil</span>
    </>
  ) : (
    <>
      <Minus className="inline w-5 h-5 text-muted-foreground/50" aria-hidden />
      <span className="sr-only">Dahil değil</span>
    </>
  );
}

const FAQS: Faq[] = [
  {
    q: "Aylık sosyal medya video paketi ne kadar?",
    a: `Aylık üretimin fiyatı ${AYLIK.price}: ayda iki çekim günü, sekiz dikey video; metin, çekim, kurgu ve kamera önü koçluğu dahil. Sosyal medya yönetimi ve Meta reklam yönetimini de istiyorsanız tam kapsam ${TAM.price}.`,
  },
  {
    q: "Aylık pakete neler dahil?",
    a: "Metnin yazılması, iki çekim günü, sette kamera önü koçluğu, kurgu, renk ve altyazı, her video için iki revizyon ve videoların kullanım hakkı. Başka tekliflerle karşılaştırırken metni kimin yazdığını, kaç çekim günü olduğunu ve kaç revizyon hakkı verildiğini sorun.",
  },
  {
    q: "Reklam harcaması tam kapsam fiyatına dahil mi?",
    a: `Hayır. ${TAM.price} reklamların yönetimini kapsıyor; Meta'ya ödenen reklam harcaması ayrı. Ne kadar harcanacağına siz karar verirsiniz.`,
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

      {/* Paketler ilk ekranda: ziyaretçi fiyatı aramadan görür */}
      <section className="container-page pt-8 pb-16 md:pb-20">
        <Breadcrumbs items={[{ name: "Fiyatlar" }]} />
        <header className="mt-6 mb-8 md:mb-10">
          <h1 className="text-display-2 text-foreground mb-3">Video Çekim Fiyatları</h1>
          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl">
            İstanbul&apos;da işletmeler ve kişisel markalar için dikey sosyal medya videosu
            çekiyorum. Aylık çalışma için iki paket var; tek seferlik işler kapsamına göre.
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-3">
          {packages.map((p) => (
            <div
              key={p.id}
              className={`flex flex-col rounded-2xl border p-6 md:p-8 ${
                p.featured ? "border-primary/60 bg-primary/[0.06]" : "border-border/50 bg-card"
              }`}
            >
              <h2 className="font-heading text-xl font-bold uppercase text-foreground">{p.name}</h2>
              <p className="mt-2 text-muted-foreground lg:min-h-[3rem]">{p.desc}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-heading text-5xl font-bold text-foreground whitespace-nowrap">
                  {p.price}
                </span>
                {p.unit && <span className="text-muted-foreground">{p.unit}</span>}
              </p>
              <WizardCta
                text="Görüşme Ayarla"
                paketId={p.id}
                size="md"
                variant={p.featured ? "primary" : "secondary"}
                className="mt-6 h-12 w-full"
              />
              <ul className="mt-6 pt-6 border-t border-border/40 space-y-2.5">
                {p.includes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-foreground/90">
                    <Check className="w-4 h-4 text-primary mt-1 shrink-0" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              {p.note && <p className="mt-6 text-sm text-muted-foreground">{p.note}</p>}
            </div>
          ))}
        </div>

        <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-4 text-sm text-muted-foreground">
          {GUVENCE.map((g) => (
            <li key={g} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden />
              {g}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-spacing bg-surface">
        <div className="container-page">
          <h2 className="text-display-2 text-foreground mb-8">Teslim Ettiğim İşler</h2>
          <PriceHeroWall />
        </div>
      </section>

      <section className="section-spacing bg-background">
        <div className="container-page">
          <h2 className="text-display-2 text-foreground mb-8">Paketleri Karşılaştırın</h2>
          <table className="w-full table-fixed text-left">
            <colgroup>
              <col className="w-[44%] md:w-1/2" />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr className="border-b border-border/60 align-bottom">
                <th scope="col" className="py-4 pr-3">
                  <span className="sr-only">Hizmet</span>
                </th>
                {[AYLIK, TAM].map((p) => (
                  <th key={p.id} scope="col" className="py-4 px-1 md:px-4 text-center">
                    <span className="block font-heading text-base md:text-xl font-bold uppercase text-foreground">
                      {p.name}
                    </span>
                    <span className="block mt-1 text-[13px] md:text-base font-normal text-primary whitespace-nowrap">
                      {p.price} {p.unit}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SATIRLAR.map((r) => (
                <tr key={r.ad} className="border-b border-border/40">
                  <th scope="row" className="py-4 pr-3 font-normal">
                    <span className="block font-medium text-foreground">{r.ad}</span>
                    {r.not && (
                      <span className="block mt-0.5 text-sm text-muted-foreground">{r.not}</span>
                    )}
                  </th>
                  <td className="py-4 px-1 md:px-4 text-center text-sm md:text-base">
                    <Hucre d={r.aylik} />
                  </td>
                  <td className="py-4 px-1 md:px-4 text-center text-sm md:text-base">
                    <Hucre d={r.tam} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3 className="mt-14 mb-5 font-heading text-2xl font-bold text-foreground">
            Pakete Dahil Olmayanlar
          </h3>
          <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AYRICA.map((x) => (
              <div key={x.ad} className="border-t border-border/60 pt-4">
                <dt className="font-medium text-foreground">{x.ad}</dt>
                <dd className="mt-1 text-muted-foreground">{x.durum}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-muted-foreground max-w-3xl">
            Nasıl çalıştığımı{" "}
            <Link href="/hizmetler/sosyal-medya-video" className="text-primary hover:underline">
              sosyal medya video sayfasında
            </Link>{" "}
            anlattım. Teklif karşılaştırırken sorulacak sorular{" "}
            <Link
              href="/blog/aylik-reels-cekimi-fiyati-neye-bakilir"
              className="text-primary hover:underline"
            >
              bu yazıda
            </Link>
            . Fiyatlar {tarih} itibarıyla güncel.
          </p>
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
