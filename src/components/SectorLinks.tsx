import Link from "next/link";

const BASE = "/hizmetler/sosyal-medya-video";

/** Sektör sayfalarının tek listesi — ana sayfa, portfolyo ve sosyal medya sayfası buradan okur. */
const SECTORS = [
  {
    href: `${BASE}/klinikler`,
    title: "Klinikler ve hekimler",
    short: "Diş hekimi, veteriner kliniği, pet görüntüleme merkezi.",
    body: "Konular hasta sorularından çıkar, metin sağlık tanıtımının sınırında kalır, çekim klinikte olur. Bir diş hekimi, iki veteriner kliniği ve bir pet görüntüleme merkeziyle yaptığım işler orada.",
  },
  {
    href: `${BASE}/butik-markalar`,
    title: "Butik markalar",
    short: "Ev tekstili, çanta, deri giyim, altın takı.",
    body: "Ürünü elinize alıp anlattığınız ya da ürünün kendi kendine konuştuğu kısa videolar. Vavelya Home, Herwish Home, MK Fashion ve Boogold için çektiğim işler orada.",
  },
  {
    href: `${BASE}/tiyatrolar`,
    title: "Tiyatrolar",
    short: "Afife, Bovary, Zuhal, Pürtelaş Tiyatro.",
    body: "Sezon teaser'ı, turne ve sahne duyurusu. Afife, Bovary ve Zuhal oyunları ile Pürtelaş Tiyatro için çektiğim işler orada.",
  },
  {
    href: `${BASE}/koclar-ve-egitmenler`,
    title: "Koçlar ve eğitmenler",
    short: "Koç, eğitmen ve danışmanlar.",
    body: "Konular size en çok sorulan sorulardan çıkar, sette karşınızda bir dinleyici olur.",
  },
];

export default function SectorLinks({
  detailed = false,
  className = "bg-background",
}: {
  /** true: açıklamalı kartlar (sosyal medya sayfası) · false: kısa kartlar */
  detailed?: boolean;
  className?: string;
}) {
  return (
    <section className={`section-spacing ${className}`}>
      <div className="container-page">
        <p className="font-heading font-semibold text-sm uppercase tracking-[0.25em] text-primary mb-3">
          Sektöre göre
        </p>
        <h2 className="text-display-2 text-foreground mb-8">Sizin İşiniz İçin</h2>
        <div
          className={`grid ${detailed ? "gap-6 md:grid-cols-2" : "gap-3 md:gap-5 grid-cols-2 lg:grid-cols-4"}`}
        >
          {SECTORS.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`card-surface hover:border-primary/40 transition-colors group ${detailed ? "p-6 md:p-8" : "p-4 md:p-6"}`}
            >
              <h3
                className={`font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors ${detailed ? "text-2xl" : "text-xl"}`}
              >
                {s.title}&nbsp;→
              </h3>
              <p className={`text-muted-foreground ${detailed ? "" : "text-sm"}`}>
                {detailed ? s.body : s.short}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
