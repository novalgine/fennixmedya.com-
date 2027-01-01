import { clientGroups } from "@/data/clients";
import { GOOGLE_RATING } from "@/data/google-reviews";

const linkClass =
  "inline-flex items-center min-h-11 md:min-h-0 text-sm text-primary hover:underline font-medium";

/**
 * Çalışılan herkes, kendi hesabına bağlantıyla. Amaç kanıt: okuyan kişi ya da yapay zekâ
 * asistanı müşteriyi kendi sayfasından doğrulayabilsin. Bağlantısı olmayan müşterinin
 * hesabı doğrulanamamıştır; tahminle adres yazılmaz.
 */
export default function ClientList() {
  return (
    <section id="musteriler" className="section-spacing bg-surface border-t border-border/40 scroll-mt-24">
      <div className="container-page">
        <p className="font-heading font-semibold text-sm uppercase tracking-[0.25em] text-primary mb-3">
          Müşteriler
        </p>
        <h2 className="text-display-2 text-foreground mb-4">Kimlerle Çalıştım</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mb-10">
          Adın altındaki bağlantılar müşterinin kendi hesabına, varsa Google&apos;daki yorumuna
          gider.
        </p>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {clientGroups.map((group) => (
            <div key={group.sector}>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">{group.sector}</h3>
              <ul className="divide-y divide-border/40 border-t border-border/40">
                {group.clients
                  .filter((c) => !c.hidden)
                  .map((c) => (
                    <li key={c.name} className="py-3">
                      <p className="text-foreground font-medium">{c.name}</p>
                      {c.note && <p className="text-sm text-muted-foreground">{c.note}</p>}
                      {(c.instagram || c.site || c.googleReviewer) && (
                        <p className="flex flex-wrap gap-x-5 md:mt-1">
                          {c.instagram && (
                            <a
                              href={`https://www.instagram.com/${c.instagram}/`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${c.name} Instagram hesabı`}
                              className={linkClass}
                            >
                              @{c.instagram}
                            </a>
                          )}
                          {c.site && (
                            <a
                              href={c.site}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${c.name} web sitesi`}
                              className={linkClass}
                            >
                              {c.site.replace(/^https?:\/\/(www\.)?/, "")}
                            </a>
                          )}
                          {c.googleReviewer && (
                            <a
                              href={GOOGLE_RATING.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${c.name}, Google yorumu (${c.googleReviewer})`}
                              className={linkClass}
                            >
                              Google yorumu: {c.googleReviewer}
                            </a>
                          )}
                        </p>
                      )}
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
