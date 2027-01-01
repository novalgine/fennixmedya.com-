/**
 * Blog yazılarının başındaki kısa cevap (eski "Hızlı Özet (TL;DR)" kutusu, 2 Ocak 2027).
 * Bir iki cümle: arama sonucu ve yapay zekâ asistanları bu cümleyi alıntılayabilsin.
 * Kaynaksız oran ve jargon yazılmaz.
 */
export default function ShortAnswer({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-10 rounded-2xl border border-primary/30 bg-card p-6 text-lg leading-relaxed text-foreground">
      <strong className="text-primary">Kısa cevap:</strong> {children}
    </p>
  );
}
