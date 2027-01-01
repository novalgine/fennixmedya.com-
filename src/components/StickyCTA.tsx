"use client";
import { useEffect, useRef, useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";
import MagneticWrapper from "./MagneticWrapper";
import CtaButton from "@/components/CtaButton";

const WHATSAPP_NUMBER = "905467407084";
const WHATSAPP_MESSAGE = encodeURIComponent("Merhaba, web sitenizden ulaşıyorum. Bir görüşme ayarlamak istiyorum.");
const PHONE_NUMBER = "+905467407084";

import { useWizard } from "@/components/WizardContext";

const StickyCTA = () => {
  const { openWizard } = useWizard();
  const [visible, setVisible] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // Yanlışlıkla dokunan siteden çıkmasın: ilk tık pencereyi açar, ikinci tık WhatsApp'a gider
  const [waOpen, setWaOpen] = useState(false);
  const waRef = useRef<HTMLDivElement>(null);
  const waButtonRef = useRef<HTMLButtonElement>(null);
  const waLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!waOpen) return;
    waLinkRef.current?.focus({ preventScroll: true });
    const onPointer = (e: PointerEvent) => {
      if (!waRef.current?.contains(e.target as Node)) setWaOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setWaOpen(false);
      waButtonRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [waOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Breakpoint takibi: resize dinlemekten ucuz, yalnızca eşikte tetiklenir
    const mql = window.matchMedia("(max-width: 767px)");
    const onBreakpoint = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile(e.matches);
    onBreakpoint(mql);
    mql.addEventListener("change", onBreakpoint);

    // Watch for form section
    const observer = new IntersectionObserver(
      ([entry]) => {
        setFormInView(entry.isIntersecting);
      },
      { rootMargin: "0px", threshold: 0.1 }
    );

    const formElement = document.getElementById("basvuru");
    if (formElement) observer.observe(formElement);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      mql.removeEventListener("change", onBreakpoint);
      if (formElement) observer.unobserve(formElement);
    };
  }, []);

  const handleMainCTA = () => {
    openWizard();
    if (typeof window.trackEvent === "function") {
      window.trackEvent("sticky_cta_click", { section: "sticky" });
    }
  };

  const toggleWhatsApp = () => {
    if (!waOpen && typeof window.trackEvent === "function") {
      window.trackEvent("whatsapp_open", { source: "sticky_cta" });
    }
    setWaOpen(!waOpen);
  };

  const trackWhatsApp = () => {
    setWaOpen(false);
    if (typeof window.trackEvent === "function") {
      window.trackEvent("whatsapp_click", { source: "sticky_cta" });
    }
  };

  const trackCall = () => {
    if (typeof window.trackEvent === "function") {
      window.trackEvent("phone_call_click", { source: "sticky_cta" });
    }
  };

  if (!visible || formInView) return null;

  return (
    <div className="fixed bottom-[calc(1rem+var(--cerez-h,0px))] md:bottom-[4.5rem] right-4 sm:right-8 z-50 animate-fade-in-up flex items-center gap-2.5">
      {/* Mobile: Phone Call Link */}
      {isMobile && (
        <a
          href={`tel:${PHONE_NUMBER}`}
          onClick={trackCall}
          className="w-12 h-12 rounded-full bg-card hover:bg-secondary text-ash hover:text-foreground flex items-center justify-center shadow-xl transition-all active:scale-90 border border-ash/25"
          aria-label="Hemen arayın"
        >
          <Phone className="w-5 h-5" aria-hidden />
        </a>
      )}

      {/* WhatsApp: düğme → küçük pencere → WhatsApp */}
      <div ref={waRef}>
        {waOpen && (
          <div
            role="dialog"
            aria-label="WhatsApp'tan yazın"
            className="absolute bottom-full right-0 mb-3 w-[min(19rem,calc(100vw-2rem))] rounded-2xl border border-border bg-card p-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => {
                setWaOpen(false);
                waButtonRef.current?.focus({ preventScroll: true });
              }}
              aria-label="Kapat"
              className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" aria-hidden />
            </button>
            <p className="font-heading text-xl font-bold text-foreground pr-8">WhatsApp&apos;tan yazın</p>
            <p className="mt-1.5 mb-4 text-sm leading-relaxed text-muted-foreground">
              Mesajınız doğrudan bana gelir, Semih&apos;e.
            </p>
            <a
              ref={waLinkRef}
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWhatsApp}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] font-semibold text-black hover:bg-[#20bd5a] transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden /> WhatsApp&apos;ı aç
            </a>
          </div>
        )}
        <button
          ref={waButtonRef}
          type="button"
          onClick={toggleWhatsApp}
          aria-expanded={waOpen}
          aria-haspopup="dialog"
          aria-label="WhatsApp ile yazın"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-xl transition-all active:scale-90 border border-green-400/30"
        >
          <MessageCircle className="w-5 h-5" aria-hidden />
        </button>
      </div>

      {/* Main CTA Button — metin JS branch'inden gelir, CSS'le gizleme yok */}
      {isMobile ? (
        <CtaButton size="md" onClick={handleMainCTA} className="rounded-full text-sm">
          Ücretsiz Görüşme Al →
        </CtaButton>
      ) : (
        <MagneticWrapper>
          <CtaButton size="md" onClick={handleMainCTA} className="rounded-full">
            Görüşme Ayarlayalım →
          </CtaButton>
        </MagneticWrapper>
      )}
    </div>
  );
};

export default StickyCTA;
