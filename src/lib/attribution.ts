/**
 * Geliş kaynağı — ziyaretçinin siteye İLK girdiği andaki yönlendiren site ve utm_source.
 *
 * Neden: yapay zekâ asistanlarından gelen ziyaretler analitikte çoğu zaman "doğrudan" ya da
 * "organik" görünür (2 Aralık 2026 GEO raporu). Form e-postasına ilk giriş bilgisini eklemek,
 * talebin nereden geldiğini görmenin en ucuz yolu. Yalnızca sekme oturumu boyunca
 * (sessionStorage) tutulur; çerez değildir, kişisel veri içermez (yalnızca alan adı + sayfa yolu).
 */
const KEY = "fx_ilk_giris";

type Attribution = { kaynak: string; utm: string; sayfa: string };

function safeGet(): Attribution | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}

/** Her sayfa yüklemesinde çağrılır; yalnızca oturumun ilk girişini kaydeder. */
export function captureAttribution() {
  if (typeof window === "undefined" || safeGet()) return;
  let kaynak = "doğrudan / bilinmiyor";
  try {
    if (document.referrer) {
      const host = new URL(document.referrer).hostname;
      if (host && host !== location.hostname) kaynak = host;
    }
  } catch {
    /* bozuk referrer — varsayılan kalır */
  }
  const params = new URLSearchParams(location.search);
  const data: Attribution = {
    kaynak,
    utm: params.get("utm_source") ?? "",
    sayfa: location.pathname,
  };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* gizli sekme vb. — form yine çalışır */
  }
}

/** Form e-postasına eklenecek alanlar. */
export function attributionFields(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const a = safeGet();
  if (!a) return { "Geliş kaynağı": "bilinmiyor" };
  return {
    "Geliş kaynağı": a.utm ? `${a.kaynak} (utm: ${a.utm})` : a.kaynak,
    "İlk açılan sayfa": a.sayfa,
  };
}
