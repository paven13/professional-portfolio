"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { siteContent } from "@/data/content";

export function ShowreelSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showPlaceholderSlate, setShowPlaceholderSlate] = useState(false);

  const hasVideoFile = Boolean(siteContent.showreel.videoSrc);

  const handlePlayTrigger = () => {
    if (!hasVideoFile) {
      setShowPlaceholderSlate(true);
      return;
    }

    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      void vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void el.requestFullscreen();
    }
  };

  return (
    <section
      id="showreel"
      data-header-theme="dark"
      aria-label="Cinematography Showreel"
      className="bg-[#0C0C0C] px-4 py-16 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#E59A3C] uppercase">
              {siteContent.showreel.eyebrow}
            </p>
            <h2 className="font-display mt-1 text-[54px] leading-[0.9] uppercase text-white md:text-[76px]">
              {siteContent.showreel.title}
            </h2>
          </div>
          <p className="max-w-[420px] text-xs leading-relaxed text-[#999999] md:text-sm">
            {siteContent.showreel.caption}
          </p>
        </div>

        {/* Theatrical 16:9 Showreel Player */}
        <div
          ref={containerRef}
          className="group relative aspect-video w-full overflow-hidden rounded-[10px] border border-white/12 bg-[#121212]"
        >
          {hasVideoFile ? (
            <video
              ref={videoRef}
              src={siteContent.showreel.videoSrc}
              poster={siteContent.showreel.posterImage}
              muted={isMuted}
              playsInline
              preload="metadata"
              onEnded={() => setIsPlaying(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={siteContent.showreel.posterImage}
              alt={siteContent.showreel.posterAlt}
              fill
              sizes="(max-width: 768px) 94vw, 1320px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
          )}

          {/* Moody vignette overlay */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 transition-opacity duration-300 ${
              isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
            }`}
          />

          {/* Top Slate Info */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 md:p-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-white/90 uppercase backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E59A3C]" />
              {hasVideoFile ? "MASTER REEL" : "SHOWREEL PLACEHOLDER"}
            </span>
            <span className="text-[11px] font-medium tracking-[0.18em] text-white/75 uppercase">
              {siteContent.showreel.durationLabel}
            </span>
          </div>

          {/* Center Custom Play Trigger */}
          {!isPlaying && !showPlaceholderSlate && (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
              <button
                type="button"
                onClick={handlePlayTrigger}
                aria-label="Play cinematography showreel"
                className="group/play relative flex h-20 w-20 items-center justify-center rounded-full border border-[#E59A3C]/80 bg-black/55 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-[#E59A3C] hover:bg-[#E59A3C] hover:text-[#0C0C0C] md:h-24 md:w-24"
              >
                <Play
                  className="ml-1 h-7 w-7 fill-current md:h-8 md:w-8"
                  aria-hidden="true"
                />
              </button>
              <span className="mt-4 text-[11px] font-medium tracking-[0.26em] text-white/90 uppercase">
                Play Showreel
              </span>
              {!hasVideoFile && (
                <span className="mt-2 rounded bg-black/70 px-2.5 py-1 text-[11px] text-[#E59A3C]">
                  {siteContent.showreel.placeholderNotice}
                </span>
              )}
            </div>
          )}

          {/* Video Controls when playing */}
          {hasVideoFile && isPlaying && (
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/90 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:p-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePlayTrigger}
                  aria-label="Pause showreel"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
                >
                  <Pause className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute showreel" : "Mute showreel"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
                >
                  {isMuted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="Toggle fullscreen"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Placeholder Slate Modal when no video file is provided yet */}
          {showPlaceholderSlate && !hasVideoFile && (
            <div
              role="dialog"
              aria-label="Showreel file placeholder notice"
              className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/88 p-6 text-center backdrop-blur-md"
            >
              <button
                type="button"
                onClick={() => setShowPlaceholderSlate(false)}
                aria-label="Close showreel placeholder"
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#E59A3C] hover:text-[#E59A3C]"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="text-[11px] font-medium tracking-[0.28em] text-[#E59A3C] uppercase">
                Showreel Ready for Client Cut
              </p>
              <h3 className="font-display mt-2 text-4xl uppercase text-white md:text-6xl">
                {siteContent.showreel.placeholderNotice}
              </h3>
              <p className="mt-3 max-w-[520px] text-xs leading-relaxed text-[#B5B5B5] md:text-sm">
                Once Arrshan exports his master reel (1080p/4K MP4), place it at{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">
                  /public/assets/videos/showreel.mp4
                </code>{" "}
                and update <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">videoSrc</code> in{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-white">data/content.ts</code>.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={siteContent.brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#E59A3C] px-6 py-2.5 text-xs font-semibold tracking-wider text-[#0C0C0C] uppercase transition-opacity hover:opacity-90"
                >
                  Watch Reels on Instagram
                </a>
                <Link
                  href="/work"
                  className="rounded-full border border-white/30 px-6 py-2.5 text-xs font-medium tracking-wider text-white uppercase hover:border-[#E59A3C] hover:text-[#E59A3C]"
                >
                  Browse Categorized Work
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
