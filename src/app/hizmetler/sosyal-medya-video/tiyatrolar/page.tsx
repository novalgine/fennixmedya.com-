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
 * Tiyatrolar sayfası — Semih'in isteğiyle açıldı (14 Aralık 2026: "Afife'nin işini yapıyorum,
 * tiyatrolara içerik tarafında da bunu promote edebiliriz").
 * Yalnızca gerçek işler kullanılır: Afife (Ocak 2026'dan beri sürüyor; 3. sezon teaser'ı,
 * turne, Harbiye), Bovary (Atopos Tiyatro, Aralık 2026, iki video), Pürtelaş
 * Tiyatrosu (PSM Atölye, Aralık 2026; Zorlu PSM müşteri değil, mekân) ve Zuhal (Edinburgh'a
 * katılmaya hak kazanan oyun, teaser). Bilet satışı,
 * doluluk ya da izlenme sonucu yazılmaz — elde ölçülmüş sonuç yok.
 */
const AYLIK = packages.find((p) => p.id === "aylik")!;
const URL = "https://fennixmedya.com/hizmetler/sosyal-medya-video/tiyatrolar";

const OZET = `Tiyatro oyunları ve topluluklar için dikey sosyal medya videosu: sezon teaser'ı, turne ve sahne duyurusu, oyuncu videoları. Afife, Bovary ve Zuhal oyunları ile Pürtelaş Tiyatro için çektim. Sezon boyunca aylık ${AYLIK.price} ya da tek seferlik.`;

const TITLE = "Tiyatro Oyunları için Teaser ve Sosyal Medya Videosu · İstanbul";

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
    title: "Önce oyunun takvimi",
    body: "Sezon açılışı, turne şehirleri, yeni sahne, festival. Hangi tarihten önce hangi videonun yayında olması gerektiğini birlikte çıkarırız; çekim günlerini oyunun takvimine göre koyarız.",
  },
  {
    title: "Metin ve kadraj önceden hazır",
    body: "Teaser'da hangi sahneden hangi cümlenin gireceğini, oyuncuların kameraya ne söyleyeceğini çekimden önce yazarım. Sette vakit, oyunun ritmini bozmadan kullanılır.",
  },
  {
    title: "Sahneden kameraya",
    body: "Dört yıl tiyatroda oyunculuk ve yönetmenlik yaptım. Sahnede işleyen büyüklüğün dikey kadrajda nasıl okunduğunu bilirim; oyuncularla aynı dili konuşuruz.",
  },
  {
    title: "Ertesi gün kurguya başlarım",
    body: "Videolar ay sonunu beklemez, bittikçe sırayla gelir. Turne ve sezon duyuruları tarihinden önce elinizde olur.",
  },
];

const FAQS: Faq[] = [
  {
    q: "Hangi tiyatro işlerini yaptınız?",
    a: "Afife oyunu için Ocak 2026'dan beri çekiyorum: üçüncü sezon teaser'ı, turne tanıtımı, Harbiye sahnesi duyurusu ve turne videoları. Atopos Tiyatro'nun Bovary oyunu için iki tanıtım videosu çektim; her ikisi de farklı temsil tarihleri için ayrı versiyonlarla teslim edildi. Pürtelaş Tiyatro için Zorlu PSM'de, PSM Atölye'nin 6. dönem açılışını çektim. Edinburgh Festivali'ne katılmaya hak kazanan Zuhal oyunu için de teaser çektim. Hepsi bu sayfada ve portfolyoda.",
  },
  {
    q: "Tiyatroyla ne ilginiz var?",
    a: "Dört yıl tiyatroda çalıştım: ilk üç yıl oyunculuk, son yıl yönetmenlik. Sertifikalı yaratıcı drama lideriyim. Video işine sinema eğitimiyle, kamera önü yönlendirmeye tiyatrodan geldim.",
  },
  {
    q: "Tek bir oyun için teaser çekiyor musunuz, yoksa aylık mı çalışıyorsunuz?",
    a: `İkisi de olur. Sezon boyunca düzenli video istiyorsanız aylık üretimin fiyatı ${AYLIK.price}: ayda iki çekim günü, sekiz video. Tek bir teaser ya da turne duyurusu için tek seferlik çalışırım; kapsamı görüşmede netleştirip fiyatı söylerim.`,
  },
  {
    q: "Çekim nerede oluyor?",
    a: "Ekipmanımla sahneye, salona ya da prova yerinize gelirim. Turne şehirlerinde de çekebilirim; İstanbul dışında yol ve konaklama sizin tarafınızda.",
  },
  {
    q: "Bilet satışını artıracağını garanti ediyor musunuz?",
    a: "Hayır, böyle bir söz vermiyorum. Yaptığım iş oyununuzu doğru ve tarihinde anlatan videolar: ne çekildiği, kimin oynadığı, nerede ve ne zaman sahnelendiği.",
  },
  {
    q: "Fatura ve kullanım hakkı nasıl?",
    a: "Şirketim üzerinden fatura kesiyorum. Teslim ettiğim videoların kullanım hakkı sizde; her video için iki revizyon hakkınız var.",
  },
];

export default function TiyatrolarPage() {
  return (
    <div className="min-h-screen bg-background pt-header">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Tiyatro oyunları için sosyal medya videosu",
          serviceType: "Video prodüksiyon",
          description: OZET,
          url: URL,
          audience: { "@type": "Audience", audienceType: "Tiyatro oyunları ve topluluklar" },
          areaServed: { "@type": "City", name: "İstanbul" },
          provider: { "@id": "https://fennixmedya.com/#organization" },
          offers: {
            "@type": "Offer",
            price: AYLIK.price.replace(/[^0-9]/g, ""),
            priceCurrency: "TRY",
            description: "Aylık üretim: ayda 8 video, 2 çekim günü",
          },
        }}
      />
      <ServiceHero
        breadcrumb="Tiyatrolar için"
        eyebrow="Tiyatro oyunları ve topluluklar için · dikey video"
        title={[{ text: "Perde Açılmadan" }, { text: "Önce Ekranda.", gold: true }]}
        intro={
          <>
            <p>
              Tiyatro oyunları için dikey video çekiyorum: sezon teaser&apos;ı, turne ve yeni sahne
              duyurusu, oyuncuların kameraya konuştuğu kısa videolar.
            </p>
            <p>
              Afife oyunu için Ocak 2026&apos;dan beri çekiyorum. Sahneyi içeriden bilirim: dört yıl
              tiyatroda oyunculuk ve yönetmenlik yaptım. Metni yazan, çeken ve kurgulayan aynı kişi.
            </p>
          </>
        }
        video={{
          src: "/videos/portfolyo/afife-3sezon.mp4",
          poster: "/videos/portfolyo/afife-3sezon.jpg",
          title: "Afife tiyatro oyununun üçüncü sezonu için çekilen dikey teaser",
          vertical: true,
        }}
        videoCaption="Afife · 3. sezon"
      />
      <ServiceWorks
        eyebrow="Teslim edilen işler"
        heading="Tiyatro İşleri"
        sub="Afife oyununun sezon, turne ve Harbiye videoları; Atopos Tiyatro'nun Bovary oyununun iki tanıtım videosu; Pürtelaş Tiyatro için PSM Atölye videosu; Edinburgh Festivali'ne katılmaya hak kazanan Zuhal oyununun teaser'ı. Hepsini ben çektim, ben kurguladım."
        ids={["afife-3sezon", "afife-turne", "bovary-1", "bovary-2", "purtelas-psm", "afife-harbiye", "afife", "zuhal"]}
      />
      <ServiceSteps
        eyebrow="Bir sezon boyunca"
        heading="Nasıl İşliyor"
        steps={STEPS}
        note={
          <>
            Bu,{" "}
            <Link href="/hizmetler/sosyal-medya-video" className="text-primary hover:underline">
              sosyal medya video
            </Link>{" "}
            hizmetimin tiyatrolar için uyarlanmış hali. Aylık ritim ve fiyat aynı; tüm ayrıntılar{" "}
            <Link href="/fiyatlar" className="text-primary hover:underline">
              fiyatlar sayfasında
            </Link>
            . Takvimi kurarken{" "}
            <Link href="/blog/tiyatro-oyunu-teaser-ne-zaman-cekilmeli" className="text-primary hover:underline">
              teaser ne zaman çekilmeli
            </Link>{" "}
            yazısına bakın.
          </>
        }
      />
      <ServicePrice
        packageId="aylik"
        heading="Sezon Boyunca Aylık"
        sub="Ayrı bir paket yok: aylık üretim, sekiz video, iki çekim günü. Tek bir teaser için tek seferlik de çalışırım."
      />
      <ServiceFaq faqs={FAQS} />
      <OtherServices currentServiceId="sosyal-medya-video" />
      <ServiceCta
        heading="Sıradaki Sezon"
        text="15 dakikalık görüşmede oyununuzun takvimini konuşuruz, hangi videonun ne zaman yayında olması gerektiğini birlikte çıkarırız."
      />
    </div>
  );
}
