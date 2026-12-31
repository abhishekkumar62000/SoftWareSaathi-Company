"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Layers,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/data/site";

type ProjectType =
  | "Custom Software"
  | "Website / Web App"
  | "Mobile App"
  | "AI & Automation"
  | "Dashboard & Analytics";

type ScaleOption = "Starter / MVP" | "Growth Business" | "Enterprise / Custom";

const projectSpecs: Record<
  ProjectType,
  {
    stack: string[];
    deliverables: string[];
    baseWeeks: Record<ScaleOption, string>;
  }
> = {
  "Custom Software": {
    stack: ["Next.js", "TypeScript", "PostgreSQL", "REST / GraphQL APIs"],
    deliverables: [
      "Role-based admin & user panels",
      "Custom workflow & ERP/CRM modules",
      "Cloud deployment & documentation",
    ],
    baseWeeks: {
      "Starter / MVP": "4 – 6 weeks",
      "Growth Business": "7 – 12 weeks",
      "Enterprise / Custom": "12+ weeks",
    },
  },
  "Website / Web App": {
    stack: ["Next.js", "Tailwind CSS", "SEO & Analytics", "Headless CMS"],
    deliverables: [
      "Responsive mobile-first UI/UX",
      "Speed & technical SEO optimization",
      "Lead forms, WhatsApp & CMS setup",
    ],
    baseWeeks: {
      "Starter / MVP": "2 – 3 weeks",
      "Growth Business": "4 – 6 weeks",
      "Enterprise / Custom": "7 – 10 weeks",
    },
  },
  "Mobile App": {
    stack: ["Flutter / React Native", "Node / Python API", "Firebase", "Push Sync"],
    deliverables: [
      "Android & iOS builds from single codebase",
      "Auth, notifications & payment flows",
      "Play Store & App Store submission support",
    ],
    baseWeeks: {
      "Starter / MVP": "5 – 7 weeks",
      "Growth Business": "8 – 12 weeks",
      "Enterprise / Custom": "14+ weeks",
    },
  },
  "AI & Automation": {
    stack: ["Python", "LLMs / RAG", "FastAPI", "WhatsApp / Webhook APIs"],
    deliverables: [
      "Custom AI chatbot or agent pipeline",
      "Automated CRM & lead workflows",
      "Guardrails, logging & handover",
    ],
    baseWeeks: {
      "Starter / MVP": "2 – 4 weeks",
      "Growth Business": "5 – 8 weeks",
      "Enterprise / Custom": "9 – 14 weeks",
    },
  },
  "Dashboard & Analytics": {
    stack: ["Next.js / Power BI", "SQL", "Data Pipelines", "Export Engine"],
    deliverables: [
      "Real-time KPI & visual chart suite",
      "Automated CSV / PDF / Excel exports",
      "Multi-source data sync & access control",
    ],
    baseWeeks: {
      "Starter / MVP": "2 – 4 weeks",
      "Growth Business": "4 – 7 weeks",
      "Enterprise / Custom": "8 – 12 weeks",
    },
  },
};

const projectTypes = Object.keys(projectSpecs) as ProjectType[];
const scales: ScaleOption[] = [
  "Starter / MVP",
  "Growth Business",
  "Enterprise / Custom",
];

export function ProjectEstimator() {
  const [type, setType] = useState<ProjectType>("Custom Software");
  const [scale, setScale] = useState<ScaleOption>("Growth Business");

  const spec = projectSpecs[type];
  const timeline = spec.baseWeeks[scale];
  const waText = encodeURIComponent(
    `Hello Software Saathi, I explored your Scope Explorer.\nProject Type: ${type}\nScale: ${scale}\nEstimated Timeline: ${timeline}\nI'd love to discuss a custom quote!`
  );

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-[#FF9933]/30 relative overflow-hidden">
      <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF9933]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#138808]/18 blur-3xl"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-7">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Scope Explorer
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Plan Your Solution in Seconds
            </h3>
            <p className="text-sm text-slate-400">
              Choose what you want to build to see a recommended architecture,
              core deliverables, and indicative timeline.
            </p>
          </div>

          {/* Step 1 */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              1. What are you building?
            </label>
            <div className="flex flex-wrap gap-2.5">
              {projectTypes.map((pt) => {
                const active = pt === type;
                return (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => setType(pt)}
                    className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-medium transition border ${
                      active
                        ? "bg-gradient-to-r from-[#FF9933]/22 via-white/[0.08] to-[#138808]/22 border-[#FF9933]/65 text-white shadow-lg"
                        : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {pt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              2. Project scale
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {scales.map((sc) => {
                const active = sc === scale;
                return (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScale(sc)}
                    className={`rounded-xl px-4 py-3 text-left text-xs sm:text-sm font-medium transition border ${
                      active
                        ? "bg-[#138808]/20 border-[#22c55e]/60 text-white"
                        : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                    }`}
                  >
                    {sc}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Blueprint Output */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${type}-${scale}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl bg-[#040917]/85 border border-slate-700/70 p-6 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <div className="text-xs text-slate-400">Indicative Blueprint</div>
                  <div className="text-lg font-bold text-white">{type}</div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 px-3 py-1 text-xs font-semibold text-cyan-300">
                  <Clock className="h-3.5 w-3.5" />
                  {timeline}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-blue-400" />
                  Recommended Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {spec.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-slate-900 border border-slate-700/80 px-2.5 py-1 text-[11px] font-medium text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Core Deliverables
                </div>
                {spec.deliverables.map((d) => (
                  <div key={d} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <Link
                  href={`/contact?service=${encodeURIComponent(type)}`}
                  className="btn-shimmer w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold text-white"
                >
                  Request Custom Proposal
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  Discuss This Scope on WhatsApp
                </a>
              </div>
              <p className="text-[10px] text-slate-500 text-center">
                Timelines are indicative; exact scope &amp; quotation follow discovery.
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
