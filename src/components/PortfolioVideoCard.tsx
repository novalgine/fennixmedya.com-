"use client";
import { track } from "@/lib/track";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import VideoSchema from "./VideoSchema";
import type { PortfolioItem } from "@/data/portfolio";

export default function PortfolioVideoCard({ project, isVertical }: { project: PortfolioItem, isVertical: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const posterSrc = project.thumbnailSrc || "";

  const handlePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    // iOS: src ataması ve play() aynı kullanıcı jesti içinde senkron olmalı,
    // yoksa Safari sesli oynatmayı engeller
    v.src = project.videoSrc;
    v.play().catch(() => {});
    track("video_play", { kind: "portfolyo", id: project.id });
    setPlaying(true);
  };

  return (
    <div className={`group card-surface overflow-hidden hover:border-primary/40 transition-all duration-500 shadow-xl flex flex-col ${isVertical ? 'md:row-span-2' : 'md:col-span-2 lg:col-span-2'}`}>
      <VideoSchema
        name={project.title}
        description={project.description}
        thumbnailUrl={`https://fennixmedya.com${posterSrc}`}
        contentUrl={`https://fennixmedya.com${project.videoSrc}`}
        uploadDate={project.uploadDate}
      />
      <div className={`relative bg-black flex-1 ${isVertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
        <video
          ref={videoRef}
          title={project.title}
          className="w-full h-full object-cover opacity-80 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.02] group-hover:brightness-110"
          controls={playing}
          playsInline
          preload="none"
          poster={posterSrc}
          aria-label={project.title}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`${project.title} videosunu oynat`}
            className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer group/play"
          >
            <span className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center border border-white/20 shadow-xl transition-transform duration-300 group-hover/play:scale-110">
              <Play className="w-7 h-7 text-black fill-black ml-1" />
            </span>
          </button>
        )}
      </div>
      <div className="p-4 md:p-6 bg-card">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] md:text-xs px-2 md:px-3 py-1 whitespace-nowrap bg-primary/10 text-primary rounded-full font-bold uppercase tracking-wider">{project.category}</span>
          <span className="text-xs font-medium text-muted-foreground">{project.format}</span>
        </div>
        <h3 className="font-heading text-lg md:text-xl font-bold text-foreground">{project.title}</h3>
        {project.subtitle && (
          <p className="mt-1 text-sm text-muted-foreground">{project.subtitle}</p>
        )}
        {/* Yapay zekâ tarayıcıları videoyu izleyemez, metni okur — açıklama görünür durur */}
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground/70">
          {project.description} Çekim ve kurgu: Semih Hasanoğlu.
        </p>
      </div>
    </div>
  );
}
