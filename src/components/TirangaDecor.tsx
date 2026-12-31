"use client";

import React from "react";
import { AshokaChakra } from "./AshokaChakra";

const tickerItems = [
  { text: "TECHSEVA IT SOLUTIONS → SOFTWARE SAATHI", dot: "bg-[#FF9933]" },
  { text: "MADE IN INDIA · BUILT FOR THE WORLD", dot: "bg-white" },
  { text: "500+ CLIENTS SERVED", dot: "bg-[#22c55e]" },
  { text: "500+ PROJECTS LAUNCHED", dot: "bg-[#FF9933]" },
  { text: "316 GITHUB REPOSITORIES", dot: "bg-white" },
  { text: "100+ LIVE CLIENT SYSTEMS", dot: "bg-[#22c55e]" },
  { text: "AI-POWERED SOFTWARE & AUTOMATION", dot: "bg-[#FF9933]" },
  { text: "MADHUBANI, BIHAR · GLOBAL DELIVERY", dot: "bg-white" },
];

export function TirangaTicker() {
  const loop = [...tickerItems, ...tickerItems];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#FF9933]/12 via-[#060b1d]/95 to-[#138808]/14 py-3.5 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#040712] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#040712] to-transparent"
      />

      <div className="animate-marquee flex items-center gap-8">
        {loop.map((item, idx) => (
          <div
            key={`${item.text}-${idx}`}
            className="inline-flex shrink-0 items-center gap-3 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-zinc-100"
          >
            <span className={`h-2 w-2 rounded-full ${item.dot} shadow-sm`} />
            <span>{item.text}</span>
            {idx % 3 === 1 && (
              <AshokaChakra className="h-3.5 w-3.5 text-blue-400 ml-2" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function TirangaSilkWave() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden py-4 pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-14 sm:h-20"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="tiranga-saffron" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FF9933" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF9933" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FF9933" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tiranga-white" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="tiranga-green" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#138808" stopOpacity="0" />
            <stop offset="50%" stopColor="#22C55E" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#138808" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 44 C 360 4, 720 84, 1080 34 C 1260 12, 1380 28, 1440 44"
          stroke="url(#tiranga-saffron)"
          strokeWidth="2.5"
        />
        <path
          d="M0 60 C 360 20, 720 100, 1080 50 C 1260 28, 1380 44, 1440 60"
          stroke="url(#tiranga-white)"
          strokeWidth="2"
        />
        <path
          d="M0 76 C 360 36, 720 116, 1080 66 C 1260 44, 1380 60, 1440 76"
          stroke="url(#tiranga-green)"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
