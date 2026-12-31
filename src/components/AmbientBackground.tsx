"use client";

import React from "react";

const SPOKES = Array.from({ length: 24 }, (_, i) => i * 15);

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#040712]"
      style={{
        backgroundImage: [
          "radial-gradient(620px circle at 10% 8%, rgba(255, 153, 51, 0.14), transparent 70%)",
          "radial-gradient(680px circle at 50% 30%, rgba(29, 78, 216, 0.12), transparent 70%)",
          "radial-gradient(620px circle at 92% 48%, rgba(19, 136, 8, 0.16), transparent 70%)",
          "radial-gradient(500px circle at 25% 95%, rgba(255, 153, 51, 0.08), transparent 70%)",
          "radial-gradient(500px circle at 80% 95%, rgba(34, 197, 94, 0.10), transparent 70%)",
        ].join(", "),
      }}
    >
      {/* Subtle Rotating 24-Spoke Ashoka Chakra Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[520px] w-[520px] sm:h-[760px] sm:w-[760px] opacity-[0.045] will-change-transform">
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
    </div>
  );
}
