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
import TestimonialsStrip from "@/components/TestimonialsStrip";
import { packages } from "@/data/pricing";

/**
 * Koçlar ve eğitmenler sayfası — Semih'in onayıyla açıldı (3 Aralık 2026, "hepsini yap").
 * Yalnızca gerçek müşteriler (data/clients.ts) ve birebir müşteri sözü kullanılır;
 * koçluğa özel uydurma yöntem/sonuç yazılmaz.
 */
const AYLIK = packages.find((p) => p.id === "aylik")!;
const URL = "https://fennixmedya.com/hizmetler/sosyal-medya-video/koclar-ve-egitmenler";

const OZET = `Koçlar, eğitmenler ve danışmanlar için dikey sosyal medya videosu. Bildiğiniz şeyi kamera karşısında kendi sesinizle anlatmanız için metin, çekim ve kurgu tek elden. Ayda iki gün, sekiz video, ${AYLIK.price}.`;

export const metadata: Metadata = {
  title: { absolute: "Koçlar ve Eğitmenler için Sosyal Medya Videosu · İstanbul" },
  description: OZET,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: "Koçlar ve Eğitmenler için Sosyal Medya Videosu · İstanbul",
    description: OZET,
    siteName: "Semih Hasanoğlu · Fennix Medya",
    locale: "tr_TR",
  },
};

const STEPS = [
  {
    title: "Konular, size en çok sorulan sorulardan",
    body: "Danışanlarınızın, öğrencilerinizin size her hafta sorduğu soruları yazarız; her biri bir video olur. Kamera karşısında ezber değil, zaten her gün anlattığınız şeyi anlatırsınız.",
  },
  {
    title: "Metin önceden hazır",
    body: "Metni ben yazarım, isterseniz siz yazarsınız ya da ana konularınızdan birlikte kurarız. Sete ne söyleyeceğinizi bilerek gelirsiniz.",
  },
  {
    title: "Sette karşınızda bir dinleyici olur",
    body: "Dört yıl tiyatro oyunculuğu ve yaratıcı drama liderliği geçmişimi burada kullanırım: gerektiğinde karşınıza dinleyici, gerektiğinde danışan olarak geçerim. Kendi tonunuzu bulana kadar birlikte tekrar ederiz.",
  },
  {
    title: "Ertesi gün kurguya başlarım",
    body: "Videoları ay sonunu bekletip toplu atmam — bittikçe sırayla teslim ederim, paylaşım takviminiz boş kalmaz.",
  },
];

const FAQS: Faq[] = [
  {
    q: "Hangi koç ve eğitmenlerle çalıştınız?",
    a: "Storytelling eğitmeni Mukaddes Gün, şan eğitmeni Derya Kayaalp, matematik öğretmeni ve koç Bilal Şendir, duygusal beslenme uzmanı Melis Ulaş ve Sistemler.io kurucusu Berke Derelioğlu ile çalıştım. Mukaddes Gün ve Berke Derelioğlu'nun kendi sözleri bu sayfada.",
  },
  {
    q: "Kamera karşısında rahat değilim, yine de çekebilir miyiz?",
    a: "Evet, işimin asıl kısmı bu. Metin çekimden önce hazır olur; sette donduğunuz yerde devreye girer, kendi tonunuzu bulana kadar birlikte çalışırız.",
  },
  {
    q: "Çekim nerede oluyor?",
    a: "Ekipmanımla sizin mekânınıza geliyorum: ofis, stüdyo, ders verdiğiniz salon. Ayrı bir stüdyo kiralamanız gerekmez.",
  },
  {
    q: "Fiyatı ne kadar? Koçlar için ayrı paket var mı?",
    a: `Ayrı paket yok: aylık üretimin fiyatı ${AYLIK.price} — ayda iki çekim günü, sekiz video; metin, çekim, kurgu ve kamera önü koçluğu dahil. Her video için iki revizyon hakkınız var, fatura kesiyorum.`,
  },
  {
    q: "Ne zaman sonuç alırım?",
    a: "Bir ayda sonuç sözü vermiyorum. Sosyal medyada sonuç tek videoyla değil, düzenli üretimle geliyor; bu yüzden en az bir ay, aydan aya çalışıyoruz.",
  },
];

export default function KoclarEgitmenlerPage() {
  return (
    <div className="min-h-screen bg-background pt-header">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Koçlar ve eğitmenler için sosyal medya videosu",
          serviceType: "Video prodüksiyon",
          description: OZET,
          url: URL,
          audience: { "@type": "Audience", audienceType: "Koçlar, eğitmenler ve danışmanlar" },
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
        breadcrumb="Koçlar ve eğitmenler için"
        eyebrow="Koçlar, eğitmenler ve danışmanlar için · dikey video"
        title={[{ text: "Bildiğinizi" }, { text: "Kendi Sesinizle.", gold: true }]}
        intro={
          <>
            <p>
              Koçlar, eğitmenler ve danışmanlar için dikey video çekiyorum: danışanınızın sizinle
              tanışmadan önce sizi dinlediği kısa videolar.
            </p>
            <p>
              Konuları size en çok sorulan sorulardan çıkarırız. Siz anlatırsınız, ben çeker ve
              kurgularım; aradaki her adım bende.
            </p>
          </>
        }
        video={{
          src: "/videos/portfolyo/melis.mp4",
          poster: "/videos/portfolyo/melis.jpg",
          title: "Duygusal beslenme uzmanı Melis Ulaş için çekilen dikey video",
          vertical: true,
        }}
        videoCaption="Melis Ulaş"
      />
      <ServiceWorks
        eyebrow="Teslim edilen işler"
        heading="Koç ve Eğitmen İşleri"
        sub="Duygusal beslenme uzmanı Melis Ulaş ve Sistemler.io kurucusu Berke Derelioğlu için çektiğim videolar. Hepsini ben çektim, ben kurguladım."
        ids={["melis", "sistemler"]}
      />
      <ServiceSteps
        eyebrow="Bir çekim günü"
        heading="Nasıl İşliyor"
        steps={STEPS}
        note={
          <>
            Bu,{" "}
            <Link href="/hizmetler/sosyal-medya-video" className="text-primary hover:underline">
              sosyal medya video
            </Link>{" "}
            hizmetimin koç ve eğitmenler için uyarlanmış hali. Ritim ve fiyat aynı; tüm ayrıntılar{" "}
            <Link href="/fiyatlar" className="text-primary hover:underline">
              fiyatlar sayfasında
            </Link>
            . Konu arıyorsanız{" "}
            <Link href="/blog/kocluk-yapiyorum-instagramda-ne-paylasmaliyim" className="text-primary hover:underline">
              koçlar için 8 video fikrine
            </Link>{" "}
            bakın.
          </>
        }
      />
      <TestimonialsStrip />
      <ServicePrice
        packageId="aylik"
        heading="Koçlar için Fiyat Aynı"
        sub="Ayrı bir paket yok: aylık üretim, sekiz video, iki çekim günü."
      />
      <ServiceFaq faqs={FAQS} />
      <OtherServices currentServiceId="sosyal-medya-video" />
      <ServiceCta
        heading="Sizi Dinleyelim"
        text="15 dakikalık görüşmede hangi soruların video olacağını birlikte çıkarırız."
      />
    </div>
  );
}
