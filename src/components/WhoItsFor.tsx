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
  },
  {
    t: "Ne anlatacağını bilemeyenler",
    d: "Aklınızda çok konu var ama hangisinden başlayacağınız belli değil. Konuları birlikte seçeriz, metni ben yazarım.",
  },
  {
    t: "Videoya vakti olmayanlar",
    d: "Bütün gününüz zaten işle dolu. Ayda iki gün sette olmanız yeter, kalanı bende.",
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
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={80}>
          <p className="mt-10 max-w-3xl text-muted-foreground leading-relaxed">
            Bir ayda sonuç sözü vermiyorum; sosyal medyada düzenli üretim gerekiyor. Yıllık sözleşme
            yok, ödemeyi ilk çekim gününün sonunda alıyorum.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
