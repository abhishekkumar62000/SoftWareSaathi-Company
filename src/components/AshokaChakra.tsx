import React from "react";

const SPOKES = Array.from({ length: 24 }, (_, i) => i * 15);

export function AshokaChakra({
  className = "h-5 w-5",
  spin = true,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} ${spin ? "animate-[spin_18s_linear_infinite]" : ""}`}
    >
      <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="4" />
      <circle cx="50" cy="50" r="8" stroke="currentColor" strokeWidth="3" />
      <circle cx="50" cy="50" r="3.5" fill="currentColor" />
      {SPOKES.map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="50"
          x2="50"
          y2="8"
          stroke="currentColor"
          strokeWidth="2"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  );
}
