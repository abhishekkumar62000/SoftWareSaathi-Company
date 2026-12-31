"use client";

import React from "react";

const SPOKES = Array.from({ length: 24 }, (_, i) => i * 15);

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#040712]"
    >
      {/* Top Saffron Aurora Glow */}
      <div className="absolute -top-44 -left-24 h-[540px] w-[780px] rounded-full bg-[#FF9933]/18 blur-[140px]" />

      {/* Center Ashoka Chakra Royal Navy-Blue Ambient Glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 h-[520px] w-[860px] rounded-full bg-[#1D4ED8]/14 blur-[150px]" />

      {/* Right / Bottom India Green Aurora Glow */}
      <div className="absolute top-[36%] -right-28 h-[560px] w-[740px] rounded-full bg-[#138808]/20 blur-[145px]" />

      {/* Secondary Bottom Tricolor Balance Wash */}
      <div className="absolute bottom-[-160px] left-[20%] h-[420px] w-[540px] rounded-full bg-[#FF9933]/10 blur-[140px]" />
      <div className="absolute bottom-[-160px] right-[16%] h-[420px] w-[540px] rounded-full bg-[#22C55E]/12 blur-[140px]" />

      {/* Subtle Rotating 24-Spoke Ashoka Chakra Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[680px] w-[680px] sm:h-[820px] sm:w-[820px] opacity-[0.045]">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full text-blue-400 animate-[spin_90s_linear_infinite]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="3.5" />
          <circle cx="100" cy="100" r="82" stroke="currentColor" strokeWidth="1" />
          <circle cx="100" cy="100" r="14" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="100" cy="100" r="5" fill="currentColor" />
          {SPOKES.map((angle) => (
            <line
              key={angle}
              x1="100"
              y1="100"
              x2="100"
              y2="14"
              stroke="currentColor"
              strokeWidth="1.6"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </svg>
      </div>

      {/* Architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern mask-radial-fade opacity-70" />

      {/* Tactile grain */}
      <div className="absolute inset-0 bg-noise" />
    </div>
  );
}
