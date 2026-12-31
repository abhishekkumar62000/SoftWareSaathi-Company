"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  Terminal,
} from "lucide-react";
import { AshokaChakra } from "./AshokaChakra";
import { siteConfig } from "@/data/site";

interface Blueprint {
  id: string;
  label: string;
  prompt: string;
  title: string;
  summary: string;
  modules: string[];
  stack: string;
  timeline: string;
}

const blueprints: Blueprint[] = [
  {
    id: "hospital",
    label: "Hospital ERP",
    prompt: "Build a smart hospital & doctor appointment system",
    title: "Integrated Healthcare Management Platform",
    summary:
      "A unified clinic & hospital suite connecting reception, doctors, lab reports, billing, and patient WhatsApp reminders.",
    modules: [
      "OPD Queue & Online Slot Booking",
      "Patient EHR & Digital Prescriptions",
      "Automated Billing & Pharmacy Sync",
      "WhatsApp Appointment Alerts",
    ],
    stack: "Next.js · Node/Python · PostgreSQL · Cloud",
    timeline: "6 – 10 Weeks",
  },
  {
    id: "school",
    label: "School ERP + App",
    prompt: "Create a complete school website, mobile app & ERP",
    title: "Unified Smart Campus Ecosystem",
    summary:
      "Inspired by EduSchool Saathi & Ambition Public School — connect management, teachers, students, and parents in one place.",
    modules: [
      "Smart Attendance & Timetable",
      "Automated Fee Collection & Receipts",
      "Exam Marks, Report Cards & Homework",
      "Parent-Teacher Mobile App",
    ],
    stack: "Next.js · Flutter / React Native · SQL",
    timeline: "5 – 8 Weeks",
  },
  {
    id: "fmcg",
    label: "FMCG & D2C Store",
    prompt: "Launch a Pan-India FMCG brand website, app & ERP/CRM",
    title: "Omnichannel Brand & Distribution Engine",
    summary:
      "Built for growing food, spice, and agro brands like Cityking Masala & Shree Saket Makhana to sell direct and manage distributors.",
    modules: [
      "High-Converting Storefront & Cart",
      "Distributor & Order Tracking CRM",
      "Inventory, GST Billing & Dispatch",
      "Meta Ads & Lead Funnel Setup",
    ],
    stack: "Next.js · Payment Gateway · Custom CRM",
    timeline: "5 – 9 Weeks",
  },
  {
    id: "ai-bot",
    label: "AI WhatsApp Agent",
    prompt: "Automate customer support & lead qualification with AI",
    title: "24/7 Intelligent Business Automation Agent",
    summary:
      "Stop missing late-night enquiries. Deploy a custom AI agent trained on your services, pricing, and FAQs across Web & WhatsApp.",
    modules: [
      "Instant Multilingual Replies",
      "Smart Lead Qualification & Scoring",
      "Direct CRM & Google Sheet Sync",
      "Seamless Human Handoff",
    ],
    stack: "Python · FastAPI · LLMs/RAG · WhatsApp API",
    timeline: "2 – 4 Weeks",
  },
  {
    id: "saas",
    label: "Startup SaaS MVP",
    prompt: "Turn my startup idea into an investor-ready SaaS MVP",
    title: "Launch-Ready Multi-Tenant SaaS Product",
    summary:
      "Go from pitch deck to paying users rapidly with clean UI/UX, secure authentication, subscription billing, and analytics.",
    modules: [
      "Modern Landing Page & Onboarding",
      "User Auth & Role-Based Workspaces",
      "Subscription Plans & Webhooks",
      "Admin Control & Usage Analytics",
    ],
    stack: "Next.js · TypeScript · PostgreSQL · Cloud",
    timeline: "4 – 7 Weeks",
  },
];

export function SaathiAIPreview() {
  const [activeId, setActiveId] = useState(blueprints[0].id);
  const current =
    blueprints.find((b) => b.id === activeId) || blueprints[0];

  const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hello Software Saathi! I explored your AI Blueprint Simulator for:\n"${current.title}"\nPrompt: ${current.prompt}\nPlease share a custom quote & roadmap.`
  )}`;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.25rem] p-[1.5px] bg-gradient-to-r from-[#FF9933]/70 via-white/30 to-[#138808]/70 shadow-[0_32px_100px_-28px_rgba(0,0,0,0.9)]">
        <div className="relative rounded-[2.15rem] bg-[#060914]/98 p-6 sm:p-10 space-y-8 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#FF9933]/14 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#138808]/16 blur-[100px]"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF9933]">
                <Bot className="h-4 w-4" />
                Interactive AI Solution Architect
              </div>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">
                Click an idea. Watch the blueprint appear.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-mono text-zinc-300 shrink-0 self-start md:self-auto">
              <AshokaChakra className="h-3.5 w-3.5 text-blue-400" />
              <span>saathi-architect.ai</span>
            </div>
          </div>

          {/* Interactive Prompt Pills */}
          <div className="relative z-10 flex flex-wrap gap-2.5">
            {blueprints.map((b) => {
              const active = b.id === activeId;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveId(b.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition border ${
                    active
                      ? "bg-gradient-to-r from-[#FF9933]/25 via-white/10 to-[#138808]/25 border-[#FF9933]/70 text-white shadow-lg"
                      : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                  }`}
                >
                  <Sparkles
                    className={`h-3.5 w-3.5 ${
                      active ? "text-[#FF9933]" : "text-zinc-500"
                    }`}
                  />
                  {b.label}
                </button>
              );
            })}
          </div>

          {/* Animated Terminal Blueprint Output */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 rounded-2xl border border-white/10 bg-black/50 p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 text-zinc-200">
                  <Terminal className="h-4 w-4 text-[#FF9933]" />
                  &ldquo;{current.prompt}&rdquo;
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#138808]/20 border border-[#22c55e]/35 px-3 py-1 text-[11px] font-semibold text-[#86efac]">
                  <Clock className="h-3.5 w-3.5" />
                  {current.timeline}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-3">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {current.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {current.summary}
                  </p>
                  <div className="pt-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                      Recommended Stack
                    </span>
                    <div className="mt-1 text-xs font-mono text-blue-300">
                      {current.stack}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {current.modules.map((mod) => (
                    <div
                      key={mod}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-start gap-2.5 text-xs text-zinc-200"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#22c55e] shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(current.label)}`}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold"
                >
                  Start This Build
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#22c55e]/40 bg-[#138808]/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#86efac] hover:bg-[#138808]/25 transition"
                >
                  <MessageCircle className="h-4 w-4" />
                  Get Quote on WhatsApp
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
