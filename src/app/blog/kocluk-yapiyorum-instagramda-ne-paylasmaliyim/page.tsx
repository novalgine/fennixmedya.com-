import { Clock, Calendar, User } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedPosts from "@/components/RelatedPosts";
import { createBlogMetadata } from "@/data/blog-posts";
import WizardCta from "@/components/WizardCta";
import ShortAnswer from "@/components/ShortAnswer";

/**
 * Dert odaklı üçüncü yazı (2 Ocak 2027). Konu planı bir öneridir, istatistik değil.
 * Adı geçen müşteriler koçlar sayfasında zaten yazanlardır; sonuç ya da danışan hikâyesi uydurulmaz.
 */
const SLUG = "kocluk-yapiyorum-instagramda-ne-paylasmaliyim";
const TITLE = "Koçluk Yapıyorum, Instagram'da Ne Paylaşmalıyım? 8 Video Fikri";

export const metadata = createBlogMetadata(SLUG);

const HAFTALAR = [
  {
    ad: "Birinci hafta: sizi tanısın",
    konular: [
      "İlk görüşmede en sık duyduğunuz cümle. Onu söyleyin, ne anlama geldiğini açıklayın.",
      "Bu işe neden başladığınız. Özgeçmiş değil, karar verdiğiniz tek bir an.",
    ],
  },
  {
    ad: "İkinci hafta: nasıl düşündüğünüzü görsün",
    konular: [
      "Herkesin verdiği ama sizin katılmadığınız bir tavsiye. Neden katılmadığınızı anlatın.",
      "İzleyenin bugün deneyebileceği küçük bir alıştırma. Bir dakikada bitsin.",
    ],
  },
  {
    ad: "Üçüncü hafta: sizinle çalışmak nasıl, bilsin",
    konular: [
      "İlk görüşmede ne oluyor? Kapıdan ya da ekrandan girdiği andan başlayıp sırayla anlatın.",
      "Kime uygun değilsiniz? Yanlış kişiyi baştan eler, doğru kişiye güven verir.",
    ],
  },
  {
    ad: "Dördüncü hafta: kararını kolaylaştırın",
    konular: [
      "Ne kadar sürer? Kesin bir rakam vermeniz gerekmez, neye göre değiştiğini söyleyin.",
      "Koçlukla terapinin farkı. Eğitmenseniz: dersin sonunda ne yapabilir, ne yapamaz.",
    ],
  },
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
          Motivasyon sözü yerine size en çok sorulan soruları, nasıl çalıştığınızı ve kime uygun
          olduğunuzu anlatan videolar paylaşın. Başlangıç için haftada iki video yeter.
        </ShortAnswer>

        <div className="prose prose-invert prose-lg max-w-none prose-headings:font-body prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
          <p className="lead font-medium text-foreground">
            Sabah bir motivasyon sözü paylaştınız. Beğeni geldi. Kimse yazmadı.
          </p>
          <p>Ertesi gün bir tane daha paylaştınız. Yine aynısı oldu.</p>
          <p>
            Söz kötü değildi. Ama o sözü başka biri de paylaşabilirdi. Sizi seçecek kişi ise
            sizin nasıl biri olduğunuzu anlamaya çalışıyor.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Sizi Seçecek Kişi Üç Şey Merak Ediyor</h2>
          <p>
            Beni anlar mı? Nasıl çalışıyor? Bana uygun mu?
          </p>
          <p>
            Bunları size yazıp sormaz. Profilinizde cevabını arar, bulamazsa çıkar. Bu yüzden her
            videonuz bu üç sorudan birine cevap versin.
          </p>
          <p>İlk ay için konuları hazırladım.</p>

          <h2 className="text-3xl mt-12 mb-6">Bir Ay, Sekiz Video</h2>
          {HAFTALAR.map((h) => (
            <div key={h.ad}>
              <h3 className="text-xl mt-8 mb-3">{h.ad}</h3>
              <ul className="space-y-2">
                {h.konular.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
          ))}
          <p>
            Listeye bakınca içinizden bir ses itiraz edecek: bunların hepsini anlatırsam bana neden
            gelsinler?
          </p>

          <h2 className="text-3xl mt-12 mb-6">Her Şeyi Anlatırsam Kimse Gelmez mi?</h2>
          <p>
            Gelir. Bir dakikalık video bilgiyi verir. Size gelen kişi ise kendi durumuna
            bakılmasını istiyor.
          </p>
          <p>
            Şan eğitmeni nefes egzersizini videoda gösterebilir. Ama sizin nefesinizin nerede
            takıldığını ancak sizi dinleyince söyler. İnsan o ikincisi için gelir.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Danışanınızı Ele Vermeden Anlatın</h2>
          <p>
            En güzel örnekler görüşmelerinizden çıkar. En büyük risk de orada. Sizi izleyen
            danışanınız &quot;beni anlatıyor&quot; diye düşünürse güveni kaybedersiniz.
          </p>
          <p>
            Kişiyi değil, soruyu anlatın. &quot;Geçen hafta bir danışanım&quot; yerine &quot;bana
            sık gelen bir soru var&quot; deyin. Birinin hikâyesini gerçekten paylaşacaksanız önce
            yazılı iznini alın.
          </p>

          <figure className="not-prose my-10 mx-auto w-full max-w-[260px]">
            <video
              className="w-full aspect-[9/16] rounded-2xl border border-border object-cover"
              src="/videos/portfolyo/melis.mp4"
              poster="/videos/portfolyo/melis.jpg"
              controls
              playsInline
              preload="none"
              aria-label="Duygusal beslenme uzmanı Melis Ulaş için çekilen video"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              Duygusal beslenme uzmanı Melis Ulaş için çektiğim video
            </figcaption>
          </figure>

          <h2 className="text-3xl mt-12 mb-6">Salona Değil, Bir Kişiye Konuşun</h2>
          <p>
            Ders verirken yirmi kişiye seslenirsiniz. Videoyu ise bir kişi izliyor, çoğu zaman
            koltukta ve tek başına.
          </p>
          <p>
            Kameranın yerine sevdiğiniz bir danışanınızı koyun. Cümleleriniz kendiliğinden kısalır,
            sesiniz yumuşar. Sette bunu kolaylaştırmak için gerektiğinde karşınıza dinleyici,
            gerektiğinde danışan olarak ben geçerim.
          </p>
          <p>
            Kayıt başlayınca yine de donuyorsanız{" "}
            <Link href="/blog/kamera-karsisinda-rahat-konusma-teknikleri">
              kamera karşısında rahat konuşma yazısına
            </Link>{" "}
            bakın.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Videonun Sonunda Tek Bir Şey İsteyin</h2>
          <p>
            &quot;Beğenin, kaydedin, takip edin, yorum yazın, linke tıklayın.&quot; Beş şey
            istediğinizde izleyen hiçbirini yapmaz.
          </p>
          <p>
            Alıştırma videosunda kaydetmesini isteyin. İlk görüşmeyi anlattığınız videoda size
            yazmasını. Diğerlerinde bir şey istemeseniz de olur.
          </p>

          <h2 className="text-3xl mt-12 mb-6">Plan Hazır, Çekecek Vakit Yoksa</h2>
          <p>
            Storytelling eğitmeni Mukaddes Gün, şan eğitmeni Derya Kayaalp, matematik öğretmeni ve
            koç Bilal Şendir ile çalıştım. Metni yazıyorum, çekiyorum, kurguluyorum. Ayda iki gün
            çekeriz, bu listedeki gibi sekiz video çıkar.
          </p>
          <p>
            Nasıl çalıştığımı{" "}
            <Link href="/hizmetler/sosyal-medya-video/koclar-ve-egitmenler">
              koçlar ve eğitmenler sayfasında
            </Link>
            , ne kadar tuttuğunu <Link href="/fiyatlar">fiyatlar sayfasında</Link> yazdım. Başka
            konu arıyorsanız{" "}
            <Link href="/blog/videoda-ne-anlatacagim">ilk sekiz video için konu listesi</Link> de
            işinize yarar.
          </p>
        </div>

        <RelatedPosts slug={SLUG} />

        <div className="mt-16 pt-10 border-t border-border">
          <div className="bg-card border border-white/5 p-8 rounded-2xl text-center shadow-2xl">
            <h3 className="font-heading text-2xl font-bold mb-4">İlk Ayı Birlikte Planlayalım</h3>
            <p className="text-muted-foreground mb-8">
              15 dakikalık görüşmede size en çok sorulan soruları dinler, hangilerinin video olacağını
              birlikte seçeriz.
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
