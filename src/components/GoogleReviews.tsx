import { Star } from "lucide-react";
import { GOOGLE_RATING, googleReviews } from "@/data/google-reviews";

/** Google yorumları — puan, sayı ve birebir alıntılar; hepsi profile bağlanır. */
export default function GoogleReviews({ className = "mt-14" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Google Yorumları</h3>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
            <span className="flex gap-0.5 text-primary" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </span>
            <span>
              Google&apos;da {GOOGLE_RATING.count} yorum, 5 üzerinden {GOOGLE_RATING.score} puan (
              {GOOGLE_RATING.checkedLabel})
            </span>
          </p>
        </div>
        <a
          href={GOOGLE_RATING.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-medium shrink-0"
        >
          Hepsini Google&apos;da okuyun →
        </a>
      </div>
      <div className="md:grid md:grid-cols-2 gap-x-6 md:gap-x-10 max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:-mx-5 max-md:px-5 max-md:pb-3">
        {googleReviews.map((r) => (
          <figure key={r.name} className="max-md:w-[85%] max-md:shrink-0 max-md:snap-center border-t border-border/40 py-5">
            <blockquote className="text-foreground/80 leading-relaxed">
              &quot;{r.quote}&quot;
            </blockquote>
            <figcaption className="mt-2 text-sm text-muted-foreground">{r.client ? `${r.name} · ${r.client}` : r.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
