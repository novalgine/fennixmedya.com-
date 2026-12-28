"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import MagneticWrapper from "@/components/MagneticWrapper";
import CtaButton from "@/components/CtaButton";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Pause, Play, ChevronDown, Volume2, VolumeX } from "lucide-react";

import { useWizard } from "@/components/WizardContext";

/** Telefon çerçevesinde dönen dikey iş — mesajın kanıtı. Sessiz başlar, dokununca sesi açılır. */
function PhoneFrame() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [sesAcik, setSesAcik] = useState(false);
  const [oynuyor, setOynuyor] = useState(false);

  const duraklat = () => {
    const el = videoRef.current;
    if (!el) return;
    if (!el.src) el.src = "/videos/hero-semih.mp4";
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // @ts-expect-error: saveData deneysel ama yaygın
    if (navigator.connection?.saveData) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.src = "/videos/hero-semih.mp4";
          el.play().catch(() => {});
          io.disconnect();
        }
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Tarayıcılar sesli otomatik oynatmayı engelliyor: ses ancak kullanıcı dokununca açılabilir.
  // Açıldığında videoyu başa sarıyoruz ki cümlenin ortasından değil, baştan duyulsun.
  const sesiDegistir = () => {
    const el = videoRef.current;
    if (!el) return;
    if (!el.src) el.src = "/videos/hero-semih.mp4";
    const acilacak = !sesAcik;
    el.muted = !acilacak;
    if (acilacak) el.currentTime = 0;
    el.play().catch(() => {});
    setSesAcik(acilacak);
    if (typeof window.trackEvent === "function") {
      window.trackEvent("hero_video_unmute", { muted: !acilacak });
    }
  };

  return (
    <div className="relative w-[210px] sm:w-[250px] lg:w-[290px] mx-auto">
      <div className="relative aspect-[9/16] rounded-[2.5rem] border border-white/15 ring-1 ring-white/5 shadow-2xl shadow-black/60 overflow-hidden bg-black">
        <span className="absolute top-4 right-4 z-10 flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse" aria-hidden /> REC
        </span>
        {/* Çentik */}
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full z-10 border border-white/10" />
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          onPlay={() => setOynuyor(true)}
          onPause={() => setOynuyor(false)}
          preload="none"
          poster="/videos/hero-semih.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          aria-label="Semih Hasanoğlu kamera karşısında konuşurken"
        />
        <button
          type="button"
          onClick={duraklat}
          aria-label={oynuyor ? "Videoyu duraklat" : "Videoyu oynat"}
          className="absolute bottom-4 left-4 z-10 flex h-[26px] w-[26px] items-center justify-center rounded-full border border-white/20 bg-black/55 backdrop-blur-sm text-white/90 hover:text-primary hover:border-primary/50 transition-colors cursor-pointer after:absolute after:-inset-2"
        >
          {oynuyor ? (
            <Pause className="w-3 h-3 fill-current" aria-hidden />
          ) : (
            <Play className="w-3 h-3 fill-current" aria-hidden />
          )}
        </button>
        <button
          type="button"
          onClick={sesiDegistir}
          aria-pressed={sesAcik}
          className="absolute bottom-4 right-4 z-10 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 backdrop-blur-sm px-3 py-1.5 text-white/90 hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
        >
          {sesAcik ? (
            <Volume2 className="w-3.5 h-3.5" aria-hidden />
          ) : (
            <VolumeX className="w-3.5 h-3.5" aria-hidden />
          )}
          <span className="font-mono text-[9px] uppercase tracking-widest">
            {sesAcik ? "Ses açık" : "Sesi aç"}
          </span>
        </button>
      </div>
      <p className="mt-4 text-center text-sm text-muted-foreground/85 max-w-[280px] mx-auto leading-snug">
        Kendi hesabımdan bir video. Sesini açabilirsiniz.
      </p>
    </div>
  );
}

const HeroSection = () => {
  const { openWizard } = useWizard();
  const [showVideo, setShowVideo] = useState(false);

  const handleCTAClick = useCallback(() => {
    openWizard();
    if (typeof window.trackEvent === "function") {
      window.trackEvent("hero_cta_click", { section: "hero" });
    }
  }, [openWizard]);

  const handleVideoClick = () => {
    setShowVideo(true);
    if (typeof window.trackEvent === "function") {
      window.trackEvent("vsl_video_click", { section: "hero" });
    }
  };

  return (
    <section className="relative min-h-[100dvh] w-full flex flex-col overflow-hidden bg-background">
      {/* Statik altın ışık — foto/parallax yerine */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 15% 100%, hsl(43 45% 65% / 0.12) 0%, transparent 55%), radial-gradient(ellipse 60% 40% at 90% 0%, hsl(43 45% 65% / 0.05) 0%, transparent 60%)",
        }}
      />

      <div className="container-page relative z-10 my-auto pt-20 pb-16">
        <div className="grid gap-y-8 lg:gap-x-8 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-[1fr_auto_auto_1fr]">
          {/* Telefonda sıra: başlık → video → metin. Masaüstünde metin solda, video sağda. */}
          <div className="lg:col-start-1 lg:row-start-2">
            <p className="font-heading font-semibold text-sm uppercase tracking-[0.25em] text-primary mb-4 lg:mb-6">
              Videograf · İstanbul
            </p>
            <h1 className="text-poster">
              <span className="block text-foreground">İşinizi anlatmak{" "}</span>
              <span className="block text-gradient-gold">
                bu kadar zor{" "}
                <br />
                olmamalı.
              </span>
            </h1>
          </div>

          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-center">
            <PhoneFrame />
          </div>

          <div className="lg:col-start-1 lg:row-start-3">
            <div className="text-muted-foreground text-lg md:text-xl max-w-xl mb-8 leading-relaxed space-y-4">
              <p>
                İşinizi yıllardır yapıyorsunuz. Ama konu bunu bir dakikalık bir videoda anlatmaya
                geldiğinde işler biraz değişiyor.
              </p>
              <p>
                Ne anlatacağınızı birlikte belirliyor, kamera karşısında sizi yönlendiriyor ve
                çekimden kurguya kadar tüm süreci üstleniyorum.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-5">
              <MagneticWrapper>
                <CtaButton href="#portfolyo" className="w-full sm:w-auto">
                  İşlerimi İzleyin
                </CtaButton>
              </MagneticWrapper>
              <MagneticWrapper>
                <CtaButton
                  variant="secondary"
                  onClick={handleCTAClick}
                  aria-label="Görüşelim: 15 dakikalık görüşme ayarlayın"
                  className="w-full sm:w-auto"
                >
                  Görüşelim →
                </CtaButton>
              </MagneticWrapper>
            </div>

            <button
              onClick={handleVideoClick}
              className="inline-flex items-center gap-2 text-primary hover:text-gold-light text-sm font-medium underline-offset-4 hover:underline transition-colors mb-6 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden />
              Vizyonumu izleyin — 3 dk
            </button>

            <p className="text-sm text-muted-foreground mb-8 max-w-md leading-relaxed">
              Görüşme 15 dakika sürüyor, ücret almıyorum ve sonrasında devam etmek zorunda
              değilsiniz.
            </p>

            {/* Gerçek referans bandı */}
            <a href="#referanslar" className="inline-flex items-center gap-3 group/band">
              <span className="flex -space-x-3">
                {["esranur", "orhan", "mukaddes"].map((id) => (
                  <span key={id} className="block w-9 h-9 rounded-full border-2 border-background overflow-hidden">
                    <Image src={`/videos/referans/${id}.jpg`} alt="" width={72} height={72} className="w-full h-full object-cover" />
                  </span>
                ))}
              </span>
              <span className="text-sm text-muted-foreground font-medium group-hover/band:text-foreground transition-colors">
                <strong className="text-foreground">500&apos;den fazla video</strong> teslim ettim —
                müşterilerimi dinleyin
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 md:bottom-6 inset-x-0 w-full flex-col items-center justify-center animate-scroll-cue hover:opacity-100 transition-opacity z-10 pointer-events-none hidden md:flex">
        <span className="text-[10px] md:text-xs uppercase tracking-widest text-muted-foreground mb-1 font-medium pl-[0.1em]">Aşağı Kaydırın</span>
        <ChevronDown className="w-5 h-5 text-muted-foreground" aria-hidden />
      </div>

      {/* VSL Video Dialog */}
      <Dialog open={showVideo} onOpenChange={setShowVideo}>
        <DialogContent className="max-w-6xl bg-transparent border-0 shadow-none p-0">
          <DialogTitle className="sr-only">Fennix Medya — Vizyonum</DialogTitle>
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 mb-6">
            <iframe
              src="https://www.youtube.com/embed/t1edyqgT1UQ?autoplay=1&mute=0&rel=0&start=1&modestbranding=1"
              title="Fennix Medya — Vizyonum"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <CtaButton
            className="mx-auto"
            onClick={() => {
              setShowVideo(false);
              handleCTAClick();
            }}
          >
            Görüşme Ayarlayalım →
          </CtaButton>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default HeroSection;
