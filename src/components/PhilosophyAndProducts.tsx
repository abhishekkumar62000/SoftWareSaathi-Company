"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  HeartPulse,
  Layers,
  PlaySquare,
  Radio,
  Rocket,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

const pillars = [
  {
    num: "01",
    icon: Layers,
    title: "Think Business First",
    desc: "Every screen, workflow, and database table is designed around revenue, clarity, and your team's real daily operations.",
  },
  {
    num: "02",
    icon: Cpu,
    title: "Engineer for Scale",
    desc: "Clean TypeScript, modular APIs, and cloud-ready architecture so your software grows effortlessly without rewrites.",
  },
  {
    num: "03",
    icon: Bot,
    title: "Automate With AI",
    desc: "Practical AI agents, chatbots, and smart pipelines baked right into your product to save hours every single week.",
  },
];

const runningVentures = [
  {
    num: "01",
    name: "EduSchool Saathi",
    badge: "EdTech Platform",
    url: "https://eduschool-saathi.vercel.app/",
    displayUrl: "eduschool-saathi.vercel.app",
    description:
      "A school management and education technology platform simplifying campus operations, attendance, fees, parent communication, and academic management.",
    features: ["School ERP", "Smart Attendance", "Parent Portal"],
    icon: GraduationCap,
    bg: "bg-[#070a15]",
    border: "border-indigo-500/30 hover:border-indigo-400/70",
    glow: "bg-indigo-600/30",
    iconBg: "bg-indigo-500/20 border-indigo-400/30 text-indigo-300",
    badgeStyle: "border-indigo-400/30 bg-indigo-500/10 text-indigo-200",
    accent: "text-indigo-400",
    linkHover: "hover:text-indigo-300",
  },
  {
    num: "02",
    name: "Sehaat Saathi",
    badge: "HealthTech & AI",
    url: "https://sehaatsaathi.com",
    displayUrl: "sehaatsaathi.com",
    description:
      "An AI-powered healthcare platform connecting patients, doctors, and essential healthcare services through accessible digital technology.",
    features: ["Doctor Connectivity", "AI Care Tools", "Patient Access"],
    icon: HeartPulse,
    bg: "bg-[#061018]",
    border: "border-cyan-500/30 hover:border-cyan-400/70",
    glow: "bg-cyan-500/25",
    iconBg: "bg-cyan-500/20 border-cyan-400/30 text-cyan-300",
    badgeStyle: "border-cyan-400/30 bg-cyan-500/10 text-cyan-200",
    accent: "text-cyan-400",
    linkHover: "hover:text-cyan-300",
  },
  {
    num: "03",
    name: "TechSeva IT Solutions",
    badge: "Parent Company",
    url: "https://techseva-it-solutions.vercel.app/",
    displayUrl: "techseva-it-solutions.vercel.app",
    description:
      "Our foundational parent IT solutions company delivering web development, mobile apps, digital marketing, branding, dashboards, and automation services.",
    features: ["Full IT Agency", "Internships", "500+ Launches"],
    icon: Building2,
    bg: "bg-[#0a0c18]",
    border: "border-violet-500/30 hover:border-violet-400/70",
    glow: "bg-violet-600/25",
    iconBg: "bg-violet-500/20 border-violet-400/30 text-violet-300",
    badgeStyle: "border-violet-400/30 bg-violet-500/10 text-violet-200",
    accent: "text-violet-400",
    linkHover: "hover:text-violet-300",
  },
  {
    num: "04",
    name: "Software Saathi",
    badge: "Flagship Brand",
    url: "/services",
    displayUrl: "softwaresaathi.com",
    description:
      "Our dedicated custom software, SaaS product engineering, ERP/CRM, mobile app, and AI automation brand built for ambitious businesses and startups.",
    features: ["Custom Software", "AI Automation", "14 Services"],
    icon: Code2,
    bg: "bg-[#080d1a]",
    border: "border-blue-500/30 hover:border-blue-400/70",
    glow: "bg-blue-600/25",
    iconBg: "bg-blue-500/20 border-blue-400/30 text-blue-300",
    badgeStyle: "border-blue-400/30 bg-blue-500/10 text-blue-200",
    accent: "text-blue-400",
    linkHover: "hover:text-blue-300",
    internal: true,
  },
];

export function PhilosophyAndProducts() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f6f7fb] text-slate-950 py-24 sm:py-32">
      {/* Innovative Indian Tricolor Pastel Aurora Mesh + Architectural Dot Grid */}
      <div className="tricolor-bar absolute top-0 inset-x-0 z-20" aria-hidden="true" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 h-[480px] w-[580px] rounded-full bg-[#FF9933]/22 blur-[120px]" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[520px] rounded-full bg-blue-300/20 blur-[130px]" />
        <div className="absolute -bottom-32 -right-24 h-[480px] w-[580px] rounded-full bg-[#22c55e]/24 blur-[125px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.22]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {/* PART 1 — PHILOSOPHY MANIFESTO */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <Reveal className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
                Our Philosophy
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.035em] leading-[1.07] text-slate-950">
                We don&apos;t just build websites or apps. We build{" "}
                <span className="bg-gradient-to-r from-[#ea580c] via-blue-700 to-[#15803d] bg-clip-text text-transparent">
                  complete digital solutions
                </span>{" "}
                that help businesses grow.
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-4 space-y-5 lg:pb-2">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Evolved from{" "}
                <span className="font-semibold text-slate-900">
                  {siteConfig.formerName}
                </span>
                , Software Saathi partners with startups, institutions, and
                enterprises to transform ambitious visions into reliable,
                scalable technology.
              </p>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition hover:bg-indigo-600"
              >
                About Software Saathi
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>

          {/* 3-Pillar Interactive Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.num} delay={idx * 0.06}>
                  <div className="group h-full rounded-3xl border border-slate-200/90 bg-white/85 backdrop-blur-md p-7 shadow-[0_12px_40px_-20px_rgba(15,23,42,0.12)] transition duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-[0_24px_60px_-20px_rgba(79,70,229,0.2)] flex flex-col justify-between space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="h-12 w-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400">
                        {pillar.num}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-semibold text-slate-950">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent" />

        {/* PART 2 — PRODUCT ECOSYSTEM: ALL RUNNING VENTURES & COMPANIES */}
        <div className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <Reveal className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
                Product Ecosystem
              </div>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-950">
                Our Own Digital Products &amp; Ventures
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every company, platform, and media house running inside our
                entrepreneurial ecosystem — click any venture to explore it live.
              </p>
            </Reveal>

            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/90 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:border-slate-950 hover:bg-slate-950 hover:text-white shrink-0"
            >
              View All Ventures
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* 4 Running Software Companies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {runningVentures.map((v, idx) => {
              const Icon = v.icon;
              const linkProps = v.internal
                ? { href: v.url }
                : {
                    href: v.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                  };

              return (
                <Reveal key={v.num} delay={idx * 0.05}>
                  <div
                    className={`group relative h-full rounded-[2rem] overflow-hidden ${v.bg} text-white p-7 sm:p-8 shadow-[0_28px_70px_-24px_rgba(15,23,42,0.45)] border ${v.border} transition duration-300 hover:-translate-y-1 flex flex-col justify-between space-y-6`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full ${v.glow} blur-[90px]`}
                    />

                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center justify-between gap-4">
                        <div
                          className={`h-12 w-12 rounded-2xl border flex items-center justify-center ${v.iconBg}`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${v.badgeStyle}`}
                        >
                          {v.badge}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-display text-2xl font-semibold text-white">
                          {v.name}
                        </h4>
                        <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                          {v.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-300">
                        {v.features.map((f) => (
                          <span
                            key={f}
                            className="inline-flex items-center gap-1.5"
                          >
                            <CheckCircle2
                              className={`h-3.5 w-3.5 ${v.accent}`}
                            />
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      {v.internal ? (
                        <Link
                          href={v.url}
                          className={`inline-flex items-center gap-2 text-sm font-semibold text-white ${v.linkHover} transition`}
                        >
                          Visit {v.name}
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      ) : (
                        <a
                          {...linkProps}
                          className={`inline-flex items-center gap-2 text-sm font-semibold text-white ${v.linkHover} transition`}
                        >
                          Visit Live Site
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}
                      <span className="text-[11px] font-mono text-slate-400 truncate max-w-[180px]">
                        {v.displayUrl}
                      </span>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Building Bihar News Media House Strip */}
          <Reveal>
            <div className="rounded-[2rem] bg-[#120f08] border border-amber-500/35 text-white p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_24px_60px_-24px_rgba(245,158,11,0.3)]">
              <div className="flex items-start sm:items-center gap-4 max-w-2xl">
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-amber-500/20 border border-amber-400/35 flex items-center justify-center text-amber-300">
                  <Radio className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                    Media House · Venture 05
                  </span>
                  <h4 className="font-display text-2xl font-semibold text-white">
                    Building Bihar News
                  </h4>
                  <p className="text-sm text-zinc-300">
                    Our independent media house covering innovation, youth,
                    entrepreneurship, and real stories across Bihar.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={siteConfig.founder.mediaHouse.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-blue-200 hover:bg-blue-500/25 transition"
                >
                  Facebook Page
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.founder.mediaHouse.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-rose-200 hover:bg-rose-500/25 transition"
                >
                  <PlaySquare className="h-4 w-4" />
                  YouTube Live
                </a>
              </div>
            </div>
          </Reveal>

          {/* Featured Movement Banner — Young Entrepreneurs Movement Bihar */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#070d1f] via-[#0e1538] to-[#081a24] border border-cyan-400/35 text-white p-7 sm:p-10 shadow-[0_32px_90px_-24px_rgba(34,211,238,0.3)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-amber-500/20 blur-[100px]"
              />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200">
                    <Rocket className="h-3.5 w-3.5" />
                    Youth Initiative · We Need Young Entrepreneurs
                  </div>
                  <h4 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight">
                    Young Entrepreneurs Movement —{" "}
                    <span className="text-amber-300">Bihar</span>
                  </h4>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    Idea hai? Pagalpan hai? Dedication hai? Toh hum aapke saath
                    hain! Platform, mentorship, live seminars &amp; startup
                    support to make Bihar a startup hub.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href="/young-entrepreneurs-bihar"
                    className="btn-shimmer inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
                  >
                    Join the Movement
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
