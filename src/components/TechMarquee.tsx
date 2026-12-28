"use client";

import React from "react";
import {
  Cpu,
  Globe,
  Smartphone,
  Database,
  Cloud,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Code2,
  Layers,
} from "lucide-react";

const techItems = [
  { label: "Next.js & React", icon: Globe },
  { label: "TypeScript", icon: Code2 },
  { label: "Generative AI & LLMs", icon: Sparkles },
  { label: "Android & iOS Apps", icon: Smartphone },
  { label: "Python & FastAPI", icon: Cpu },
  { label: "Cloud Architecture", icon: Cloud },
  { label: "Power BI & Analytics", icon: BarChart3 },
  { label: "ERP & SaaS Systems", icon: Layers },
  { label: "PostgreSQL & APIs", icon: Database },
  { label: "Security & Scale", icon: ShieldCheck },
];

export function TechMarquee() {
  const duplicated = [...techItems, ...techItems];

  return (
    <div className="relative w-full overflow-hidden border-y border-slate-800/70 bg-[#050a18]/70 py-5 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#030612] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#030612] to-transparent"
      />

      <div className="animate-marquee flex items-center gap-4">
        {duplicated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-slate-800/90 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/40 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5 text-blue-400" />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
