import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

/**
 * Fiyat sayfasında "ayda sekiz video"nun karşılığı, sekiz ayrı müşteriden sekiz kare.
 * Tek müşterinin bir ayı gibi sunulmaz; alt yazı teslim edilen işlerden olduğunu söyler.
 */
const IDS = [
  "umay",
  "mkfashion-palto",
  "zakofi-paket",
  "bovary-1",
  "herwish-1",
  "vetmr-merkez",
  "boogold",
  "melis",
];

export default function PriceHeroWall() {
  const items = IDS.map((id) => portfolioData.find((p) => p.id === id)!);
  return (
    <figure>
      <div className="grid grid-cols-4 lg:grid-cols-8 gap-2 md:gap-3">
        {items.map((p) => (
          <Link
            key={p.id}
            href="/portfolyo"
            aria-label={`${p.title}, portfolyoda izleyin`}
            className="group relative block aspect-[9/16] overflow-hidden rounded-lg md:rounded-xl border border-border/40 bg-card transition-colors hover:border-primary/50"
          >
            <Image
              src={p.thumbnailSrc!}
              alt={`${p.title} için çekilen dikey videodan kare`}
              fill
              sizes="(max-width: 1024px) 25vw, 130px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </Link>
        ))}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span>Sekiz ayrı müşteri, sekiz video</span>
        <Link href="/portfolyo" className="text-primary hover:underline">
          Videoları izleyin →
        </Link>
      </figcaption>
    </figure>
  );
}
