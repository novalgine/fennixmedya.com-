import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ServiceHero from "@/components/ServiceHero";
import ServiceWorks from "@/components/ServiceWorks";
import ServiceSteps from "@/components/ServiceSteps";
import ServicePrice from "@/components/ServicePrice";
import ServiceFaq, { type Faq } from "@/components/ServiceFaq";
import ServiceCta from "@/components/ServiceCta";
import OtherServices from "@/components/OtherServices";
import { packages } from "@/data/pricing";

/**
 * Butik markalar sayfası (29 Aralık 2026, Semih'in onayıyla).
 * Yalnızca portfolyodaki işler kullanılır: Vavelya Home, Herwish Home, MK Fashion, Boogold.
 * Satış, sipariş ya da izlenme sonucu yazılmaz — elde ölçülmüş sonuç yok.
 */
const AYLIK = packages.find((p) => p.id === "aylik")!;
const URL = "https://fennixmedya.com/hizmetler/sosyal-medya-video/butik-markalar";

const OZET = `İstanbul'da butik markalar için dikey ürün videosu ve Reels: ev tekstili, çanta, deri giyim, takı. Vavelya Home, Herwish Home, MK Fashion ve Boogold için çektim. Metin, çekim ve kurgu bende; aylık ${AYLIK.price}'den.`;

const TITLE = "Butik Markalar için Ürün Videosu ve Reels · İstanbul";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: OZET,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: OZET,
    siteName: "Semih Hasanoğlu · Fennix Medya",
    locale: "tr_TR",
  },
};

const STEPS = [
  {
    title: "Önce hangi ürün, hangi soru",
    body: "Bu ay hangi ürünleri öne çıkaracağınızı ve müşterinizin en çok ne sorduğunu konuşuruz: kumaşı, ölçüsü, nasıl kullanıldığı. Videoların konusu oradan çıkar.",
  },
  {
    title: "Metin çekimden önce hazır",
    body: "Ürünü siz mi anlatacaksınız, yoksa görüntü ve yazı mı taşıyacak, baştan belli olur. Metni ben yazarım; ürünü benden iyi bilirsiniz, birlikte düzeltiriz.",
  },
  {
    title: "Ürün elde, kullanılırken çekilir",
    body: "Ekipmanımla dükkânınıza, atölyenize ya da ürünün durduğu yere gelirim. Doku ve detay yakın çekimle, ürünün kendisi kullanılırken görünür.",
  },
  {
    title: "Ertesi gün kurguya başlarım",
    body: "Videolar ay sonunu beklemez, bittikçe sırayla gelir. Yeni koleksiyonun tarihi varsa çekim gününü ona göre koyarız.",
  },
];

const FAQS: Faq[] = [
  {
    q: "Hangi butik markalarla çalıştınız?",
    a: "Vavelya Home için masa örtüsü koleksiyonlarını ve ev tekstili ürünlerini, Herwish Home için çanta tanıtım videolarını, MK Fashion için deri palto ve deri ceket videolarını, Boogold Kuyumculuk için altın takı tanıtım videosunu çektim. Hepsi bu sayfada ve portfolyoda.",
  },
  {
    q: "Kamera karşısına geçmek zorunda mıyım?",
    a: "Hayır. Ürünün kendisini gösteren, yazı ve görüntüyle ilerleyen videolar da çekiyorum. Kendiniz anlatmak isterseniz sette yanınızdayım: dört yıl tiyatroda çalıştım, kamera karşısında rahatlamanıza yardım ederim.",
  },
  {
    q: "Yabancı müşteriye satıyorum, başka dilde video olur mu?",
    a: "MK Fashion'ın videoları Rusça: Medine Kaya ürünü Rusça anlatıyor, Rusça altyazı ve hareketli yazılar var. Başka bir dil için ihtiyacınızı görüşmede konuşalım.",
  },
  {
    q: "Fiyat ne kadar?",
    a: `Aylık üretim ${AYLIK.price}'den başlıyor: ayda iki çekim günü, sekiz video; metin, çekim, kurgu ve kamera önü koçluğu dahil. Tek bir koleksiyon ya da lansman için tek seferlik de çalışırım; kapsamı görüşmede netleştirip fiyatı söylerim.`,
  },
  {
    q: "Videoları reklamda kullanabilir miyim?",
    a: "Evet. Teslim ettiğim videoların kullanım hakkı sizde; sitenizde, mağazanızda ve reklamlarınızda kullanabilirsiniz. Reklam yönetimini de üstlenmemi isterseniz o ayrı bir paket.",
  },
  {
    q: "Satışları artıracağını garanti ediyor musunuz?",
    a: "Hayır, böyle bir söz vermiyorum. Yaptığım iş, ürününüzü olduğu gibi ve düzenli gösteren videolar. Sosyal medyada sonuç tek videoyla değil, düzenli üretimle geliyor.",
  },
  {
    q: "Fatura ve revizyon nasıl?",
    a: "Şirketim üzerinden fatura kesiyorum. Her video için iki revizyon hakkınız var.",
  },
];

export default function ButikMarkalarPage() {
  return (
    <div className="min-h-screen bg-background pt-header">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Butik markalar için sosyal medya videosu",
          serviceType: "Video prodüksiyon",
          description: OZET,
          url: URL,
          audience: { "@type": "Audience", audienceType: "Butik markalar ve küçük üreticiler" },
          areaServed: { "@type": "City", name: "İstanbul" },
          provider: { "@id": "https://fennixmedya.com/#organization" },
          offers: {
            "@type": "Offer",
            price: AYLIK.price.replace(/[^0-9]/g, ""),
            priceCurrency: "TRY",
            description: "Aylık üretim başlangıç fiyatı: ayda 8 video, 2 çekim günü",
          },
        }}
      />
      <ServiceHero
        breadcrumb="Butik markalar için"
        eyebrow="Butik markalar için · dikey video"
        title={[{ text: "Ürününüzü" }, { text: "Elinize Alın.", gold: true }]}
        intro={
          <>
            <p>
              İstanbul&apos;da butik markalar için dikey ürün videosu çekiyorum: ev tekstili, çanta,
              deri giyim, takı. Metni yazan, çeken ve kurgulayan aynı kişi.
            </p>
            <p>
              Aylık üretim {AYLIK.price}&apos;den başlıyor: ayda iki çekim günü, sekiz video. Ürünü
              siz de anlatabilirsiniz, yalnızca görüntüyle de gidebiliriz.
            </p>
          </>
        }
        video={{
          src: "/videos/portfolyo/herwish-1.mp4",
          poster: "/videos/portfolyo/herwish-1.jpg",
          title: "Herwish Home için çekilen dikey çanta tanıtım videosu",
          vertical: true,
        }}
        videoCaption="Herwish Home"
      />
      <ServiceWorks
        eyebrow="Teslim edilen işler"
        heading="Butik Marka İşleri"
        sub="Vavelya Home'un masa örtüsü koleksiyonları, Herwish Home'un çantaları, MK Fashion'ın Rusça deri giyim videoları ve Boogold'un altın takıları. Hepsini ben çektim, ben kurguladım."
        ids={["mkfashion-palto", "vavelya-2", "herwish-birkin", "boogold", "vavelya-karpuz", "mkfashion-ceket", "vavelya-cilek", "vavelya-limon"]}
      />
      <ServiceSteps
        eyebrow="Bir çekim ayı"
        heading="Nasıl İşliyor"
        steps={STEPS}
        note={
          <>
            Bu,{" "}
            <Link href="/hizmetler/sosyal-medya-video" className="text-primary hover:underline">
              sosyal medya video
            </Link>{" "}
            hizmetimin butik markalar için uyarlanmış hali. Aylık ritim ve fiyat aynı; tüm ayrıntılar{" "}
            <Link href="/fiyatlar" className="text-primary hover:underline">
              fiyatlar sayfasında
            </Link>
            .
          </>
        }
      />
      <ServicePrice
        packageId="aylik"
        heading="Aylık Ne Kadar?"
        sub="Ayrı bir paket yok: aylık üretim, sekiz video, iki çekim günü. Tek bir koleksiyon için tek seferlik de çalışırım."
      />
      <ServiceFaq faqs={FAQS} />
      <OtherServices currentServiceId="sosyal-medya-video" />
      <ServiceCta
        heading="Sıradaki Ürün"
        text="15 dakikalık görüşmede ürünlerinizi konuşuruz, hangisinden başlayacağımızı birlikte seçeriz."
      />
    </div>
  );
}
