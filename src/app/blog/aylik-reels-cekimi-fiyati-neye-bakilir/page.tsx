import { Clock, Calendar, User } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedPosts from "@/components/RelatedPosts";
import { createBlogMetadata } from "@/data/blog-posts";
import WizardCta from "@/components/WizardCta";
import TldrSummary from "@/components/TldrSummary";
import { packages, PRICES_CHECKED } from "@/data/pricing";

/**
 * Yeni üslupla yazılan ilk yazı (14 Aralık 2026). Fiyat sorusunda yapay zekâ asistanları
 * siteyi kaynak gösteriyor; bu yazı "teklifleri nasıl karşılaştırırım" sorusuna cevap verir.
 * Rakamlar tek kaynaktan (data/pricing.ts); piyasa istatistiği ve rakip adı yok.
 */
const SLUG = "aylik-reels-cekimi-fiyati-neye-bakilir";
const TITLE = "Aylık Reels Çekimi Fiyatı: Teklifleri Karşılaştırırken Neye Bakmalı?";
const AYLIK = packages.find((p) => p.id === "aylik")!;
const TAM = packages.find((p) => p.id === "tam")!;
const AYLIK_VIDEO = 8;
const VIDEO_BASI = `${(Number(AYLIK.price.replace(/[^0-9]/g, "")) / AYLIK_VIDEO).toLocaleString("tr-TR")} ₺`;

export const metadata = createBlogMetadata(SLUG);

const SORULAR = [
  ["Metni kim yazıyor?", "Videoda ne söyleneceği çekimden önce belli mi, yoksa sette mi bulunacak? Metin yoksa çekim günü dağılır."],
  ["Ayda kaç çekim günü var?", "Gün sayısı, bir günde kaç konunun rahatça çekilebileceğini ve bir aksilikte ne olacağını belirler."],
  ["Bir günde kaç video çekiliyor?", "Gerçekçi bir sayı söyleyen biri, setin nasıl geçeceğini biliyor demektir."],
  ["Sette sizi kim yönlendiriyor?", "Kamera karşısında donarsanız orada sizinle çalışacak biri var mı, yoksa sadece kayıt mı alınıyor?"],
  ["Kurgu, renk ve altyazı dahil mi?", "Çekim fiyatı düşük görünen bir teklif, kurguyu ayrıca istiyor olabilir."],
  ["Kaç revizyon hakkınız var?", "Sayı yazılı değilse, beğenmediğiniz videoda pazarlık başlar."],
  ["Videolar ne zaman geliyor?", "Ay sonunda toplu mu, bittikçe mi? Paylaşım takviminiz buna bağlı."],
  ["Ödeme ne zaman, sözleşme ne kadar?", "Peşin mi, çekimden sonra mı? Sizi bir yıla bağlıyor mu?"],
  ["Kullanım hakkı kimde?", "Videoları reklamda, sitenizde, başka hesaplarda kullanabiliyor musunuz?"],
  ["Fatura kesiliyor mu?", "İşletmeniz için gider yazabilmeniz buna bağlı."],
];

export default function BlogPost() {
  const tarih = new Date(PRICES_CHECKED).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Istanbul",
  });

  return (
    <div className="min-h-screen bg-background pt-header pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }, { name: TITLE }]} />

        <header className="mb-12">
          <h1 className="font-heading text-3xl md:text-5xl font-black mb-6 leading-tight">{TITLE}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground border-y border-border/50 py-4 mb-8">
            <Link href="/hakkimizda" className="flex items-center gap-1 hover:text-primary transition-colors"><User className="w-4 h-4" /> Semih Hasanoğlu</Link>
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> 14 Aralık 2026</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> 5 dk okuma</span>
          </div>
        </header>

        <TldrSummary
          points={[
            "Aylık Reels tekliflerinde asıl fark rakamda değil, rakamın içinde: metin, çekim günü sayısı, sette yönlendirme, kurgu ve revizyon.",
            `Benim fiyatım: aylık ${AYLIK.price}'den, ayda iki çekim günü ve sekiz video. Video başına ${VIDEO_BASI}.`,
            "Teklif alırken sormanız gereken on soru bu yazıda; cevabı yazılı olmayan her madde, sonradan ek ücret ya da tartışma demek.",
          ]}
        />

        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-body prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
          <p className="lead font-medium text-foreground">
            İki teklif aynı rakamı söyleyip bambaşka işler anlatabilir. Biri metni, kurguyu ve iki
            çekim gününü içerir; öteki yalnızca kamerayı getirir. Bu yazıda aylık Reels tekliflerini
            yan yana koyarken neye bakmanız gerektiğini ve kendi fiyatımın içinde ne olduğunu
            yazıyorum.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Rakamın İçine Bakın</h2>
          <p>
            Video başına fiyat karşılaştırması kolay görünür ama tek başına yanıltır. Video başına
            daha ucuz bir teklif, metni size bırakıyor, tek çekim günüyle ayı kapatıyor ya da kurguyu
            ayrıca istiyor olabilir. O zaman ucuz olan rakam değil, sizin vaktiniz olur.
          </p>
          <p>
            Benim fiyatımla hesap şöyle: aylık {AYLIK.price}, sekiz video, video başına{" "}
            {VIDEO_BASI}. Bu tutarın içinde metin, iki çekim günü, sette kamera önü koçluğu, kurgu,
            renk, altyazı ve her video için iki revizyon var.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Sorulacak On Soru</h2>
          <p>
            Bir teklif aldığınızda bu soruları sorun. Cevabı yazılı gelmeyen her madde, ileride ek
            ücret ya da tartışma olarak geri döner.
          </p>
          <ol className="space-y-4">
            {SORULAR.map(([q, a]) => (
              <li key={q}>
                <strong className="text-foreground">{q}</strong> {a}
              </li>
            ))}
          </ol>

          <h2 className="text-3xl mt-12 mb-6">Benim Cevaplarım</h2>
          <ul className="space-y-3">
            <li>Metni genelde ben yazarım; isterseniz siz yazarsınız ya da birlikte kurarız. Çekimden önce hazır olur.</li>
            <li>Ayda iki çekim günü. Bir günde hedefim dört video; konuya ve mekâna göre üç ile beş arası değişir.</li>
            <li>Sette donduğunuz yerde devreye girerim. Dört yıl tiyatroda oyunculuk ve yönetmenlik yaptım, işimin asıl kısmı bu.</li>
            <li>Kurgu, renk ve altyazı dahil. Kurguya ertesi gün başlarım, videoları bittikçe sırayla gönderirim.</li>
            <li>Her video için iki revizyon hakkınız var.</li>
            <li>Ödemeyi ilk çekim gününün sonunda, ayın tamamı için alırım. Yıllık sözleşme yok, aydan aya devam ederiz.</li>
            <li>Videoların kullanım hakkı sizde. Fatura kesiyorum.</li>
          </ul>

          <h2 className="text-3xl mt-12 mb-6">Dahil Olmayanlar</h2>
          <p>
            Drone çekimi pakete dahil değil, gerekirse günlük ayrı kalem olarak eklerim. Grafik
            tasarım ve statik görsel yapmıyorum; ihtiyacınız olursa güvendiğim isimlere
            yönlendiririm. İstanbul dışında yol ve konaklama sizin tarafınızda.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Yönetim de İsterseniz</h2>
          <p>
            Videoların yanında sosyal medya hesabınızın ve Meta reklamlarınızın yönetimini de
            istiyorsanız tam kapsam {TAM.price} bandında. Karşılaştırırken bunu ayrı tutun: yalnızca
            video üretimi ile hesap yönetimini içeren teklifler aynı iş değil.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Tek Seferlik İşler</h2>
          <p>
            Lansman, etkinlik ya da tanıtım filmi gibi tek seferlik işlerde kapsam çok değiştiği için
            sabit fiyat vermiyorum; görüşmede kapsamı netleştirip fiyatı söylüyorum.
          </p>
          <p>
            Bütün rakamlar ve ne dahil olduğu{" "}
            <Link href="/fiyatlar">fiyatlar sayfasında</Link> duruyor; nasıl çalıştığımı adım adım{" "}
            <Link href="/hizmetler/sosyal-medya-video">sosyal medya video sayfasında</Link>{" "}
            anlattım. Fiyatlar {tarih} itibarıyla güncel.
          </p>
        </div>

        <RelatedPosts slug={SLUG} />

        <div className="mt-16 pt-10 border-t border-border">
          <div className="bg-card border border-white/5 p-8 rounded-2xl text-center shadow-2xl">
            <h3 className="font-heading text-2xl font-bold mb-4">Teklifimi Görüşelim</h3>
            <p className="text-muted-foreground mb-8">
              15 dakikalık görüşmede işinizi dinliyorum, bu on sorunun cevabını size yüz yüze veriyorum.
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
            datePublished: "2026-12-14",
            publisher: { "@id": "https://fennixmedya.com/#organization" },
            mainEntityOfPage: `https://fennixmedya.com/blog/${SLUG}`,
          }),
        }}
      />
    </div>
  );
}
