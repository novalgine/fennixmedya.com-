import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

/**
 * Eski "Doğru Eşleşme Önemli" bölümünün yerine (29 Aralık 2026). Kimlerle çalışılmadığını değil,
 * kime yaradığını anlatır; ödeme sınırı tek cümleyle durur.
 */
const WHO = [
  {
    t: "Kamera karşısında rahat hissetmeyenler",
    d: "Yüz yüze gayet iyi anlatıyor, kayıt başlayınca takılıyorsunuz. Takıldığınız yerde durur, birlikte yeniden deneriz.",
    href: "/blog/kamera-karsisinda-rahat-konusma-teknikleri",
    link: "Kamera karşısında rahat konuşmak",
  },
  {
    t: "Ne anlatacağını bilemeyenler",
    d: "Aklınızda çok konu var ama hangisinden başlayacağınız belli değil. Konuları birlikte seçeriz, metni ben yazarım.",
    href: "/blog/videoda-ne-anlatacagim",
    link: "İlk sekiz video için konular",
  },
  {
    t: "Videoya vakti olmayanlar",
    d: "Bütün gününüz zaten işle dolu. Ayda iki gün sette olmanız yeter, kalanı bende.",
    href: "/hizmetler/sosyal-medya-video",
    link: "Aylık çalışma nasıl işliyor",
  },
];

export default function WhoItsFor() {
  return (
    <section className="section-spacing bg-surface">
      <div className="container-page">
        <Reveal>
          <SectionHeading eyebrow="Kimler için" title="Kimlerle Çalışıyorum" align="left" className="mb-10" />
        </Reveal>
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {WHO.map((w, i) => (
            <Reveal key={w.t} delay={i * 60}>
              <div className="border-t border-primary/40 pt-5">
                <h3 className="font-heading text-xl md:text-2xl font-bold uppercase leading-tight text-foreground mb-3">
                  {w.t}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{w.d}</p>
                <Link href={w.href} className="mt-3 inline-block py-1 text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">
                  {w.link}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={80}>
          <p className="mt-10 max-w-3xl text-muted-foreground leading-relaxed">
            <Link href="/hizmetler/sosyal-medya-video/klinikler" className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">Klinikler</Link>,{" "}
            <Link href="/hizmetler/sosyal-medya-video/koclar-ve-egitmenler" className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">koçlar ve eğitmenler</Link>,{" "}
            <Link href="/hizmetler/sosyal-medya-video/tiyatrolar" className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">tiyatrolar</Link> ve{" "}
            <Link href="/hizmetler/sosyal-medya-video/butik-markalar" className="text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary">butik markalar</Link> için
            nasıl çalıştığımı ayrıca yazdım.
          </p>
          <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
            Bir ayda sonuç sözü vermiyorum; sosyal medyada düzenli üretim gerekiyor. Yıllık sözleşme
            yok, ödemeyi ilk çekim gününün sonunda alıyorum.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
