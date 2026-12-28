import Reveal from "@/components/Reveal";
import PhotoWall from "@/components/PhotoWall";

/**
 * Kontakt föy — 32 kareden seçilen 12'si (29 Aralık 2026: ana sayfa telefonda çok uzundu).
 * Ölçüt: iş başında olan kareler. Diğerleri public/foto'da durur; sıra yalnızca burada değişir.
 */
const PHOTOS = [
  "set-26",
  "set-07",
  "set-18",
  "set-06",
  "set-11",
  "set-31",
  "set-13",
  "set-09",
  "set-19",
  "set-14",
  "set-25",
  "set-28",
];

export default function SetWall() {
  return (
    <section id="set" className="section-spacing bg-background overflow-hidden">
      <div className="container-page">
        <Reveal>
          <p className="font-heading font-semibold text-sm uppercase tracking-[0.25em] text-primary mb-3">
            Kamera arkası
          </p>
          <h2 className="text-display-2 text-foreground mb-4">Setten Kareler</h2>
        </Reveal>
      </div>

      <Reveal delay={80} className="mt-10">
        <PhotoWall photos={PHOTOS} />
      </Reveal>
    </section>
  );
}
