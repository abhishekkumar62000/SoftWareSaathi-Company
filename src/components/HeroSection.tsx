"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const rotatingWords = [
  "Custom Software.",
  "AI Automation.",
  "Mobile Apps.",
  "SaaS Products.",
  "Digital Growth.",
];

const liveFeedItems = [
  { label: "ERP & Billing Core", detail: "Multi-branch sync active", color: "text-emerald-400" },
  { label: "AI WhatsApp Agent", detail: "Qualifying leads 24/7", color: "text-violet-300" },
  { label: "Android & iOS Build", detail: "Store release ready", color: "text-cyan-300" },
  { label: "Analytics Dashboard", detail: "Real-time KPIs live", color: "text-indigo-300" },
];

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 10, y: -y * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="hero-showcase"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 scroll-mt-16"
    >
      {/* Dramatic Layered Tricolor Spotlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[-10%] h-[560px] w-[680px] rounded-full bg-[#FF9933]/16 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-[-8%] h-[520px] w-[640px] rounded-full bg-[#138808]/18 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[220px] w-[900px] rounded-full bg-[#1D4ED8]/14 blur-[110px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT — Bold Editorial Copy & Kinetic Word Morph */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-4 py-1.5 text-xs font-medium text-zinc-200 shadow-[0_0_24px_-8px_rgba(99,102,241,0.5)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Software Saathi · A Subsidiary of TechSeva IT Solutions</span>
            </div>

            {/* Kinetic Display Headline */}
            <div className="space-y-1">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[4.1rem] font-semibold tracking-[-0.04em] leading-[1.06] text-white">
                We turn bold ideas
                <br />
                into{" "}
                <span className="inline-block relative h-[1.18em] align-bottom min-w-[200px] sm:min-w-[340px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={rotatingWords[wordIndex]}
                      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="text-gradient-accent absolute left-0 top-0 whitespace-nowrap"
                    >
                      {rotatingWords[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h2>
            </div>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
              Your long-term technology partner for custom software, sleek web
              &amp; mobile apps, and intelligent AI automation—engineered to
              replace busywork and accelerate growth.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/contact"
                className="btn-shimmer inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-[0_12px_40px_-10px_rgba(255,255,255,0.45)]"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md px-6 py-3.5 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.1] hover:border-white/30"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* Crisp Mini Proof Bar */}
            <div className="pt-5 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 max-w-lg">
              <div>
                <div className="font-display text-2xl font-bold text-white leading-none">
                  500<span className="text-[#FF9933]">+</span>
                </div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-1">
                  Clients
                </div>
              </div>
              <div className="h-7 w-px bg-white/10 hidden sm:block" />
              <div>
                <div className="font-display text-2xl font-bold text-white leading-none">
                  500<span className="text-white">+</span>
                </div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-1">
                  Launched
                </div>
              </div>
              <div className="h-7 w-px bg-white/10 hidden sm:block" />
              <div>
                <div className="font-display text-2xl font-bold text-white leading-none">
                  316
                </div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-1">
                  GitHub Repos
                </div>
              </div>
              <div className="h-7 w-px bg-white/10 hidden sm:block" />
              <div>
                <div className="font-display text-2xl font-bold text-white leading-none">
                  3<span className="text-[#22c55e]">+</span>
                </div>
                <div className="text-[11px] uppercase tracking-wider text-zinc-500 mt-1">
                  Years Legacy
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — Interactive 3D-Tilt Layered Digital Ecosystem */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Orbital Decorative Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[280px] w-[280px] sm:h-[420px] sm:w-[420px] lg:h-[460px] lg:w-[460px] rounded-full border border-indigo-400/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute h-[210px] w-[210px] sm:h-[310px] sm:w-[310px] lg:h-[340px] lg:w-[340px] rounded-full border border-dashed border-white/10"
            />

            {/* 3D Tilt Stage */}
            <div
              style={{
                transform: `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative w-full max-w-[520px] py-6"
            >
              {/* Floating Top-Right AI Agent Badge */}
              <div className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-[#FF9933]/40 bg-[#0c0e18]/95 backdrop-blur-xl px-4 py-2.5 shadow-[0_20px_50px_-12px_rgba(255,153,51,0.35)] absolute -top-2 -right-3 z-30">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#FF9933] to-amber-500 flex items-center justify-center text-[#050712]">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-semibold text-white flex items-center gap-1.5">
                    AI Agents Online
                    <Sparkles className="h-3 w-3 text-[#FF9933]" />
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    24/7 Smart Automation
                  </div>
                </div>
              </div>

              {/* Central Glass Command Card */}
              <div className="glass-panel relative z-20 rounded-3xl border border-white/15 bg-[#090b14]/92 p-5 sm:p-6 shadow-[0_40px_100px_-24px_rgba(29,78,216,0.35)] overflow-hidden">
                <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#FF9933]/12 to-transparent"
                />

                {/* Chrome Bar */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3.5 mb-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                    <Terminal className="h-3 w-3 text-indigo-400" />
                    saathi-build-engine
                  </div>
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    SHIPPING
                  </span>
                </div>

                {/* Live Stack Modules Grid */}
                <div className="relative z-10 space-y-2.5">
                  {liveFeedItems.map((item, idx) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#0d101d]/90 px-4 py-3 transition hover:border-indigo-400/40"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <CheckCircle2 className={`h-4 w-4 shrink-0 ${item.color}`} />
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-white truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-zinc-400 truncate">
                            {item.detail}
                          </div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                        0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Animated Velocity Meter */}
                <div className="relative z-10 mt-5 rounded-2xl border border-white/8 bg-[#060811]/90 p-4">
                  <div className="flex items-center justify-between text-[11px] mb-2.5">
                    <span className="text-zinc-400 flex items-center gap-1.5">
                      <Zap className="h-3.5 w-3.5 text-cyan-400" />
                      Engineering Velocity
                    </span>
                    <span className="font-mono text-cyan-300">Modern Stack</span>
                  </div>
                  <div className="flex items-end justify-between gap-1.5 h-12">
                    {[36, 54, 48, 72, 62, 86, 74, 94, 82, 98].map((h, i) => (
                      <div
                        key={i}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-[#138808]/90 via-white/85 to-[#FF9933]/95"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Bottom-Left Platform Card */}
              <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-[#22c55e]/35 bg-[#07140d]/95 backdrop-blur-xl px-4 py-3 shadow-[0_20px_50px_-12px_rgba(34,197,94,0.35)] absolute -bottom-3 -left-5 z-30">
                <div className="flex -space-x-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF9933]/20 border border-[#FF9933]/35 text-[#FF9933]">
                    <Code2 className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 border border-white/25 text-white">
                    <Smartphone className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#22c55e]/20 border border-[#22c55e]/35 text-[#22c55e]">
                    <Cpu className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-semibold text-white flex items-center gap-1">
                    Web • App • AI
                    <Layers className="h-3 w-3 text-[#22c55e]" />
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    One Unified Partner
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
