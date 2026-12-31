"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Film,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

const heroVideos = [
  {
    id: "video02",
    src: "/videos/video02.mp4",
    title: "Software Saathi Showcase",
    subtitle: "Film 02 · Featured Story",
    aspect: "aspect-[4/5]",
    badge: "Featured Film",
  },
  {
    id: "video01",
    src: "/videos/video01.mp4",
    title: "Entrepreneur Vision",
    subtitle: "Film 01 · Bihar Movement",
    aspect: "aspect-[9/16]",
    badge: "Entrepreneur Film",
  },
];

export function VideoHeroBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  const active = heroVideos[activeIdx];

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !muted;
    setMuted(!muted);
  };

  const switchVideo = (idx: number) => {
    setActiveIdx(idx);
    setPlaying(true);
  };

  return (
    <section className="relative w-full overflow-hidden pt-6 pb-10 sm:pt-8 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center lg:min-h-[calc(100vh-120px)] lg:max-h-[820px]">
          {/* LEFT — Bold Tricolor Editorial Panel */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-zinc-100">
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#FF9933]" />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              </span>
              <span>A Subsidiary of TechSeva IT Solutions · Made in India</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-bold tracking-[-0.04em] leading-[1.03] text-white">
              Software{" "}
              <span className="text-gradient-accent">Saathi.</span>
              <br />
              <span className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-zinc-200 leading-[1.12]">
                Your Ideas. Our Technology. Infinite Possibilities.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              From custom ERP &amp; SaaS platforms and mobile apps to AI-powered
              automation — watch our story and discover how we build digital
              ventures that scale from Bihar to the world.
            </p>

            {/* Interactive Film Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl pt-1">
              {heroVideos.map((v, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => switchVideo(idx)}
                    className={`group text-left rounded-2xl border p-4 transition-all duration-200 flex items-center gap-3.5 ${
                      isSelected
                        ? "border-[#FF9933]/60 bg-gradient-to-r from-[#FF9933]/15 via-white/[0.05] to-[#138808]/15 shadow-lg"
                        : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div
                      className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center border ${
                        isSelected
                          ? "bg-[#FF9933]/20 border-[#FF9933]/40 text-[#FF9933]"
                          : "bg-white/[0.05] border-white/10 text-zinc-400 group-hover:text-white"
                      }`}
                    >
                      <Film className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate flex items-center gap-1.5">
                        {v.title}
                        {isSelected && (
                          <Sparkles className="h-3.5 w-3.5 text-[#22c55e] shrink-0" />
                        )}
                      </div>
                      <div className="text-[11px] text-zinc-400">
                        {v.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#hero-showcase"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/[0.1] transition"
              >
                Explore More
                <ArrowDown className="h-4 w-4 text-[#FF9933]" />
              </a>
            </div>
          </div>

          {/* RIGHT — Exact Natural Aspect Ratio Portrait Cinema Frame (ZERO cropping, ZERO black gap!) */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <div className="relative p-[2.5px] rounded-[2rem] max-w-full bg-gradient-to-b from-[#FF9933] via-white to-[#138808] shadow-[0_32px_90px_-20px_rgba(255,153,51,0.3),0_32px_90px_-20px_rgba(19,136,8,0.32)]">
              <div
                className={`relative overflow-hidden rounded-[1.85rem] bg-black h-[54vh] sm:h-[66vh] lg:h-[72vh] max-h-[620px] max-w-[90vw] ${active.aspect}`}
              >
                <video
                  ref={videoRef}
                  key={active.src}
                  src={active.src}
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover"
                />

                {/* Subtle top badge */}
                <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] animate-pulse" />
                  {active.badge}
                </div>

                {/* Compact Bottom Controls */}
                <div className="absolute bottom-3 inset-x-3 z-20 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={playing ? "Pause video" : "Play video"}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white hover:bg-black/85 transition"
                  >
                    {playing ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4 ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/20 px-3.5 text-xs font-semibold text-white hover:bg-black/85 transition"
                  >
                    {muted ? (
                      <>
                        <VolumeX className="h-4 w-4 text-[#FF9933]" />
                        Unmute
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-4 w-4 text-[#22c55e]" />
                        Sound On
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tricolor Divider */}
      <div className="tricolor-bar-soft mt-10" aria-hidden="true" />
    </section>
  );
}
