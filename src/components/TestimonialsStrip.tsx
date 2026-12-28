"use client";
import { track } from "@/lib/track";
import { useState, useCallback } from "react";
import Image from "next/image";
import VideoLightbox from "@/components/VideoLightbox";
import { Quote, Play } from "lucide-react";
import SectionHeading from "./SectionHeading";
import GoogleReviews from "./GoogleReviews";
import { testimonialsData } from "@/data/testimonials";

/* ── Video Modal ── */

/* ── Ana Bileşen ── */
const TestimonialsStrip = () => {
    const [activeVideo, setActiveVideo] = useState<{ src: string; name: string } | null>(null);

    const openModal = useCallback((src: string, name: string) => {
        track("video_play", { kind: "referans", name });
        setActiveVideo({ src, name });
    }, []);

    const closeModal = useCallback(() => setActiveVideo(null), []);

    return (
        <>
            <section id="referanslar" className="section-spacing bg-surface">
                <div className="container-page">
                    <SectionHeading
                        eyebrow="Referanslar"
                        title="Müşterilerim Ne Diyor?"
                        sub="Kendi ağızlarından. Kurgusuz, senaryosuz."
                    />

                    {/* Telefonda yana kaydırılır: alt alta dört kart sayfayı çok uzatıyordu */}
                    <div className="md:grid md:grid-cols-2 gap-4 md:gap-6 max-md:flex max-md:overflow-x-auto max-md:snap-x max-md:snap-mandatory max-md:-mx-5 max-md:px-5 max-md:pb-3">
                        {testimonialsData.map((t, i) => (
                            <div
                                key={i}
                                className="max-md:w-[85%] max-md:shrink-0 max-md:snap-center group card-surface p-6 sm:p-8 flex flex-col justify-between gap-5 hover:border-primary/30 transition-all duration-500"
                            >
                                {/* Quote */}
                                <div className="flex items-start gap-3">
                                    <Quote className="w-6 h-6 text-primary/40 shrink-0 mt-1 rotate-180" />
                                    <p className="text-foreground/80 text-sm md:text-base font-medium italic leading-relaxed">
                                        &quot;{t.quote}&quot;
                                    </p>
                                </div>

                                {/* Client Info + Play */}
                                <div className="flex items-center justify-between pt-4 border-t border-border/30 mt-4">
                                    <div className="flex items-center gap-3">
                                        <Image src={t.poster} alt={t.name} width={80} height={80} className="w-10 h-10 rounded-full border border-border/50 object-cover shrink-0" />
                                        <div>
                                            <p className="font-heading font-bold text-base text-foreground">{t.name}</p>
                                            <p className="text-muted-foreground text-xs font-medium italic mt-1">{t.title}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => openModal(t.videoSrc, t.name)}
                                        className="flex shrink-0 items-center justify-center w-10 h-10 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-full transition-all duration-300 border border-primary/20 hover:scale-110 shadow-lg cursor-pointer group-hover:bg-primary/20"
                                        aria-label={`${t.name} referans videosunu izle`}
                                        title="Videoyu İzle"
                                    >
                                        <Play className="w-4 h-4 ml-0.5 fill-current" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <GoogleReviews />
                </div>
            </section>

            {/* Modal */}
            <VideoLightbox
                open={activeVideo !== null}
                onOpenChange={(o) => !o && closeModal()}
                src={activeVideo?.src ?? ""}
                title={`${activeVideo?.name ?? ""} referans videosu`}
            />
        </>
    );
};

export default TestimonialsStrip;

