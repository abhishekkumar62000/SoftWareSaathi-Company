"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { AshokaChakra } from "./AshokaChakra";

type BurstStyle = "chrysanthemum" | "double-ring" | "willow" | "starburst";

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  style: BurstStyle;
  trail: { x: number; y: number }[];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  drag: number;
  gravity: number;
  color: string;
  size: number;
  twinkle: boolean;
}

const PALETTES = [
  ["#FF9933", "#FFD08A", "#FFFFFF"], // Saffron & Gold
  ["#FFFFFF", "#93C5FD", "#60A5FA"], // White & Chakra Blue
  ["#22C55E", "#86EFAC", "#FFFFFF"], // India Green & White
  ["#FF9933", "#FFFFFF", "#22C55E"], // Full Tiranga Burst
  ["#FDE047", "#FDBA74", "#FFFFFF"], // Warm Festive Gold
];

const STYLES: BurstStyle[] = [
  "chrysanthemum",
  "double-ring",
  "willow",
  "starburst",
];

export function TricolorFireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rocketsRef = useRef<Rocket[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const timersRef = useRef<number[]>([]);
  const [active, setActive] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const spawnRocket = useCallback(
    (
      width: number,
      height: number,
      zone?: "left" | "right" | "center",
      forcedStyle?: BurstStyle
    ) => {
      const chosenZone =
        zone ||
        (Math.random() < 0.45
          ? "left"
          : Math.random() < 0.9
          ? "right"
          : "center");

      const x =
        chosenZone === "left"
          ? width * (0.06 + Math.random() * 0.22)
          : chosenZone === "right"
          ? width * (0.72 + Math.random() * 0.22)
          : width * (0.38 + Math.random() * 0.24);

      const y = height + 10;
      const targetY = height * (0.12 + Math.random() * 0.34);
      const style =
        forcedStyle || STYLES[Math.floor(Math.random() * STYLES.length)];

      rocketsRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -(10 + Math.random() * 3.8),
        targetY,
        style,
        trail: [],
      });
    },
    []
  );

  const explode = useCallback((x: number, y: number, style: BurstStyle) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

    if (style === "double-ring") {
      // Outer Saffron Ring
      const outerCount = 46;
      for (let i = 0; i < outerCount; i++) {
        const angle = (Math.PI * 2 * i) / outerCount;
        const speed = 5.2 + Math.random() * 0.8;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011,
          drag: 0.96,
          gravity: 0.045,
          color: "#FF9933",
          size: 2.2,
          twinkle: true,
        });
      }
      // Middle White Ring
      const midCount = 34;
      for (let i = 0; i < midCount; i++) {
        const angle = (Math.PI * 2 * i) / midCount + 0.08;
        const speed = 3.4 + Math.random() * 0.6;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012,
          drag: 0.96,
          gravity: 0.045,
          color: "#FFFFFF",
          size: 1.9,
          twinkle: false,
        });
      }
      // Inner India Green Core
      const innerCount = 24;
      for (let i = 0; i < innerCount; i++) {
        const angle = (Math.PI * 2 * i) / innerCount;
        const speed = 1.8 + Math.random() * 0.5;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.013,
          drag: 0.96,
          gravity: 0.045,
          color: "#22C55E",
          size: 2,
          twinkle: true,
        });
      }
      return;
    }

    if (style === "willow") {
      // Long graceful golden/saffron weeping willow trails
      const count = 72;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.1;
        const speed = 1.4 + Math.random() * 4.2;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.0075 + Math.random() * 0.005,
          drag: 0.955,
          gravity: 0.075,
          color: i % 3 === 0 ? "#FFFFFF" : "#FDE047",
          size: 2.1,
          twinkle: true,
        });
      }
      return;
    }

    if (style === "starburst") {
      // High-energy twinkling stardust burst
      const count = 95;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 6.4;
        const color = palette[Math.floor(Math.random() * palette.length)];
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.01,
          drag: 0.968,
          gravity: 0.05,
          color,
          size: 1.5 + Math.random() * 2.2,
          twinkle: true,
        });
      }
      return;
    }

    // Classic Chrysanthemum
    const count = 82;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 1.8 + Math.random() * 5.2;
      const color = palette[Math.floor(Math.random() * palette.length)];
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.01 + Math.random() * 0.009,
        drag: 0.965,
        gravity: 0.055,
        color,
        size: 1.6 + Math.random() * 1.8,
        twinkle: Math.random() < 0.5,
      });
    }
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const triggerShow = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    clearScheduled();
    setActive(true);
    setShowToast(true);

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Opening Salvo (0s)
    spawnRocket(w, h, "left", "double-ring");
    spawnRocket(w, h, "right", "starburst");

    // 13-Second Choreographed Timeline
    const cues: {
      ms: number;
      zone: "left" | "right" | "center";
      style?: BurstStyle;
    }[] = [
      { ms: 420, zone: "center", style: "willow" },
      { ms: 900, zone: "left", style: "chrysanthemum" },
      { ms: 1350, zone: "right", style: "double-ring" },
      { ms: 1950, zone: "left", style: "willow" },
      { ms: 2500, zone: "right", style: "starburst" },
      { ms: 3150, zone: "center", style: "double-ring" },
      { ms: 3800, zone: "left", style: "starburst" },
      { ms: 4400, zone: "right", style: "willow" },
      { ms: 5100, zone: "left", style: "double-ring" },
      { ms: 5750, zone: "right", style: "chrysanthemum" },
      { ms: 6450, zone: "center", style: "starburst" },
      { ms: 7150, zone: "left", style: "willow" },
      { ms: 7850, zone: "right", style: "double-ring" },
      { ms: 8600, zone: "left", style: "chrysanthemum" },
      { ms: 9250, zone: "right", style: "starburst" },
      // Grand Finale Salvo (10s - 12s)
      { ms: 10000, zone: "left", style: "double-ring" },
      { ms: 10180, zone: "right", style: "double-ring" },
      { ms: 10600, zone: "center", style: "willow" },
      { ms: 11200, zone: "left", style: "starburst" },
      { ms: 11350, zone: "right", style: "starburst" },
    ];

    cues.forEach((cue) => {
      const id = window.setTimeout(() => {
        spawnRocket(window.innerWidth, window.innerHeight, cue.zone, cue.style);
      }, cue.ms);
      timersRef.current.push(id);
    });

    const toastOffId = window.setTimeout(() => {
      setShowToast(false);
    }, 6500);
    timersRef.current.push(toastOffId);

    const endId = window.setTimeout(() => {
      setActive(false);
    }, 13500);
    timersRef.current.push(endId);
  }, [clearScheduled, spawnRocket]);

  useEffect(() => {
    const onStartCelebration = () => {
      triggerShow();
    };

    window.addEventListener(
      "software-saathi:start-celebration",
      onStartCelebration
    );

    return () => {
      window.removeEventListener(
        "software-saathi:start-celebration",
        onStartCelebration
      );
      clearScheduled();
    };
  }, [clearScheduled, triggerShow]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      for (let i = rocketsRef.current.length - 1; i >= 0; i--) {
        const r = rocketsRef.current[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 12) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.085;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const opacity = ((t + 1) / r.trail.length) * 0.8;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 224, 150, ${opacity})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          explode(r.x, r.y, r.style);
          rocketsRef.current.splice(i, 1);
        }
      }

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle && Math.random() < 0.35 ? 0.3 : 1;
        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [explode]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />

      {/* Sleek Non-Blocking Welcome Celebration Pill */}
      <div
        aria-live="polite"
        className={`pointer-events-none fixed top-22 left-1/2 -translate-x-1/2 z-50 transition-all duration-700 ${
          showToast
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4"
        }`}
      >
        <div className="p-[1.5px] rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#138808] shadow-[0_16px_48px_-10px_rgba(255,153,51,0.4)]">
          <div className="flex items-center gap-2.5 rounded-full bg-[#060914]/92 backdrop-blur-xl px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-white whitespace-nowrap">
            <AshokaChakra className="h-3.5 w-3.5 text-blue-400 shrink-0" />
            <span>
              Welcome to <span className="text-[#FF9933]">Software</span>{" "}
              <span className="text-[#22c55e]">Saathi</span> · Where Ideas Launch!
            </span>
          </div>
        </div>
      </div>

      {/* Replay Celebration Button */}
      <button
        type="button"
        onClick={triggerShow}
        aria-label="Replay Fireworks Celebration"
        title="Replay 13-Second Celebration"
        className={`fixed bottom-[74px] left-3.5 sm:bottom-5 sm:left-5 z-40 inline-flex items-center gap-2 rounded-full border px-3.5 py-2.5 text-xs font-semibold backdrop-blur-xl transition-all shadow-xl ${
          active
            ? "border-[#FF9933]/75 bg-[#FF9933]/20 text-[#FFD08A]"
            : "border-white/15 bg-[#060914]/85 text-zinc-200 hover:border-[#FF9933]/60 hover:text-white"
        }`}
      >
        <Sparkles className="h-4 w-4 text-[#FF9933]" />
        <span className="hidden sm:inline">
          {active ? "Celebrating!" : "Celebrate"}
        </span>
      </button>
    </>
  );
}
