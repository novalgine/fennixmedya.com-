import { Clock, Calendar, User } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedPosts from "@/components/RelatedPosts";
import { createBlogMetadata } from "@/data/blog-posts";
import WizardCta from "@/components/WizardCta";
import ShortAnswer from "@/components/ShortAnswer";

/**
 * Dert odaklı ikinci yazı (2 Ocak 2027). Takvim bir çalışma önerisidir, istatistik değil.
 * Gerçek işlerden yalnızca sitede zaten yazanlar geçer; bilet satışı ya da doluluk sonucu yazılmaz.
 */
const SLUG = "tiyatro-oyunu-teaser-ne-zaman-cekilmeli";
const TITLE = "Tiyatro Oyununun Teaser'ı Ne Zaman Çekilmeli?";

export const metadata = createBlogMetadata(SLUG);

const TAKVIM = [
  ["Altı hafta önce", "Teaser'a girecek sahneyi ve cümleyi seçin. Oyuncuların ve mekânın uygun olduğu günü ayırın."],
  ["Beş hafta önce", "Çekin. Yarım gün çoğu zaman yeter, çünkü oyunun tamamını değil tek bir anı çekiyorsunuz."],
  ["Üç dört hafta önce", "Yayınlayın. Bilet linki ve ilk temsil tarihi aynı gün hazır olsun."],
  ["Son iki hafta", "Provadan ve kulisten kısa videolar paylaşın. Oyuncular kendi cümleleriyle anlatsın."],
  ["Prömiyerden sonra", "Sahneden görüntülerle ikinci videoyu çıkarın. Dekor ve ışık artık hazır."],
];

const KONUSULACAKLAR = [
  ["Müzik", "Oyunda kullandığınız müziği sosyal medyada da kullanma hakkınız var mı?"],
  ["Metin", "Yazarın ya da çevirmenin, metnin videoda geçmesine izni var mı?"],
  ["Oyuncular", "Herkes çekildiğini ve görüntünün nerede yayınlanacağını biliyor mu?"],
  ["Salon", "Sahnede çekim için ayrıca izin ya da saat almak gerekiyor mu?"],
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

        <ShortAnswer>
          Prömiyerden yaklaşık beş hafta önce çekin, üç dört hafta önce yayınlayın. Genel provayı
          beklerseniz teaser, biletin satıldığı haftalara yetişmez.
        </ShortAnswer>

        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-body prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
          <p className="lead font-medium text-foreground">
            Oyun hazır. Afiş hazır. Bilet satışta. Teaser yok.
          </p>
          <p>
            &quot;Genel provada çekeriz&quot; denmişti. Genel prova geldi. Işık kuruldu, oyuncular
            son akışı aldı, saat gece yarısını buldu. Kameraya sıra gelmedi.
          </p>
          <p>Gelseydi de geç olacaktı, çünkü prömiyere birkaç gün kalmıştı.</p>
          <p>Çözümü basit: takvimi bugünden ileri değil, prömiyerden geriye doğru kurun.</p>

          <h2 className="text-3xl mt-12 mb-6">Prömiyerden Geriye Sayın</h2>
          <ul className="space-y-3">
            {TAKVIM.map(([ne, metin]) => (
              <li key={ne}>
                <strong className="text-foreground">{ne}.</strong> {metin}
              </li>
            ))}
          </ul>
          <p>
            Bu takvimi görünce akla hemen bir soru geliyor. Beş hafta önce dekor yok, ışık yok,
            kostüm yarım. Ne çekeceğiz?
          </p>

          <h2 className="text-3xl mt-12 mb-6">Dekor Hazır Değilken Ne Çekilir?</h2>
          <p>Bir yüz. Bir cümle. Bir ışık.</p>
          <p>
            Teaser oyunun özeti değildir. İzleyenin &quot;bu kadına ne oldu?&quot; diye sorması
            yeter. Bunun için dekora değil, oyuncunun hazır olduğu tek bir ana ihtiyacınız var.
          </p>
          <p>
            Karanlık bir prova salonu, kostümden tek bir parça ve yandan gelen bir ışık çoğu oyun
            için yeterli. Dekoru prömiyerden sonraki videoda gösterirsiniz.
          </p>
          <figure className="not-prose my-10 mx-auto w-full max-w-[260px]">
            <video
              className="w-full aspect-[9/16] rounded-2xl border border-border object-cover"
              src="/videos/portfolyo/afife-3sezon.mp4"
              poster="/videos/portfolyo/afife-3sezon.jpg"
              controls
              playsInline
              preload="none"
              aria-label="Afife oyununun üçüncü sezon teaser'ı"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              Afife oyununun üçüncü sezonu için çektiğim teaser
            </figcaption>
          </figure>

          <h2 className="text-3xl mt-12 mb-6">Hangi Sahneyi Seçmeli?</h2>
          <p>
            Oyunun en güçlü sahnesi ilk akla gelendir. Çoğu zaman finaldir. Onu vermeyin, salona
            saklayın.
          </p>
          <p>
            Cevabı değil soruyu taşıyan sahneyi seçin. Bir kapının çalındığı, bir mektubun açıldığı,
            birinin sustuğu an. Videoyu orada kesin.
          </p>
          <p>Altyazıyı da unutmayın. Telefonda sesi kapalı izleyen, oyunun cümlesini okuyabilsin.</p>

          <h2 className="text-3xl mt-12 mb-6">Sahne Oyunculuğu Kameraya Büyük Gelir</h2>
          <p>
            Sahnede en arka sıraya oynarsınız. Telefonda izleyici yüzünüze bir karış uzakta. Aynı
            ses ve aynı mimik orada fazla kaçar.
          </p>
          <p>
            Dört yıl tiyatroda oyunculuk ve yönetmenlik yaptım, bu geçişi kendimden biliyorum.
            Çekimde oyuncudan rolü değiştirmesini istemem. Aynı cümleyi karşısındaki tek bir kişiye
            söylemesini isterim.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Tarihi Videonun İçine Gömmeyin</h2>
          <p>
            Temsil tarihi bütün görüntünün üstünde yazıyorsa o video ilk geceden sonra işe yaramaz. Tarihi son
            kareye koyun. Yeni temsil açıldığında yalnızca o kare değişir.
          </p>
          <p>
            Atopos Tiyatro&apos;nun Bovary oyunu için çektiğim iki videoyu da farklı temsil
            tarihleri için ayrı versiyonlarla teslim ettim.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Çekimden Önce Konuşulacak Dört Şey</h2>
          <ul className="space-y-3">
            {KONUSULACAKLAR.map(([ne, metin]) => (
              <li key={ne}>
                <strong className="text-foreground">{ne}.</strong> {metin}
              </li>
            ))}
          </ul>

          <h2 className="text-3xl mt-12 mb-6">Oyun Çoktan Başladıysa</h2>
          <p>
            Geç kalmış sayılmazsınız. Yeni sezon, turne ve yeni bir sahne de teaser için iyi
            sebeplerdir. Üstelik artık dekorunuz, ışığınız ve oturmuş bir oyununuz var.
          </p>
          <p>
            Çektiğim oyun videolarını ve nasıl çalıştığımı{" "}
            <Link href="/hizmetler/sosyal-medya-video/tiyatrolar">tiyatrolar sayfasında</Link>{" "}
            topladım. Tek bir teaser için de, sezon boyunca da çalışabiliriz. Aylık çalışmanın
            fiyatı <Link href="/fiyatlar">fiyatlar sayfasında</Link>.
          </p>
        </div>

        <RelatedPosts slug={SLUG} />

        <div className="mt-16 pt-10 border-t border-border">
          <div className="bg-card border border-white/5 p-8 rounded-2xl text-center shadow-2xl">
            <h3 className="font-heading text-2xl font-bold mb-4">Prömiyer Ne Zaman?</h3>
            <p className="text-muted-foreground mb-8">
              15 dakikalık görüşmede oyunun takvimine bakar, çekim gününü birlikte seçeriz.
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
