"use client";

import React from "react";
import {
  Sparkles,
  Bot,
  FileCheck2,
  BarChart3,
  Cpu,
  Smartphone,
  PlaySquare,
  GitBranch,
} from "lucide-react";

const visualStyles: Record<
  string,
  {
    gradient: string;
    accent: string;
    icon: React.ElementType;
    tag: string;
    metricLabel: string;
    metricValue: string;
    bars: number[];
  }
> = {
  "ai-resumexpert-analyst": {
    gradient: "from-indigo-600/35 via-violet-600/20 to-[#090b12]",
    accent: "text-indigo-300",
    icon: Sparkles,
    tag: "ATS & NLP Engine",
    metricLabel: "Resume Score",
    metricValue: "ATS Ready",
    bars: [58, 72, 66, 84, 92, 79, 88],
  },
  "news-saathi-ai": {
    gradient: "from-cyan-600/35 via-blue-600/20 to-[#090b12]",
    accent: "text-cyan-300",
    icon: Bot,
    tag: "AI Briefing Feed",
    metricLabel: "Digest Mode",
    metricValue: "Real-Time",
    bars: [45, 68, 82, 60, 76, 90, 74],
  },
  "certificate-saathi-ai": {
    gradient: "from-violet-600/35 via-purple-600/20 to-[#090b12]",
    accent: "text-violet-300",
    icon: FileCheck2,
    tag: "Bulk Automation",
    metricLabel: "Workflow",
    metricValue: "Auto-Issued",
    bars: [62, 78, 70, 88, 80, 94, 86],
  },
  "ai-personal-finance-agent": {
    gradient: "from-emerald-600/30 via-teal-600/18 to-[#090b12]",
    accent: "text-emerald-300",
    icon: BarChart3,
    tag: "Finance Intelligence",
    metricLabel: "Insights",
    metricValue: "Smart Budget",
    bars: [42, 55, 68, 62, 78, 86, 94],
  },
  "dsa-codemastery-club-ai": {
    gradient: "from-blue-600/35 via-indigo-600/20 to-[#090b12]",
    accent: "text-blue-300",
    icon: Cpu,
    tag: "AI Code Mentor",
    metricLabel: "Tutor Mode",
    metricValue: "Step-by-Step",
    bars: [50, 64, 72, 80, 76, 90, 84],
  },
  "snapdiet-ai": {
    gradient: "from-amber-500/25 via-orange-600/15 to-[#090b12]",
    accent: "text-amber-300",
    icon: Smartphone,
    tag: "Vision Nutrition AI",
    metricLabel: "Scan Mode",
    metricValue: "Instant Macro",
    bars: [60, 70, 62, 84, 78, 88, 75],
  },
  "youtube-insight-ai": {
    gradient: "from-rose-600/30 via-pink-600/15 to-[#090b12]",
    accent: "text-rose-300",
    icon: PlaySquare,
    tag: "Transcript Extractor",
    metricLabel: "Summary",
    metricValue: "Key Takeaways",
    bars: [48, 74, 66, 86, 72, 88, 80],
  },
  "mindgraphx-visionary-app": {
    gradient: "from-fuchsia-600/30 via-violet-600/18 to-[#090b12]",
    accent: "text-fuchsia-300",
    icon: GitBranch,
    tag: "Visual Mind Mapping",
    metricLabel: "Ideation",
    metricValue: "AI Trees",
    bars: [54, 66, 78, 70, 86, 82, 92],
  },
};

export function ProjectVisualCard({
  slug,
  title,
  category,
}: {
  slug: string;
  title: string;
  category: string;
}) {
  const style = visualStyles[slug] || visualStyles["ai-resumexpert-analyst"];
  const Icon = style.icon;

  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${style.gradient} p-6 sm:p-7 flex flex-col justify-between transition duration-500 group-hover:border-white/25`}
    >
      {/* Subtle architectural dot grid inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"
      />

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="rounded-full bg-black/55 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-200">
          {category}
        </span>
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-mono ${style.accent}`}>
          <Icon className="h-3.5 w-3.5" />
          {style.tag}
        </span>
      </div>

      {/* Center simulated sleek app window */}
      <div className="relative z-10 mt-5 rounded-2xl border border-white/12 bg-[#06080f]/85 backdrop-blur-md p-4 sm:p-5 shadow-2xl transition duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className={`h-8 w-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center ${style.accent} shrink-0`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">{title}</div>
              <div className="text-[10px] text-zinc-400">{style.metricLabel}</div>
            </div>
          </div>
          <span className="rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300 shrink-0">
            {style.metricValue}
          </span>
        </div>

        {/* Clean visual bar chart */}
        <div className="flex items-end justify-between gap-1.5 h-12 sm:h-14 pt-2 border-t border-white/5">
          {style.bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-white/15 to-white/60 group-hover:from-indigo-500/50 group-hover:to-cyan-300/90 transition-all duration-500"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
