"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Handshake,
  Lightbulb,
  MessageCircle,
  Rocket,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const movementPillars = [
  {
    num: "01",
    icon: Lightbulb,
    title: "Top Ideas",
    subtitle: "Top Notch Ideas ki Talash",
    desc: "Have a bold idea that solves a real problem? We scout fearless young minds ready to build.",
  },
  {
    num: "02",
    icon: Users,
    title: "Mentorship",
    subtitle: "Experienced Mentors ka Margdarshan",
    desc: "Learn directly from Abhishek Kumar & builders who shipped 500+ real software & startup products.",
  },
  {
    num: "03",
    icon: Handshake,
    title: "Platform",
    subtitle: "Apne Startup ko Sahi Platform",
    desc: "MVP, website, mobile app, branding, and go-to-market launchpad under TechSeva & Software Saathi.",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Grow Together",
    subtitle: "Bihar se Build Karein Apna Empire",
    desc: "Build globally competitive companies right from Madhubani, Darbhanga, Patna, and across Bihar.",
  },
];

const startupTracks = [
  {
    id: "ai",
    label: "Tech & AI Startup",
    tagline: "Build SaaS, AI Agents & Automation Products",
    roadmap:
      "We help you architect your MVP, integrate LLMs/WhatsApp AI, launch on cloud, and acquire your first 100 paying users.",
  },
  {
    id: "d2c",
    label: "D2C & Local Brand",
    tagline: "Take Bihar's Makhana, Food & Craft Pan-India",
    roadmap:
      "From e-commerce store & mobile app to Meta/Google Ads and distributor ERP — scale local products nationwide.",
  },
  {
    id: "edhealth",
    label: "EdTech & HealthTech",
    tagline: "Solve Education & Healthcare Access",
    roadmap:
      "Inspired by EduSchool Saathi & Sehaat Saathi — build platforms that impact thousands of students and patients.",
  },
  {
    id: "agri",
    label: "AgriTech & Rural",
    tagline: "Digitize Farming, Mandi & Supply Chains",
    roadmap:
      "Smart inventory, farmer portals, and regional-language mobile apps engineered for real-world Bharat.",
  },
];

const sdlcStages = [
  { step: "01", title: "Idea & Vision", color: "text-[#FF9933] border-[#FF9933]/40 bg-[#FF9933]/10" },
  { step: "02", title: "Requirement Gathering", color: "text-amber-300 border-amber-400/40 bg-amber-500/10" },
  { step: "03", title: "UI/UX & Architecture", color: "text-cyan-300 border-cyan-400/40 bg-cyan-500/10" },
  { step: "04", title: "Software & AI Dev", color: "text-white border-white/30 bg-white/10" },
  { step: "05", title: "Testing & QA", color: "text-blue-300 border-blue-400/40 bg-blue-500/10" },
  { step: "06", title: "Launch & Scale", color: "text-[#22c55e] border-[#22c55e]/40 bg-[#22c55e]/10" },
];

const motivationalQuotes = [
  {
    text: "SAPNE DEKHNE SE NAHI, UNHE CODE AUR ACTION SE SACH KARNE SE BIHAR BADLEGA!",
    gradient: "from-[#FF9933] via-amber-200 to-yellow-300",
  },
  {
    text: "JOB SEEKER NAHI, JOB CREATOR BANO — BIHAR KO STARTUP CAPITAL BANANA HAI!",
    gradient: "from-cyan-300 via-white to-blue-300",
  },
  {
    text: "IDEA TUMHARA, A-TO-Z ENGINEERING HAMARI — TECHSEVA HAR STEP PAR SAATH HAI!",
    gradient: "from-[#22c55e] via-emerald-200 to-[#FF9933]",
  },
];

const joinMessage = encodeURIComponent(
  "Hello Team! I want to join the Young Entrepreneurs Movement – Bihar.\nI have an idea / startup mindset and want to know about mentorship & seminars.\nCoupon Code: MINDSET30"
);

export function YoungEntrepreneursBiharSection({
  showFullPageLink = true,
}: {
  showFullPageLink?: boolean;
}) {
  const [activeTrack, setActiveTrack] = useState(0);
  const track = startupTracks[activeTrack];

  return (
    <section
      id="young-entrepreneurs-bihar"
      className="relative overflow-hidden mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#0c1022] via-[#070a14] to-[#0b1710] p-6 sm:p-10 lg:p-12 shadow-[0_24px_80px_-20px_rgba(255,153,51,0.2)]">
        {/* Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#FF9933]/18 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#22c55e]/18 blur-[100px]"
        />

        <div className="relative z-10 space-y-10">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-amber-200">
                <Flame className="h-3.5 w-3.5 text-[#FF9933]" />
                TechSeva &amp; Software Saathi · Youth Initiative
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08]">
                Young Entrepreneurs{" "}
                <span className="bg-gradient-to-r from-[#FF9933] via-amber-200 to-[#22c55e] bg-clip-text text-transparent">
                  Movement — Bihar
                </span>
              </h2>
              <p className="text-base sm:text-lg font-semibold text-amber-300">
                Idea Hai? Pagalpan Hai? Dedication Hai? Toh Hum Aapke Saath Hain!
              </p>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                Bihar Ko Young Entrepreneurs Ki Jarurat Hai. We empower students,
                builders, and first-time founders with real mentorship, software
                engineering, and a launchpad to turn ideas into profitable startups.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${joinMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF9933] via-white to-[#22c55e] px-6 py-3 text-sm font-extrabold text-slate-950 shadow-lg transition hover:scale-[1.03]"
              >
                <MessageCircle className="h-4 w-4" />
                Join Movement (MINDSET30)
              </a>
              {showFullPageLink && (
                <Link
                  href="/young-entrepreneurs-bihar"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-sm font-semibold text-white hover:bg-white/12 transition"
                >
                  Explore Full Movement
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* 4 Movement Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {movementPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] p-5 space-y-2.5 hover:border-amber-400/40 transition"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-mono font-bold text-zinc-500">
                      {p.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#FF9933]">
                    {p.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive Startup Track Selector */}
          <div className="rounded-2xl border border-white/12 bg-black/30 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#22c55e]">
              <Target className="h-4 w-4" />
              Choose Your Startup Track
            </div>
            <div className="flex flex-wrap gap-2">
              {startupTracks.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTrack(idx)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition cursor-pointer ${
                    idx === activeTrack
                      ? "bg-gradient-to-r from-[#FF9933] to-amber-300 text-slate-950 shadow-md"
                      : "border border-white/15 bg-white/[0.05] text-zinc-200 hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pt-1 space-y-1">
              <div className="font-display text-base sm:text-lg font-bold text-white">
                {track.tagline}
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {track.roadmap}
              </p>
            </div>
          </div>

          {/* A-to-Z SDLC Support Banner by TechSeva Company */}
          <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-[#FF9933]/10 via-white/[0.03] to-[#22c55e]/10 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.18em] text-[#FF9933]">
                TECHSEVA IT SOLUTIONS COMPANY — FULL A-TO-Z SDLC SUPPORT
              </div>
              <span className="text-xs font-bold text-[#22c55e]">
                From Idea to Live Product
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {sdlcStages.map((s) => (
                <div
                  key={s.step}
                  className={`rounded-xl border px-3 py-2.5 text-center ${s.color}`}
                >
                  <div className="text-[10px] font-mono font-bold opacity-80">
                    STEP {s.step}
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold mt-0.5">
                    {s.title}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bold Colorful Motivational Bihar Startup Quotes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {motivationalQuotes.map((quote, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/15 bg-white/[0.04] p-5 flex items-start gap-3 shadow-lg"
              >
                <Sparkles className="h-5 w-5 text-[#FF9933] shrink-0 mt-0.5" />
                <p
                  className={`text-sm sm:text-base font-extrabold uppercase tracking-wide leading-snug bg-gradient-to-r ${quote.gradient} bg-clip-text text-transparent`}
                >
                  &ldquo;{quote.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
