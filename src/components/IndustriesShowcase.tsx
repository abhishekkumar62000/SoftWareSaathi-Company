"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  MessageCircle,
  Rocket,
  Search,
  ShoppingBag,
  Sparkles,
  Sprout,
  Truck,
  UtensilsCrossed,
  Briefcase,
  Activity,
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
    gradient: "from-emerald-500/25 via-teal-500/12 to-transparent",
    border: "border-emerald-400/35",
    accent: "text-emerald-300",
    badgeBg: "bg-emerald-500/15",
  },
  education: {
    icon: GraduationCap,
    gradient: "from-indigo-500/25 via-blue-500/12 to-transparent",
    border: "border-indigo-400/35",
    accent: "text-indigo-300",
    badgeBg: "bg-indigo-500/15",
  },
  "ecommerce-retail": {
    icon: ShoppingBag,
    gradient: "from-amber-500/22 via-orange-500/10 to-transparent",
    border: "border-amber-400/35",
    accent: "text-amber-300",
    badgeBg: "bg-amber-500/15",
  },
  manufacturing: {
    icon: Factory,
    gradient: "from-cyan-500/25 via-sky-500/12 to-transparent",
    border: "border-cyan-400/35",
    accent: "text-cyan-300",
    badgeBg: "bg-cyan-500/15",
  },
  "real-estate": {
    icon: Building2,
    gradient: "from-violet-500/25 via-purple-500/12 to-transparent",
    border: "border-violet-400/35",
    accent: "text-violet-300",
    badgeBg: "bg-violet-500/15",
  },
  finance: {
    icon: Landmark,
    gradient: "from-blue-500/25 via-indigo-500/12 to-transparent",
    border: "border-blue-400/35",
    accent: "text-blue-300",
    badgeBg: "bg-blue-500/15",
  },
  logistics: {
    icon: Truck,
    gradient: "from-sky-500/25 via-cyan-500/12 to-transparent",
    border: "border-sky-400/35",
    accent: "text-sky-300",
    badgeBg: "bg-sky-500/15",
  },
  hospitality: {
    icon: UtensilsCrossed,
    gradient: "from-rose-500/25 via-orange-500/10 to-transparent",
    border: "border-rose-400/35",
    accent: "text-rose-300",
    badgeBg: "bg-rose-500/15",
  },
  startups: {
    icon: Rocket,
    gradient: "from-fuchsia-500/25 via-violet-500/12 to-transparent",
    border: "border-fuchsia-400/35",
    accent: "text-fuchsia-300",
    badgeBg: "bg-fuchsia-500/15",
  },
  enterprise: {
    icon: Briefcase,
    gradient: "from-indigo-500/25 via-slate-500/15 to-transparent",
    border: "border-indigo-400/35",
    accent: "text-indigo-200",
    badgeBg: "bg-indigo-500/15",
  },
  agriculture: {
    icon: Sprout,
    gradient: "from-lime-500/22 via-emerald-500/10 to-transparent",
    border: "border-lime-400/35",
    accent: "text-lime-300",
    badgeBg: "bg-lime-500/15",
  },
  "professional-services": {
    icon: Sparkles,
    gradient: "from-purple-500/25 via-indigo-500/12 to-transparent",
    border: "border-purple-400/35",
    accent: "text-purple-300",
    badgeBg: "bg-purple-500/15",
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
  const [query, setQuery] = useState("");

  const filtered = industriesData.filter(
    (ind) =>
      ind.name.toLowerCase().includes(query.toLowerCase()) ||
      ind.headline.toLowerCase().includes(query.toLowerCase()) ||
      ind.solutions.some((s) => s.toLowerCase().includes(query.toLowerCase()))
  );

  const active =
    industriesData.find((ind) => ind.id === selectedId) || industriesData[0];
  const meta = industryMeta[active.id] || industryMeta.healthcare;
  const ActiveIcon = meta.icon;

  const waText = encodeURIComponent(
    `Hello Software Saathi, I am interested in custom software for the ${active.name} industry.`
  );

  return (
    <div className="space-y-8">
      {/* Live Industry Search */}
      <div className="max-w-xl mx-auto relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search your industry or solution (e.g., Hospital, ERP, POS, School)..."
          className="w-full rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl pl-11 pr-5 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-indigo-400/70 focus:outline-none shadow-lg"
        />
      </div>

      {/* Main Split Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left — Interactive 12-Sector Tile Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5">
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
                  onClick={() => setSelectedId(ind.id)}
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
                  <span className="text-xs sm:text-sm font-medium leading-tight">
                    {ind.shortName}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Right — WOW Dynamic Spotlight Stage */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.25 }}
              className={`relative overflow-hidden rounded-[2rem] border ${meta.border} bg-[#090c16]/95 backdrop-blur-2xl p-7 sm:p-10 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] space-y-7`}
            >
              {/* Themed Top Aurora Glow */}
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
                      {active.name}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {active.headline}
                    </h2>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/10 px-3 py-1 text-[10px] font-mono text-zinc-300">
                  <Activity className="h-3 w-3 text-emerald-400" />
                  Custom Blueprint
                </span>
              </div>

              <p className="relative z-10 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {active.description}
              </p>

              {/* Solutions Cards */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {active.solutions.map((sol, idx) => (
                  <div
                    key={sol}
                    className="rounded-2xl border border-white/10 bg-black/35 p-4 flex items-start gap-3 hover:border-white/25 transition"
                  >
                    <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${meta.accent}`} />
                    <div>
                      <div className="text-sm font-medium text-white">{sol}</div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-1">
                        MODULE 0{idx + 1}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Action Bar */}
              <div className="relative z-10 pt-5 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-zinc-400 max-w-xs">
                  {active.impactNote}
                </p>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href={`/contact?industry=${encodeURIComponent(active.name)}`}
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold"
                  >
                    Build for {active.shortName}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${waText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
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
