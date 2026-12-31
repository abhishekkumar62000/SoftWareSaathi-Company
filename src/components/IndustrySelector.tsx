"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  Lightbulb,
  MessageCircle,
  Radio,
  Search,
  Shuffle,
  Sparkles,
  TrendingUp,
  Wrench,
} from "lucide-react";
import { industriesData, type IndustryProjectIdea } from "@/data/industries";
import { siteConfig } from "@/data/site";

const filterBuckets = [
  "All",
  "AI & Automation",
  "ERP & CRM",
  "Mobile & Apps",
  "Web, SaaS & Ops",
] as const;

type FilterBucket = (typeof filterBuckets)[number];

function matchesBucket(idea: IndustryProjectIdea, bucket: FilterBucket): boolean {
  if (bucket === "All") return true;
  const t = idea.type.toLowerCase();
  if (bucket === "AI & Automation") return t.includes("ai");
  if (bucket === "ERP & CRM")
    return t.includes("erp") || t.includes("crm") || t.includes("supply");
  if (bucket === "Mobile & Apps") return t.includes("mobile");
  return (
    !t.includes("ai") &&
    !t.includes("erp") &&
    !t.includes("crm") &&
    !t.includes("mobile")
  );
}

export function IndustrySelector() {
  const [selectedId, setSelectedId] = useState(industriesData[0].id);
  const [selectedIdeaIdx, setSelectedIdeaIdx] = useState(0);
  const [bucket, setBucket] = useState<FilterBucket>("All");
  const [customIdeaText, setCustomIdeaText] = useState("");

  const active =
    industriesData.find((ind) => ind.id === selectedId) || industriesData[0];

  const visibleIdeas = active.projectIdeas.filter((idea) =>
    matchesBucket(idea, bucket)
  );
  const ideasToDisplay =
    visibleIdeas.length > 0 ? visibleIdeas : active.projectIdeas;
  const activeIdea: IndustryProjectIdea =
    ideasToDisplay[selectedIdeaIdx] || ideasToDisplay[0];

  const handleSelectIndustry = (id: string) => {
    setSelectedId(id);
    setSelectedIdeaIdx(0);
    setBucket("All");
  };

  const handleAutoSuggestNext = () => {
    setSelectedIdeaIdx((prev) => (prev + 1) % ideasToDisplay.length);
  };

  const query = customIdeaText.trim().toLowerCase();
  const matchedSuggestions =
    query.length >= 2
      ? industriesData
          .flatMap((ind) =>
            ind.projectIdeas.map((idea, idx) => ({
              industryId: ind.id,
              industryName: ind.shortName,
              ideaIdx: idx,
              idea,
            }))
          )
          .filter(
            (entry) =>
              entry.idea.title.toLowerCase().includes(query) ||
              entry.idea.realWorldProblem.toLowerCase().includes(query) ||
              entry.idea.problemSolved.toLowerCase().includes(query) ||
              entry.idea.howWeBuild.toLowerCase().includes(query) ||
              entry.industryName.toLowerCase().includes(query)
          )
          .slice(0, 4)
      : [];

  const waIdeaUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello Software Saathi! I explored your Real-World Industries Solution Engine.\nIndustry: ${active.name}\nProject Idea: ${activeIdea.title} (${activeIdea.type})\nReal-Time Feature: ${activeIdea.realTimeFeature}\nTimeline: ${activeIdea.timeline}\nPlease share a custom quote & roadmap!`
  )}`;

  const waCustomUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello Software Saathi! Here is my custom business software idea:\nIndustry: ${active.name}\nMy Idea: ${customIdeaText || "Custom software for my business"}\nLet's discuss how we can build this!`
  )}`;

  return (
    <div className="space-y-8">
      {/* WOW 1 — Custom Business Idea Auto-Suggest Bar (96 Solutions Search) */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6 border border-[#FF9933]/35 relative overflow-hidden">
        <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#FF9933]/25 via-white/10 to-[#138808]/25 border border-white/15 flex items-center justify-center text-[#FF9933]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF9933]">
                96 Real-World Software Ideas · Auto-Suggest
              </div>
              <div className="text-sm font-semibold text-white">
                Describe your real-world problem — get instant solutions
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={customIdeaText}
                onChange={(e) => setCustomIdeaText(e.target.value)}
                placeholder="e.g., waiting queue, fee reminder, GST POS, WhatsApp bot, bus GPS, cold storage..."
                className="w-full rounded-full border border-white/15 bg-black/45 pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-400 focus:border-[#FF9933] focus:outline-none"
              />
            </div>
            {customIdeaText.trim().length > 0 && (
              <a
                href={waCustomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Build My Custom Idea
              </a>
            )}
          </div>
        </div>

        {matchedSuggestions.length > 0 && (
          <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {matchedSuggestions.map((m) => (
              <button
                key={`${m.industryId}-${m.idea.title}`}
                type="button"
                onClick={() => {
                  setSelectedId(m.industryId);
                  setBucket("All");
                  setSelectedIdeaIdx(m.ideaIdx);
                }}
                className="text-left rounded-2xl border border-white/12 bg-white/[0.04] hover:border-[#22c55e]/55 hover:bg-white/[0.08] p-3 transition"
              >
                <div className="text-[10px] font-semibold uppercase tracking-wider text-[#FF9933]">
                  {m.industryName} · {m.idea.realTimeFeature}
                </div>
                <div className="text-xs font-semibold text-white mt-0.5 line-clamp-1">
                  {m.idea.title}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* WOW 2 — 12 Industries + 8 Real-Time Solutions Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left — 12 Industry Selector Tiles */}
        <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
          {industriesData.map((ind) => {
            const isSelected = ind.id === active.id;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => handleSelectIndustry(ind.id)}
                className={`text-left rounded-xl px-3.5 py-3 text-xs sm:text-sm font-medium transition border ${
                  isSelected
                    ? "bg-gradient-to-r from-[#FF9933]/22 via-white/[0.08] to-[#138808]/22 border-[#FF9933]/70 text-white shadow-lg"
                    : "bg-white/[0.025] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                }`}
              >
                <div className="truncate">{ind.shortName}</div>
                <div className="text-[10px] text-zinc-500 mt-0.5">
                  {ind.projectIdeas.length} Real-Time Ideas
                </div>
              </button>
            );
          })}
        </div>

        {/* Right — 8 Project Ideas + Before/After + Deep Blueprint */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden border border-white/12">
          <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />

          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-[#FF9933]/15 border border-[#FF9933]/35 flex items-center justify-center text-[#FF9933] shrink-0">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FF9933]">
                  {active.name} · {active.projectIdeas.length} Software Solutions
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                  {active.headline}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAutoSuggestNext}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/40 bg-[#138808]/15 px-4 py-2 text-xs font-semibold text-[#86efac] hover:bg-[#138808]/25 transition shrink-0"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Auto-Suggest Idea
            </button>
          </div>

          {/* Before vs After Software Saathi Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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

          {/* Solution Type Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {filterBuckets.map((b) => {
              const isActive = bucket === b;
              return (
                <button
                  key={b}
                  type="button"
                  onClick={() => {
                    setBucket(b);
                    setSelectedIdeaIdx(0);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition border ${
                    isActive
                      ? "bg-white text-zinc-950 border-white"
                      : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white"
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>

          {/* Clickable Ideas Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ideasToDisplay.map((idea, idx) => {
              const isCurrent = idx === selectedIdeaIdx;
              return (
                <button
                  key={idea.title}
                  type="button"
                  onClick={() => setSelectedIdeaIdx(idx)}
                  className={`text-left rounded-2xl p-3.5 border transition-all flex flex-col justify-between gap-2 ${
                    isCurrent
                      ? "bg-gradient-to-br from-[#FF9933]/20 via-white/[0.06] to-[#138808]/20 border-[#FF9933]/75 shadow-lg"
                      : "bg-black/35 border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-[#FF9933]">
                      <Radio className="h-3 w-3 text-[#22c55e]" />
                      {idea.realTimeFeature}
                    </span>
                    <span className="rounded-full bg-white/[0.06] border border-white/10 px-2 py-0.5 text-[9px] font-medium text-zinc-300 shrink-0">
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

          {/* Selected Idea Deep-Dive: Real-World Problem -> Real-Time Solution -> How We Build */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${active.id}-${activeIdea.title}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-white/12 bg-black/55 p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Lightbulb className="h-5 w-5 text-[#FF9933] shrink-0" />
                  <h4 className="font-display text-lg sm:text-xl font-semibold text-white">
                    {activeIdea.title}
                  </h4>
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

              {/* Real-World Problem vs Solution */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <div className="rounded-xl bg-rose-950/20 border border-rose-500/20 p-4 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Real-World Problem
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {activeIdea.realWorldProblem}
                  </p>
                </div>

                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#FF9933]">
                    <Cpu className="h-3.5 w-3.5" />
                    Software Solution
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    {activeIdea.problemSolved}
                  </p>
                </div>

                <div className="rounded-xl bg-[#138808]/10 border border-[#22c55e]/25 p-4 space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#86efac]">
                    <Wrench className="h-3.5 w-3.5" />
                    How We Build It
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-mono">
                    {activeIdea.howWeBuild}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/contact?industry=${encodeURIComponent(active.name)}&service=${encodeURIComponent(activeIdea.title)}`}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold"
                >
                  Build This Software
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waIdeaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#22c55e]/40 bg-[#138808]/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#86efac] hover:bg-[#138808]/25 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  Discuss Idea on WhatsApp
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
