"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { SpotlightCard } from "./MotionPrimitives";

export function AnimatedCounter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1300;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <SpotlightCard className="rounded-2xl p-6 sm:p-8 text-center">
      <div ref={ref}>
        <div className="text-4xl sm:text-5xl font-bold tracking-tight text-gradient-accent">
          {count}
          {suffix}
        </div>
        <div className="mt-2 text-xs sm:text-sm font-medium uppercase tracking-wider text-slate-400">
          {label}
        </div>
      </div>
    </SpotlightCard>
  );
}
