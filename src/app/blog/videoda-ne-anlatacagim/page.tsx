import { Clock, Calendar, User } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedPosts from "@/components/RelatedPosts";
import { createBlogMetadata } from "@/data/blog-posts";
import WizardCta from "@/components/WizardCta";
import TldrSummary from "@/components/TldrSummary";

/**
 * Dert odaklı yazıların ilki (2 Ocak 2027). Kısa cümle, her paragraf bir sonrakini okutur.
 * Örnek cümleler örnektir; müşteri hikâyesi gibi sunulmaz, sağlıkta sonuç vaadi yazılmaz.
 */
const SLUG = "videoda-ne-anlatacagim";
const TITLE = "Videoda Ne Anlatacağım? İlk 8 Videonuz İçin Konu Listesi";

export const metadata = createBlogMetadata(SLUG);

const KONULAR = [
  ["Size en çok sorulan soru", "Her gün cevapladığınız için size basit geliyor. Kafeyseniz: \"Laktozsuz süt var mı?\" Koçsanız: \"İlk görüşmede ne yapıyoruz?\""],
  ["Müşterinin çekindiği şey", "Söylemeye utandığı cümleyi siz söyleyin. Diş hekimiyseniz: \"Canım yanar mı diye soramayanlar için anlatıyorum.\""],
  ["Sık gördüğünüz bir hata", "İnsanların iyi niyetle yanlış yaptığı ne var? Doğrusunu gösterin, suçlamadan."],
  ["İşin görünmeyen kısmı", "Dükkân açılmadan önce ne yapıyorsunuz? Ürün rafa gelmeden önce neler oluyor? Kamerayı oraya götürün."],
  ["Bu işe nasıl başladığınız", "Bütün hayat hikâyeniz değil, tek bir an. İlk müşteriniz, ilk gün, vazgeçmeye yaklaştığınız gün."],
  ["Fiyat neye göre değişiyor", "Rakam vermek zorunda değilsiniz. Neyin fiyatı artırdığını, neyin düşürdüğünü anlatın."],
  ["Kimin size ihtiyacı yok", "\"Şu durumdaysanız bana gelmenize gerek yok\" diyebilen birine güvenmek kolaydır."],
  ["İlk kez gelen biri ne yaşıyor", "Kapıdan girdiği andan çıktığı ana kadar sırayla anlatın. Bilinmeyen azalınca çekinme de azalır."],
];

export default function BlogPost() {
  return (
    <div className="min-h-screen bg-background pt-header pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: TITLE }]} />

        <header className="mb-12">
          <h1 className="font-heading text-3xl md:text-5xl font-black mb-6 leading-tight">{TITLE}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-y border-border/50 py-4 mb-8">
            <Link href="/hakkimizda" className="flex items-center gap-1 hover:text-primary transition-colors"><User className="w-4 h-4" /> Semih Hasanoğlu</Link>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> 2 Ocak 2027</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 3 dk okuma</span>
          </div>
        </header>

        <TldrSummary
          points={[
            "Video konusu bulmanın en kısa yolu, müşterilerinizin size son bir ayda sorduğu sorulara bakmak.",
            "İlk sekiz video: en çok sorulan soru, müşterinin çekindiği şey, sık yapılan hata, işin görünmeyen kısmı, nasıl başladığınız, fiyatı ne değiştirir, kimin size ihtiyacı yok, ilk ziyaret nasıl geçer.",
            "Her video tek soruya cevap versin: soruyu söyleyin, cevabı verin, sonra nedenini anlatın.",
          ]}
        />

        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-body prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
          <p className="lead font-medium text-foreground">
            Telefonu karşınıza koydunuz. Kayda bastınız. Aklınıza tek cümle gelmedi.
          </p>
          <p>Oysa işinizi yıllardır yapıyorsunuz. Birisi karşınıza oturup sorsa yarım saat anlatırsınız.</p>
          <p>
            Zorluk da burada başlıyor. Kamera soru sormuyor. Siz de bildiğiniz onca şeyin
            hangisinden başlayacağınızı seçemiyorsunuz.
          </p>
          <p>O zaman soruyu başkasından alalım.</p>

          <h2 className="text-3xl mt-12 mb-6">Konular Mesaj Kutunuzda Duruyor</h2>
          <p>
            WhatsApp&apos;ınızı ve Instagram mesajlarınızı açın. Son bir ayda size en çok ne
            sorulmuş? Alt alta yazın. Her soru bir video.
          </p>
          <p>
            Soruyu kendi mesleğinizin diliyle düzeltmeyin. Nasıl sorulduysa öyle kalsın. Karşınızdaki
            insan da aynı kelimelerle arıyor.
          </p>
          <p>Mesajlardan yeterince soru çıkmadıysa aşağıdaki listeyle devam edin.</p>

          <h2 className="text-3xl mt-12 mb-6">İlk Sekiz Videonun Konusu</h2>
          <ol className="space-y-4">
            {KONULAR.map(([baslik, metin]) => (
              <li key={baslik}>
                <strong className="text-foreground">{baslik}.</strong> {metin}
              </li>
            ))}
          </ol>
          <p>Sekizinin de ortak yanı şu: hepsinin cevabını zaten biliyorsunuz.</p>

          <h2 className="text-3xl mt-12 mb-6">Bir Videoya Tek Soru</h2>
          <p>
            Konuyu buldunuz. Şimdi her şeyi aynı videoya sığdırmak isteyeceksiniz. Yapmayın.
          </p>
          <p>Önce soruyu söyleyin. Hemen cevabı verin. Kalan sürede nedenini anlatın.</p>
          <p>Bir matematik koçu için örnek:</p>
          <blockquote>
            <p>
              &quot;Evde çözüyor, sınavda yapamıyor. Neden? Evde süre tutmuyorsunuz. Bu akşam aynı
              soruları saatle çözdürün, nerede takıldığını kendisi de görsün.&quot;
            </p>
          </blockquote>
          <p>
            Dört cümle. Video bitti. Aklınıza gelen ikinci konu, ikinci video olsun. İlk cümlenin
            neden bu kadar önemli olduğunu{" "}
            <Link href="/blog/videolarda-ilk-3-saniye-kurali-hook">ilk 3 saniye yazısında</Link>{" "}
            anlattım.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Metni Ezberlemeyin</h2>
          <p>
            Ezberlenen metin, unutulan ilk kelimede dağılır. Üç madde yazın ve kendi cümlelerinizle
            konuşun. Takılırsanız baştan alın, kimse o denemeyi görmeyecek.
          </p>
          <p>
            Asıl derdiniz konu değil de kameranın kendisiyse{" "}
            <Link href="/blog/kamera-karsisinda-rahat-konusma-teknikleri">
              kamera karşısında rahat konuşma yazısı
            </Link>{" "}
            size daha çok yarar.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Bunu Tek Başınıza Yapmak Zorunda Değilsiniz</h2>
          <p>
            Listeyi hazırlamak bir akşamınızı alır. Düzenli sürdürmek ise zordur, çünkü asıl işiniz
            sizi bekliyor.
          </p>
          <p>
            Benimle çalışırsanız konuları birlikte seçeriz, metni ben yazarım. Ayda iki gün
            çekeriz, sekiz video çıkar. Nasıl işlediğini{" "}
            <Link href="/hizmetler/sosyal-medya-video">sosyal medya video sayfasında</Link>, ne kadar
            tuttuğunu <Link href="/fiyatlar">fiyatlar sayfasında</Link> yazdım.
          </p>
          <p>
            Kendi işinize yakın örnek arıyorsanız:{" "}
            <Link href="/hizmetler/sosyal-medya-video/klinikler">klinikler</Link>,{" "}
            <Link href="/hizmetler/sosyal-medya-video/koclar-ve-egitmenler">koçlar ve eğitmenler</Link>,{" "}
            <Link href="/hizmetler/sosyal-medya-video/butik-markalar">butik markalar</Link>,{" "}
            <Link href="/hizmetler/sosyal-medya-video/tiyatrolar">tiyatrolar</Link>.
          </p>
        </div>

        <RelatedPosts slug={SLUG} />

        <div className="mt-16 pt-10 border-t border-border">
          <div className="bg-card border border-white/5 p-8 rounded-2xl text-center shadow-2xl">
            <h3 className="font-heading text-2xl font-bold mb-4">İlk Konuyu Birlikte Bulalım</h3>
            <p className="text-muted-foreground mb-8">
              15 dakikalık görüşmede işinizi dinlerim, hangi konudan başlayacağımızı konuşuruz.
            </p>
            <WizardCta />
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: TITLE,
            author: { "@type": "Person", "@id": "https://fennixmedya.com/#person", name: "Semih Hasanoğlu", url: "https://fennixmedya.com/hakkimizda" },
            datePublished: "2027-01-02",
            publisher: { "@id": "https://fennixmedya.com/#organization" },
            mainEntityOfPage: `https://fennixmedya.com/blog/${SLUG}`,
          }),
        }}
      />
    </div>
  );
}
