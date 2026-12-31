"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Clock,
  Cpu,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Lightbulb,
  MessageCircle,
  Radio,
  Rocket,
  Search,
  ShoppingBag,
  Shuffle,
  Sparkles,
  Sprout,
  TrendingUp,
  Truck,
  UtensilsCrossed,
  Briefcase,
  Activity,
  Wrench,
} from "lucide-react";
import { industriesData } from "@/data/industries";
import { siteConfig } from "@/data/site";

export const industryMeta: Record<
  string,
  {
    icon: React.ElementType;
    gradient: string;
    border: string;
    accent: string;
    badgeBg: string;
  }
> = {
  healthcare: {
    icon: HeartPulse,
    gradient: "from-[#22c55e]/20 via-white/[0.04] to-transparent",
    border: "border-[#22c55e]/35",
    accent: "text-[#86efac]",
    badgeBg: "bg-[#138808]/20",
  },
  education: {
    icon: GraduationCap,
    gradient: "from-[#FF9933]/20 via-white/[0.04] to-transparent",
    border: "border-[#FF9933]/35",
    accent: "text-[#FFB35C]",
    badgeBg: "bg-[#FF9933]/15",
  },
  "ecommerce-retail": {
    icon: ShoppingBag,
    gradient: "from-[#FF9933]/22 via-[#138808]/10 to-transparent",
    border: "border-[#FF9933]/40",
    accent: "text-[#FFB35C]",
    badgeBg: "bg-[#FF9933]/15",
  },
  manufacturing: {
    icon: Factory,
    gradient: "from-blue-500/22 via-white/[0.04] to-transparent",
    border: "border-blue-400/35",
    accent: "text-blue-300",
    badgeBg: "bg-blue-500/15",
  },
  "real-estate": {
    icon: Building2,
    gradient: "from-[#FF9933]/20 via-blue-500/10 to-transparent",
    border: "border-[#FF9933]/35",
    accent: "text-[#FFB35C]",
    badgeBg: "bg-[#FF9933]/15",
  },
  finance: {
    icon: Landmark,
    gradient: "from-blue-500/22 via-[#22c55e]/10 to-transparent",
    border: "border-blue-400/35",
    accent: "text-blue-300",
    badgeBg: "bg-blue-500/15",
  },
  logistics: {
    icon: Truck,
    gradient: "from-blue-500/22 via-[#FF9933]/10 to-transparent",
    border: "border-blue-400/35",
    accent: "text-blue-300",
    badgeBg: "bg-blue-500/15",
  },
  hospitality: {
    icon: UtensilsCrossed,
    gradient: "from-[#FF9933]/22 via-rose-500/10 to-transparent",
    border: "border-[#FF9933]/40",
    accent: "text-[#FFB35C]",
    badgeBg: "bg-[#FF9933]/15",
  },
  startups: {
    icon: Rocket,
    gradient: "from-[#FF9933]/20 via-white/[0.04] to-[#22c55e]/15",
    border: "border-[#FF9933]/40",
    accent: "text-[#FFB35C]",
    badgeBg: "bg-[#FF9933]/15",
  },
  enterprise: {
    icon: Briefcase,
    gradient: "from-blue-500/22 via-white/[0.04] to-transparent",
    border: "border-blue-400/35",
    accent: "text-blue-200",
    badgeBg: "bg-blue-500/15",
  },
  agriculture: {
    icon: Sprout,
    gradient: "from-[#22c55e]/25 via-[#138808]/12 to-transparent",
    border: "border-[#22c55e]/40",
    accent: "text-[#86efac]",
    badgeBg: "bg-[#138808]/20",
  },
  "professional-services": {
    icon: Sparkles,
    gradient: "from-[#FF9933]/20 via-blue-500/10 to-transparent",
    border: "border-[#FF9933]/35",
    accent: "text-[#FFB35C]",
    badgeBg: "bg-[#FF9933]/15",
  },
};

export function IndustryIcon({
  id,
  className = "h-5 w-5",
}: {
  id: string;
  className?: string;
}) {
  const Icon = industryMeta[id]?.icon || Building2;
  return <Icon className={className} />;
}

export function IndustriesShowcase() {
  const [selectedId, setSelectedId] = useState(industriesData[0].id);
  const [selectedIdeaIdx, setSelectedIdeaIdx] = useState(0);
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = industriesData.filter(
    (ind) =>
      ind.name.toLowerCase().includes(q) ||
      ind.headline.toLowerCase().includes(q) ||
      ind.projectIdeas.some(
        (idea) =>
          idea.title.toLowerCase().includes(q) ||
          idea.realWorldProblem.toLowerCase().includes(q) ||
          idea.problemSolved.toLowerCase().includes(q) ||
          idea.howWeBuild.toLowerCase().includes(q)
      )
  );

  const active =
    industriesData.find((ind) => ind.id === selectedId) || industriesData[0];
  const meta = industryMeta[active.id] || industryMeta.healthcare;
  const ActiveIcon = meta.icon;
  const activeIdea =
    active.projectIdeas[selectedIdeaIdx] || active.projectIdeas[0];

  const waText = encodeURIComponent(
    `Hello Software Saathi! I want to build "${activeIdea.title}" for the ${active.name} industry.\nReal-Time Feature: ${activeIdea.realTimeFeature}\nEstimated Timeline: ${activeIdea.timeline}\nPlease share a custom quote.`
  );

  return (
    <div className="space-y-8">
      {/* Live Industry + 96 Real-World Project Ideas Search */}
      <div className="max-w-2xl mx-auto relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 12 industries or 96 real-world software solutions (e.g., Hospital, School ERP, GST POS, WhatsApp AI)..."
          className="w-full rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl pl-11 pr-5 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-[#FF9933] focus:outline-none shadow-lg"
        />
      </div>

      {/* Main Split Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left — Interactive 12-Sector Tile Grid */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-2.5">
          {filtered.length === 0 ? (
            <div className="col-span-2 glass-panel rounded-2xl p-6 text-center text-sm text-zinc-400">
              No matching industry. Try clearing the search — or contact us for
              100% custom software!
            </div>
          ) : (
            filtered.map((ind) => {
              const isSelected = ind.id === active.id;
              const m = industryMeta[ind.id] || industryMeta.healthcare;
              const Icon = m.icon;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(ind.id);
                    setSelectedIdeaIdx(0);
                  }}
                  className={`group text-left rounded-2xl p-3.5 border transition-all duration-200 flex items-center gap-3 ${
                    isSelected
                      ? `${m.badgeBg} ${m.border} text-white shadow-lg`
                      : "bg-white/[0.025] border-white/10 text-zinc-300 hover:bg-white/[0.06] hover:border-white/20 hover:text-white"
                  }`}
                >
                  <div
                    className={`h-9 w-9 shrink-0 rounded-xl flex items-center justify-center border transition ${
                      isSelected
                        ? `${m.badgeBg} ${m.border} ${m.accent}`
                        : "bg-white/[0.04] border-white/10 text-zinc-400 group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-medium leading-tight truncate">
                      {ind.shortName}
                    </div>
                    <div className="text-[10px] text-zinc-500">
                      {ind.projectIdeas.length} Solutions
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right — WOW Dynamic Spotlight Stage with 8 Real-Time Solutions */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.25 }}
              className={`relative overflow-hidden rounded-[2rem] border ${meta.border} bg-[#080b14]/95 backdrop-blur-2xl p-7 sm:p-9 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] space-y-6`}
            >
              <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b ${meta.gradient}`}
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`h-14 w-14 rounded-2xl ${meta.badgeBg} border ${meta.border} flex items-center justify-center ${meta.accent} shadow-lg`}
                  >
                    <ActiveIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.2em] ${meta.accent}`}>
                      {active.name} · {active.projectIdeas.length} Real-World Solutions
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {active.headline}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdeaIdx((prev) => (prev + 1) % active.projectIdeas.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/[0.14] transition"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#FF9933]" />
                  Auto-Suggest Idea
                </button>
              </div>

              {/* Before vs After Strip */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-rose-500/25 bg-rose-950/20 px-4 py-3 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                    Before Software Saathi
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {active.beforeSoftware}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#22c55e]/30 bg-[#138808]/15 px-4 py-3 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#86efac]">
                    After Software Saathi (Real-Time)
                  </div>
                  <p className="text-xs text-zinc-200 leading-relaxed">
                    {active.afterSoftware}
                  </p>
                </div>
              </div>

              {/* 8 Project Ideas Selector */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {active.projectIdeas.map((idea, idx) => {
                  const isCurrent = idx === selectedIdeaIdx;
                  return (
                    <button
                      key={idea.title}
                      type="button"
                      onClick={() => setSelectedIdeaIdx(idx)}
                      className={`text-left rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2 ${
                        isCurrent
                          ? "bg-gradient-to-br from-[#FF9933]/20 via-white/[0.06] to-[#138808]/20 border-[#FF9933]/75 shadow-lg"
                          : "bg-black/35 border-white/10 hover:border-white/25"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#FF9933]">
                          <Radio className="h-3 w-3 text-[#22c55e]" />
                          {idea.realTimeFeature}
                        </span>
                        <span className="rounded-full bg-white/[0.06] border border-white/10 px-2 py-0.5 text-[9px] text-zinc-300 shrink-0">
                          {idea.type}
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-white leading-snug">
                        {idea.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Idea Deep-Dive */}
              <div className="relative z-10 rounded-2xl border border-white/12 bg-black/55 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 text-[#FF9933]" />
                    <span className="font-display text-base sm:text-lg font-semibold text-white">
                      {activeIdea.title}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FF9933]/15 border border-[#FF9933]/35 px-3 py-1 text-[11px] font-semibold text-[#FFD08A]">
                      <TrendingUp className="h-3 w-3" />
                      {activeIdea.businessImpact}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#138808]/20 border border-[#22c55e]/35 px-3 py-1 text-[11px] font-semibold text-[#86efac]">
                      <Clock className="h-3 w-3" />
                      {activeIdea.timeline}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="rounded-xl bg-rose-950/20 border border-rose-500/20 p-3.5 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Real-World Problem
                    </div>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {activeIdea.realWorldProblem}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF9933]">
                      <Cpu className="h-3.5 w-3.5" />
                      Software Solution
                    </div>
                    <p className="text-xs text-zinc-200 leading-relaxed">
                      {activeIdea.problemSolved}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#138808]/10 border border-[#22c55e]/25 p-3.5 space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#86efac]">
                      <Wrench className="h-3.5 w-3.5" />
                      How We Build It
                    </div>
                    <p className="text-xs text-zinc-200 font-mono leading-relaxed">
                      {activeIdea.howWeBuild}
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer Action Bar */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-zinc-400 max-w-xs flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-[#22c55e] shrink-0" />
                  {active.impactNote}
                </p>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href={`/contact?industry=${encodeURIComponent(active.name)}&service=${encodeURIComponent(activeIdea.title)}`}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold"
                  >
                    Build for {active.shortName}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/40 bg-[#138808]/15 px-4 py-2.5 text-xs font-semibold text-[#86efac] hover:bg-[#138808]/25 transition"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
