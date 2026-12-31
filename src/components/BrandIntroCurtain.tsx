"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Pause,
  Play,
  Rocket,
  Sparkles,
} from "lucide-react";
import { AshokaChakra } from "./AshokaChakra";

const boldHighlights = [
  { label: "500+ CLIENTS SERVED", accent: "text-[#FF9933]" },
  { label: "500+ PROJECTS LAUNCHED", accent: "text-white" },
  { label: "316+ GITHUB REPOS", accent: "text-blue-400" },
  { label: "3+ YEARS LEGACY", accent: "text-[#22c55e]" },
];

const interactiveCapabilities = [
  {
    id: "software",
    label: "CUSTOM SOFTWARE & ERP",
    detail:
      "Tailored ERP, CRM, Billing & Inventory systems engineered by TechSeva & Software Saathi for your exact workflow.",
  },
  {
    id: "ai",
    label: "AI AGENTS & AUTOMATION",
    detail:
      "24/7 WhatsApp AI Agents, RAG chatbots & automated lead pipelines that save hours every single day.",
  },
  {
    id: "mobile",
    label: "MOBILE APPS (ANDROID & iOS)",
    detail:
      "High-speed Android & iOS applications built from UI/UX prototype to Play Store & App Store launch.",
  },
  {
    id: "web",
    label: "NEXT.JS WEB PLATFORMS",
    detail:
      "World-class corporate websites, SaaS portals & e-commerce stores designed to convert visitors into clients.",
  },
  {
    id: "seo",
    label: "DIGITAL MARKETING & SEO",
    detail:
      "Full-funnel SEO, AEO, GEO, Google Ads & Meta Ads driving measurable pan-India & global leads.",
  },
];

const AUTO_OPEN_SECONDS = 9;

export function BrandIntroCurtain() {
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);
  const [remainingSec, setRemainingSec] = useState(AUTO_OPEN_SECONDS);
  const [selectedCap, setSelectedCap] = useState(0);

  const totalMs = AUTO_OPEN_SECONDS * 1000;
  const elapsedRef = React.useRef(0);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const progressPctRef = React.useRef<HTMLSpanElement>(null);

  const openWebsite = React.useCallback(() => {
    setVisible(false);
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        window.dispatchEvent(new CustomEvent("software-saathi:start-celebration"));
      }, 150);
    }
  }, []);

  useEffect(() => {
    if (!visible || paused) return;

    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      elapsedRef.current = Math.min(totalMs, elapsedRef.current + delta);
      const pct = Math.min(100, (elapsedRef.current / totalMs) * 100);

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`;
      }
      if (progressPctRef.current) {
        progressPctRef.current.textContent = `${Math.round(pct)}%`;
      }

      const nextSec = Math.max(0, Math.ceil((totalMs - elapsedRef.current) / 1000));
      setRemainingSec((prev) => (prev !== nextSec ? nextSec : prev));

      if (elapsedRef.current >= totalMs) {
        openWebsite();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, paused, totalMs, openWebsite]);

  useEffect(() => {
    if (visible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  const activeCap = interactiveCapabilities[selectedCap];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-intro-curtain"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: "blur(10px)",
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center overflow-y-auto bg-[#03050d] px-4 py-5 sm:px-6 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-label="TechSeva IT Solutions Company and Software Saathi Introduction"
        >
          {/* Top Razor Tricolor Bar */}
          <div className="tricolor-bar fixed top-0 inset-x-0 z-20" aria-hidden="true" />

          {/* Dramatic Tricolor Spotlights */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-32 left-[-10%] h-[380px] w-[480px] rounded-full bg-[#FF9933]/20 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -bottom-32 right-[-10%] h-[380px] w-[480px] rounded-full bg-[#22c55e]/20 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[320px] w-[320px] rounded-full bg-blue-600/15 blur-[120px]"
          />

          {/* Subtle Rotating Ashoka Chakra Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 flex items-center justify-center opacity-[0.06]"
          >
            <AshokaChakra className="h-[300px] w-[300px] sm:h-[440px] sm:w-[440px] text-blue-400 animate-[spin_40s_linear_infinite]" />
          </div>

          {/* Center Showcase Card — my-auto prevents top clipping on smaller screens */}
          <div className="relative z-10 my-auto w-full max-w-4xl text-center space-y-3.5 sm:space-y-4">
            {/* Top Origin Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em] text-zinc-100 backdrop-blur-md"
            >
              <span className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#FF9933]" />
                <span className="h-2 w-2 rounded-full bg-white" />
                <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
              </span>
              <span>OFFICIAL DIGITAL ECOSYSTEM · MADHUBANI, BIHAR · INDIA</span>
            </motion.div>

            {/* PARENT COMPANY — BOLD HIGHLIGHT */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-1.5"
            >
              <div className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#FF9933]">
                TRUSTED PARENT COMPANY
              </div>
              <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight uppercase text-white leading-[1.08]">
                <span className="relative inline-block px-4 py-1.5 rounded-2xl bg-gradient-to-r from-[#FF9933]/22 via-white/10 to-[#22c55e]/22 border border-white/20 shadow-[0_0_40px_-10px_rgba(255,153,51,0.45)]">
                  TechSeva IT Solutions Company
                </span>
              </h1>
            </motion.div>

            {/* Connector Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex items-center justify-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-blue-300"
            >
              <span className="h-px w-6 sm:w-14 bg-gradient-to-r from-transparent to-blue-400" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-0.5 text-blue-200">
                <Sparkles className="h-3.5 w-3.5 text-[#FF9933]" />
                PRESENTS ITS FLAGSHIP SUBSIDIARY
              </span>
              <span className="h-px w-6 sm:w-14 bg-gradient-to-l from-transparent to-blue-400" />
            </motion.div>

            {/* SUBSIDIARY COMPANY — SOFTWARE SAATHI */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="space-y-2"
            >
              <div className="font-display text-3xl sm:text-5xl lg:text-[3.6rem] font-extrabold tracking-[-0.03em] leading-none text-gradient-accent drop-shadow-[0_0_28px_rgba(255,153,51,0.28)]">
                Software Saathi Company
              </div>
              <p className="text-sm sm:text-lg font-bold text-white tracking-wide">
                A Subsidiary Company of{" "}
                <span className="text-[#FF9933]">TechSeva Company</span> ·{" "}
                <span className="text-[#22c55e]">
                  Powered by TechSeva IT Solutions Company
                </span>
              </p>
              <p className="mx-auto max-w-2xl text-xs sm:text-sm font-semibold text-zinc-200 leading-relaxed">
                &ldquo;Your Ideas. Our Technology. Infinite Possibilities.&rdquo; —
                Same trusted engineering leadership by{" "}
                <span className="text-white underline decoration-[#FF9933] underline-offset-4">
                  Abhishek Kumar
                </span>
                , now scaled with AI, Custom Software, Mobile Apps &amp; Enterprise Automation.
              </p>
            </motion.div>

            {/* Bold Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3"
            >
              {boldHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-2 backdrop-blur-md"
                >
                  <div className={`text-[11px] sm:text-xs font-extrabold tracking-wider ${item.accent}`}>
                    {item.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Interactive Capability Selector */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.46 }}
              className="space-y-2"
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {interactiveCapabilities.map((cap, idx) => {
                  const isActive = idx === selectedCap;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => setSelectedCap(idx)}
                      className={`rounded-full px-3 py-1 text-[10px] sm:text-xs font-bold tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? "bg-gradient-to-r from-[#FF9933] via-white to-[#22c55e] text-slate-950 shadow-[0_0_20px_-4px_rgba(255,153,51,0.7)] scale-[1.03]"
                          : "border border-white/15 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:bg-white/10"
                      }`}
                    >
                      {cap.label}
                    </button>
                  );
                })}
              </div>

              <div className="mx-auto max-w-2xl rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200">
                {activeCap.detail}
              </div>
            </motion.div>

            {/* Primary Manual Open CTA + 15s Auto-Open Timer */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.56 }}
              className="pt-1 flex flex-col items-center gap-3"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={openWebsite}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#22c55e] px-7 py-3 text-sm sm:text-base font-extrabold text-slate-950 shadow-[0_0_38px_-6px_rgba(255,153,51,0.75)] transition-transform duration-200 hover:scale-[1.04] cursor-pointer"
                >
                  <Rocket className="h-4 w-4 text-slate-950" />
                  <span>Open Software Saathi Website</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-4 py-3 text-xs font-bold text-zinc-200 hover:bg-white/12 transition cursor-pointer"
                >
                  {paused ? (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#22c55e]" />
                      <span>Resume Timer</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#FF9933]" />
                      <span>Pause ({remainingSec}s)</span>
                    </>
                  )}
                </button>
              </div>

              <div className="w-full max-w-md space-y-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    ref={progressBarRef}
                    className="h-full rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#22c55e]"
                    style={{ width: "0%" }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  <span>
                    {paused
                      ? "Paused — Click Open Software Saathi Website anytime"
                      : `Auto-opening Software Saathi in ${remainingSec}s`}
                  </span>
                  <span ref={progressPctRef}>0%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
