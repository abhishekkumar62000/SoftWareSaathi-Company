"use client";

import React from "react";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#040712]"
    >
      {/* Top Saffron Aurora Glow */}
      <div className="absolute -top-48 -left-24 h-[520px] w-[760px] rounded-full bg-[#FF9933]/14 blur-[140px]" />

      {/* Center Ashoka Chakra Navy-Blue Ambient Glow */}
      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 h-[480px] w-[820px] rounded-full bg-[#1D4ED8]/10 blur-[150px]" />

      {/* Right / Bottom India Green Aurora Glow */}
      <div className="absolute top-[38%] -right-28 h-[540px] w-[700px] rounded-full bg-[#138808]/16 blur-[145px]" />

      {/* Subtle Secondary Bottom Tricolor Wash */}
      <div className="absolute bottom-[-160px] left-[22%] h-[420px] w-[520px] rounded-full bg-[#FF9933]/8 blur-[140px]" />
      <div className="absolute bottom-[-160px] right-[18%] h-[420px] w-[520px] rounded-full bg-[#138808]/10 blur-[140px]" />

      {/* Architectural grid */}
      <div className="absolute inset-0 bg-grid-pattern mask-radial-fade opacity-70" />

      {/* Tactile grain */}
      <div className="absolute inset-0 bg-noise" />
    </div>
  );
}
