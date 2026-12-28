import type { Metadata } from "next";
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
  `İstanbul'da Reels ve dikey video prodüksiyonu: Instagram Reels, TikTok ve YouTube Shorts için metin, çekim ve kurgu tek elden. Bir çekim gününde dört video, ayda iki çekim günü, sekiz video. Aylık ${AYLIK.price}'den başlar.`;

const TITLE = `İstanbul Reels ve Sosyal Medya Video Çekimi · ${AYLIK.price}'den`;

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
    body: "Sete \"bugün ne çeksek\" diye gitmem. Markanızı tanıyıp metinleri ben yazarım; siz kendi sektörünüzü benden iyi bildiğiniz için isterseniz siz yazarsınız, ya da ana konularınızdan yola çıkıp birlikte kurgularız. Çekim gününe geldiğimizde ne söyleyeceğiniz bellidir.",
  },
  {
    title: "Ayda iki çekim günü",
    body: "Zamanlamayı birlikte planlarız, çekimler genelde öğleden sonra olur. Bir günde hedefim dört Reels; günün akışına göre üç ile beş arasında değişir. Aylık sekiz videoyu iki sete çıkarak tamamlarız.",
  },
  {
    title: "Kamera önünde yalnız değilsiniz",
    body: "Donduğunuz yerde devreye girerim. Oyunculuk ve yönetmenlik geçmişim tam da bunun için: kendi tonunuzu bulana kadar birlikte çalışırız. Konuşmalar bitince mekânın atmosferini toplayan detay çekimlerini yaparım.",
  },
  {
    title: "Ertesi gün kurguya başlarım",
    body: "Kurguya ertesi gün başlarım. Videoları ay sonunu bekletip toplu atmam — bittikçe sırayla teslim ederim, böylece paylaşım takviminiz boş kalmaz.",
  },
];

const FAQS: Faq[] = [
  {
    q: "Sosyal medya video çekimi ne kadar tutuyor?",
    a: `Aylık üretim ${AYLIK.price}'den başlıyor: ayda sekiz video, iki çekim günü; senaryo, çekim, kurgu ve kamera önü koçluğu dahil. Ödemeyi ilk çekim gününün sonunda, ayın tamamı için alıyorum.`,
  },
  {
    q: "En az ne kadar süre çalışıyoruz?",
    a: "En az bir ay: iki çekim günü, sekiz video. Sosyal medyada sonuç düzenli üretimle geldiği için tek çekim günü satmıyorum; ama sizi bir yıla bağlayan sözleşme de yok, aydan aya devam ederiz.",
  },
  {
    q: "İstanbul dışına geliyor musunuz?",
    a: "Evet. Diş hekimi Ayzıt Umay için üç ay boyunca Ankara'ya gidip geldim. Yol ve konaklama karşılandığında Marmara ve yakın iller benim için rahat; daha uzak şehirler için önce konuşuruz.",
  },
  {
    q: "Hangi sektörlerle çalıştınız?",
    a: "Tek bir sektöre bağlı değilim. Bugüne kadar kafe, veteriner kliniği, diş hekimi, beslenme uzmanı, şan eğitmeni, matematik koçu, storytelling eğitmeni, spor kulübü, kuyumcu, çanta ve ev tekstili markaları, içecek markası ve tiyatro oyunlarıyla çalıştım. İşlerin bir kısmı bu sayfada, tamamı portfolyoda duruyor.",
  },
  {
    q: "Ajans mısınız? Sete kim geliyor?",
    a: "Ajans değilim. Reels prodüksiyonunun her adımını ben yapıyorum: metni yazan, sete gelip çeken ve kurgulayan aynı kişi. Arada temsilci ya da hesap yöneticisi yok; görüşmede konuştuğunuz kişiyle çekim günü de karşılaşırsınız.",
  },
  {
    q: "Kimler için uygun?",
    a: "Kendi işini Instagram'da anlatmak isteyen ama kamera karşısında rahat olmayan ya da bununla uğraşacak vakti olmayan işletme sahipleri ve kişisel markalar için. Metni önceden hazırlıyoruz, sette kendi tonunuzu bulana kadar birlikte çalışıyoruz.",
  },
  {
    q: "Videoyu beğenmezsem ne oluyor? Revizyon hakkım var mı?",
    a: "Her video için iki revizyon hakkınız var: kurgu, ritim, renk, altyazı gibi aşamalarda. Videoları ay sonunu beklemeden bittikçe gönderdiğim için geri bildiriminizi erken alır, sonraki videolarda da uygularım.",
  },
  {
    q: "Fatura kesiyor musunuz? Videoların kullanım hakkı kimde?",
    a: "Evet, şirketim üzerinden fatura kesiyorum. Teslim ettiğim videoların kullanım hakkı sizde; kendi hesaplarınızda, reklamlarınızda ve sitenizde dilediğiniz gibi kullanabilirsiniz.",
  },
  {
    q: "Ham görüntüleri de teslim ediyor musunuz?",
    a: "İsterseniz ham görüntüleri Drive'a yüklerim. Yalnız log formatında çekiyorum: renk işlenmeden görüntü soluk ve düz görünür, bu yüzden ham kayıtları kullanabilmek için renk düzeltmesi bilen birinin kurgulaması gerekir. Teslim ettiğim videolar ise renk ve kurgusu bitmiş, paylaşıma hazır hâlde gelir.",
  },
  {
    q: "Kamera karşısında rahat değilim, yine de çekebilir miyiz?",
    a: "Evet, işimin asıl kısmı bu. Dört yıl tiyatro oyunculuğu ve yaratıcı drama liderliği geçmişim var; sette donduğunuz yerde devreye girerim. Metin çekimden önce hazır olur, ne söyleyeceğinizi bilerek gelirsiniz; kendi tonunuzu bulana kadar birlikte tekrar ederiz.",
  },
  {
    q: "Ödemeyi ne zaman yapıyorum, sözleşme var mı?",
    a: "Ödemeyi ilk çekim gününün sonunda, ayın tamamı için alıyorum. Yıllık sözleşme yok; aydan aya devam ediyoruz.",
  },
  {
    q: "Bir çekim gününde kaç video çıkıyor?",
    a: "Hedefim dört Reels. Konuların uzunluğuna, mekân değişimine ve günün akışına göre üç ile beş arasında değişiyor. Ayda iki çekim gününde toplam sekiz video teslim ediyorum.",
  },
  {
    q: "Metinleri kim yazıyor?",
    a: "Genelde ben yazıyorum. Ama siz kendi sektörünüzü benden iyi biliyorsunuz; isterseniz siz yazarsınız ya da ana konularınızı verirsiniz, birlikte kurgularız. Hangisi olursa olsun metin çekimden önce hazır olur.",
  },
  {
    q: "Hangi platformlara uygun çekiyorsunuz?",
    a: "Dikey 9:16 formatta çekiyorum; Instagram Reels, TikTok, YouTube Shorts ve LinkedIn'de aynı video kullanılabiliyor.",
  },
  {
    q: "Videolar ne zaman elime geçiyor?",
    a: "Kurguya ertesi gün başlıyorum ve videoları bittikçe sırayla gönderiyorum. Toplu teslimat için ay sonunu beklemenize gerek kalmıyor.",
  },
  {
    q: "Hangi ekipmanla çekiyorsunuz?",
    a: "Sony FX30 kamera, Tamron 17-70mm lens, DJI RS4 gimbal, tripod ve Rode Wireless GO II yaka mikrofonu. Drone pakete dahil değil; gerekirse günlük ayrı kalem olarak ekliyorum.",
  },
  {
    q: "Kapak görseli veya grafik tasarım yapıyor musunuz?",
    a: "Hayır, grafik tasarım ve statik görsel benim alanım değil. İhtiyacınız olursa güvendiğim isimlere yönlendirir, süreci sizin adınıza takip ederim.",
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
            description: "Aylık üretim başlangıç fiyatı: ayda 8 video, 2 çekim günü",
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
              video çekiyorum. Reels prodüksiyonunun her adımı bende: metni yazıyorum, çekiyorum,
              kurguluyorum. Bir çekim gününde hedefim dört video.
            </p>
            <p>
              Aylık üretim {AYLIK.price}&apos;den başlıyor: ayda iki çekim günü, sekiz video; metin,
              çekim, kurgu ve kamera önü koçluğu dahil.
            </p>
            <p>
              Sizden istediğim tek şey, belirlediğimiz gün ve saatte sette olmak.
            </p>
            <p>
              Metni önceden yazarız, çekimde kamera karşısında sizi yalnız bırakmam, ertesi gün kurguya başlarım. Aradaki her adım bende.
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
        sub="Kafe, veteriner kliniği, spor kulübü, çanta markası, diş hekimi, beslenme uzmanı, kuyumcu, ev tekstili, içecek markası, tiyatro. Hepsini ben çektim, ben kurguladım."
        ids={["zakofi-1", "vethouse-eylul", "uyaran-yuzme", "herwish-1", "umay", "melis", "boogold", "vavelya-2", "buzdagi", "afife-3sezon", "zuhal", "vethouse-koray"]}
      />
      <SectorLinks detailed className="bg-surface" />
      <ServiceSteps
        eyebrow="Bir çekim günü"
        heading="Nasıl İşliyor"
        steps={STEPS}
        note={
          <>
            Bu hizmet aylık düzenli çalışma üzerine kurulu — sosyal medyada sonuç tek videoyla değil,
            düzenli üretimle geliyor. Tek seferlik bir video ihtiyacınız varsa da
            konuşabiliriz, kapsamına göre fiyatlandırıyorum.
          </>
        }
      />

      <ServicePrice
        packageId="aylik"
        heading="Aylık Üretim Ne Kadar?"
        sub="Fiyatı saklamıyorum. Görüşmeye gelmeden bilmeniz ikimizin de zamanını korur."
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
