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
  { label: "Next.js & React", icon: Globe, color: "text-[#FF9933]" },
  { label: "TypeScript", icon: Code2, color: "text-white" },
  { label: "Generative AI & LLMs", icon: Sparkles, color: "text-[#22c55e]" },
  { label: "Android & iOS Apps", icon: Smartphone, color: "text-[#FF9933]" },
  { label: "Python & FastAPI", icon: Cpu, color: "text-blue-300" },
  { label: "Cloud Architecture", icon: Cloud, color: "text-[#22c55e]" },
  { label: "Power BI & Analytics", icon: BarChart3, color: "text-[#FF9933]" },
  { label: "ERP & SaaS Systems", icon: Layers, color: "text-white" },
  { label: "PostgreSQL & APIs", icon: Database, color: "text-[#22c55e]" },
  { label: "Security & Scale", icon: ShieldCheck, color: "text-blue-300" },
];

export function TechMarquee() {
  const duplicated = [...techItems, ...techItems];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-[#050914]/80 py-5 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#040712] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#040712] to-transparent"
      />

      <div className="animate-marquee flex items-center gap-4">
        {duplicated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-[#FF9933]/45 hover:text-white"
            >
              <Icon className={`h-3.5 w-3.5 ${item.color}`} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
