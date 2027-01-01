import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ServiceHero from "@/components/ServiceHero";
import ServiceSteps from "@/components/ServiceSteps";
import ServiceFaq, { type Faq } from "@/components/ServiceFaq";
import ServiceCta from "@/components/ServiceCta";
import OtherServices from "@/components/OtherServices";
import SectorLinks from "@/components/SectorLinks";
import ServiceWorks from "@/components/ServiceWorks";
import ServicePrice from "@/components/ServicePrice";
import TestimonialsStrip from "@/components/TestimonialsStrip";
import { packages, PRICES_CHECKED } from "@/data/pricing";

// Fiyat tek kaynaktan: data/pricing.ts
const AYLIK = packages.find((p) => p.id === "aylik")!;

const OZET =
  `İstanbul'da Reels ve dikey video prodüksiyonu: Instagram Reels, TikTok ve YouTube Shorts için metin, çekim ve kurgu tek elden. Bir çekim gününde dört video, ayda iki çekim günü, sekiz video. Aylık ${AYLIK.price}.`;

const TITLE = `İstanbul Reels ve Sosyal Medya Video Çekimi · ${AYLIK.price}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: OZET,
  alternates: { canonical: "https://fennixmedya.com/hizmetler/sosyal-medya-video" },
  openGraph: {
    type: "website",
    url: "https://fennixmedya.com/hizmetler/sosyal-medya-video",
    title: TITLE,
    description: OZET,
    siteName: "Semih Hasanoğlu · Fennix Medya",
    locale: "tr_TR",
  },
};

const STEPS = [
  {
    title: "Önce metin, sonra kamera",
    body: "Sete \"bugün ne çeksek\" diye gitmem. Metinleri ben yazarım; isterseniz siz yazarsınız ya da birlikte kurarız. Çekim günü geldiğinde ne söyleyeceğiniz bellidir.",
  },
  {
    title: "Ayda iki çekim günü",
    body: "Çekimler genelde öğleden sonra olur. Bir günde hedefim dört video; günün akışına göre üç ile beş arasında değişir.",
  },
  {
    title: "Kamera önünde yalnız değilsiniz",
    body: "Takıldığınızda birlikte yeniden deneriz. Oyunculuk ve yönetmenlik geçmişim tam da bunun için: kendi tonunuzu bulana kadar yanınızdayım.",
  },
  {
    title: "Ertesi gün kurguya başlarım",
    body: "Videoları bittikçe sırayla gönderirim. Ay sonunu beklemezsiniz, paylaşım takviminiz boş kalmaz.",
  },
];

const FAQS: Faq[] = [
  {
    q: "Sosyal medya video çekimi ne kadar tutuyor?",
    a: `Aylık üretim ${AYLIK.price}: iki çekim günü, sekiz video. Metin, çekim, kurgu ve kamera önü koçluğu dahil. Ödemeyi ilk çekim gününün sonunda, ayın tamamı için alıyorum.`,
  },
  {
    q: "En az ne kadar süre çalışıyoruz? Sözleşme var mı?",
    a: "En az bir ay. Tek çekim günü satmıyorum, çünkü sosyal medyada sonuç düzenli üretimle geliyor. Yıllık sözleşme yok, aydan aya devam ederiz.",
  },
  {
    q: "Kamera karşısında rahat değilim, yine de çekebilir miyiz?",
    a: "Evet, işimin asıl kısmı bu. Dört yıl tiyatro oyunculuğu yaptım, yaratıcı drama lideriyim. Ne söyleyeceğinizi bilerek gelirsiniz; takıldığınız yerde durur, kendi tonunuzu bulana kadar birlikte tekrar ederiz.",
  },
  {
    q: "Ajans mısınız? Sete kim geliyor?",
    a: "Ajans değilim. Metni yazan, sete gelip çeken ve kurgulayan aynı kişi. Görüşmede kiminle konuştuysanız çekim günü de onunla karşılaşırsınız.",
  },
  {
    q: "Hangi sektörlerle çalıştınız?",
    a: "Kafe, veteriner kliniği, diş hekimi, beslenme uzmanı, şan eğitmeni, matematik koçu, storytelling eğitmeni, spor kulübü, kuyumcu, çanta, ev tekstili ve içecek markaları, tiyatro oyunları. Tek bir sektöre bağlı değilim; işlerin tamamı portfolyoda.",
  },
  {
    q: "Videoyu beğenmezsem ne oluyor? Revizyon hakkım var mı?",
    a: "Her video için iki revizyon hakkınız var: kurgu, ritim, renk, altyazı. Videolar bittikçe geldiği için ilkinde söylediğinizi sonrakilerde de uygularım.",
  },
  {
    q: "Fatura kesiyor musunuz? Videoların kullanım hakkı kimde?",
    a: "Evet, şirketim üzerinden fatura kesiyorum. Videoların kullanım hakkı sizde: hesaplarınızda, reklamlarınızda ve sitenizde dilediğiniz gibi kullanırsınız.",
  },
  {
    q: "İstanbul dışına geliyor musunuz?",
    a: "Evet. Diş hekimi Ayzıt Umay için üç ay boyunca Ankara'ya gidip geldim. Yol ve konaklama sizin tarafınızda; Marmara ve yakın iller rahat, daha uzağı için önce konuşuruz.",
  },
  {
    q: "Ham görüntüleri de teslim ediyor musunuz?",
    a: "İsterseniz Drive'a yüklerim. Log formatında çektiğim için ham görüntü soluk ve düz görünür, renk düzeltmesi bilen birinin kurgulaması gerekir. Teslim ettiğim videolar ise paylaşıma hazır gelir.",
  },
  {
    q: "Hangi platformlara uygun çekiyorsunuz, hangi ekipmanla?",
    a: "Dikey 9:16 çekiyorum; aynı video Instagram Reels, TikTok, YouTube Shorts ve LinkedIn'de kullanılır. Ekipmanım Sony FX30, Tamron 17-70mm, DJI RS4 gimbal, tripod ve Rode Wireless GO II mikrofon. Drone pakete dahil değil, gerekirse günlük ayrı kalem.",
  },
  {
    q: "Kapak görseli veya grafik tasarım yapıyor musunuz?",
    a: "Hayır. İhtiyacınız olursa güvendiğim isimlere yönlendirir, süreci sizin adınıza takip ederim.",
  },
];

export default function SosyalMedyaVideoPage() {
  return (
    <div className="min-h-screen bg-background pt-header">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Sosyal medya video prodüksiyonu",
          serviceType: "Video prodüksiyon",
          description: OZET,
          url: "https://fennixmedya.com/hizmetler/sosyal-medya-video",
          areaServed: { "@type": "City", name: "İstanbul" },
          provider: { "@id": "https://fennixmedya.com/#organization" },
          offers: {
            "@type": "Offer",
            price: AYLIK.price.replace(/[^0-9]/g, ""),
            priceCurrency: "TRY",
            description: "Aylık üretim: ayda 8 video, 2 çekim günü",
            validFrom: PRICES_CHECKED,
          },
        }}
      />

      <ServiceHero
        breadcrumb="Sosyal Medya Videosu"
        eyebrow="Sosyal medya video çekimi · İstanbul"
        title={[{ text: "Ayda İki Gün" }, { text: "Sekiz Video", gold: true }]}
        intro={
          <>
            <p>
              İstanbul&apos;da işletmeler ve kişisel markalar için Reels, TikTok ve Shorts&apos;a dikey
              video çekiyorum. Metni yazıyorum, çekiyorum, kurguluyorum.
            </p>
            <p>
              Sizden istediğim tek şey, belirlediğimiz gün ve saatte sette olmak.
            </p>
            <p>
              Aylık üretim {AYLIK.price}: iki çekim günü, sekiz video.{" "}
              <Link href="/fiyatlar" className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">
                Fiyata neler dahil?
              </Link>
            </p>
          </>
        }
        video={{
          src: "/videos/portfolyo/umay.mp4",
          poster: "/videos/portfolyo/umay.jpg",
          title: "Diş Hekimi Ayzıt Umay için çekilen dikey video",
          vertical: true,
        }}
        videoCaption="Dt. Ayzıt Umay"
      />

      <ServiceWorks
        eyebrow="Teslim edilen işler"
        heading="Kimlerle Çalıştım"
        sub="Hepsini ben çektim, ben kurguladım."
        ids={["zakofi-1", "vethouse-eylul", "uyaran-yuzme", "herwish-1", "umay", "melis", "boogold", "vavelya-2", "buzdagi", "afife-3sezon", "zuhal", "vethouse-koray"]}
      />
      <SectorLinks detailed className="bg-surface" />
      <ServiceSteps
        eyebrow="Bir çekim günü"
        heading="Nasıl İşliyor"
        steps={STEPS}
        note={
          <>
            Ne anlatacağınızı bilmiyorsanız{" "}
            <Link href="/blog/videoda-ne-anlatacagim" className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">
              ilk sekiz video için konu listesine
            </Link>{" "}
            bakın. Tek seferlik bir video istiyorsanız onu da konuşabiliriz, kapsamına göre
            fiyatlandırıyorum.
          </>
        }
      />

      <ServicePrice
        packageId="aylik"
        heading="Aylık Üretim Ne Kadar?"
        sub="Görüşmeden önce bilin diye burada."
      />
      <TestimonialsStrip />
      <ServiceFaq faqs={FAQS} />

      <OtherServices currentServiceId="sosyal-medya-video" />

      <ServiceCta
        heading="Sıradaki Çekim Günü"
        text="15 dakikalık görüşmede markanızı dinliyorum, hangi konuların işe yarayacağını konuşuyoruz."
      />
    </div>
  );
}
