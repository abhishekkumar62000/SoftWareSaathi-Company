"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { industriesData } from "@/data/industries";
import { siteConfig } from "@/data/site";

const quickServices = [
  "Custom Software / ERP",
  "Website / Web App",
  "Mobile App (iOS/Android)",
  "AI & Automation",
  "SaaS / MVP",
  "UI/UX & Branding",
  "Digital Marketing & SEO",
  "Dashboards & Analytics",
];

const budgetTiers = [
  "Under ₹25K",
  "₹25K – ₹75K",
  "₹75K – ₹2L",
  "₹2L+ / Global",
];

export function ContactForm({
  defaultService = "",
  defaultIndustry = "",
}: {
  defaultService?: string;
  defaultIndustry?: string;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    industry: defaultIndustry || "",
    service: defaultService || quickServices[0],
    budget: budgetTiers[1],
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const whatsappSummary = encodeURIComponent(
      `Hello Software Saathi! I submitted a project enquiry.\n\nName: ${form.fullName}\nCompany: ${form.company || "N/A"}\nService: ${form.service}\nIndustry: ${form.industry || "General"}\nBudget: ${form.budget}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nProject Details:\n${form.description}`
    );

    return (
      <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/35 bg-[#081214]/95 p-8 sm:p-10 text-center space-y-6 shadow-[0_32px_90px_-24px_rgba(16,185,129,0.28)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-56 w-80 rounded-full bg-emerald-500/20 blur-[90px]"
        />
        <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <div className="relative z-10 space-y-2">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
            Enquiry Locked In!
          </h3>
          <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
            Thank you,{" "}
            <span className="font-semibold text-white">{form.fullName}</span>.
            Send this structured summary on WhatsApp right now for the fastest
            response from our team.
          </p>
        </div>
        <div className="relative z-10 flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition"
          >
            <MessageCircle className="h-4 w-4" />
            Send Summary on WhatsApp
            <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-200 hover:bg-white/[0.1] transition"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#090c16]/92 backdrop-blur-2xl p-6 sm:p-9 space-y-6 shadow-[0_32px_90px_-24px_rgba(99,102,241,0.3)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-64 w-64 rounded-full bg-indigo-500/18 blur-[100px]"
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
        <div className="space-y-0.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            Project Brief
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
            Tell us what we&apos;re building
          </h3>
        </div>
        <span className="hidden sm:inline-flex rounded-full bg-emerald-500/15 border border-emerald-400/25 px-3 py-1 text-[10px] font-semibold text-emerald-300">
          Free Quote
        </span>
      </div>

      {/* Interactive Service Chips */}
      <div className="relative z-10 space-y-2.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
          1. What do you need?
        </label>
        <div className="flex flex-wrap gap-2">
          {quickServices.map((srv) => {
            const active = form.service === srv;
            return (
              <button
                key={srv}
                type="button"
                onClick={() => setForm({ ...form, service: srv })}
                className={`rounded-full px-3.5 py-2 text-xs font-medium transition border ${
                  active
                    ? "bg-white text-zinc-950 border-white shadow-md"
                    : "bg-white/[0.03] border-white/12 text-zinc-300 hover:bg-white/[0.08] hover:text-white"
                }`}
              >
                {srv}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Budget Pills */}
      <div className="relative z-10 space-y-2.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-300">
          2. Estimated budget
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {budgetTiers.map((tier) => {
            const active = form.budget === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setForm({ ...form, budget: tier })}
                className={`rounded-xl px-3 py-2.5 text-xs font-medium transition border ${
                  active
                    ? "bg-indigo-500/25 border-indigo-400/60 text-white"
                    : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white hover:border-white/25"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contact Fields */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className="w-full rounded-xl border border-white/10 bg-[#05070e]/85 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-400 focus:outline-none transition"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Company / Brand
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company or startup name"
            className="w-full rounded-xl border border-white/10 bg-[#05070e]/85 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-400 focus:outline-none transition"
          />
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Email *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/10 bg-[#05070e]/85 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-400 focus:outline-none transition"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 9XXXXXXXXX"
            className="w-full rounded-xl border border-white/10 bg-[#05070e]/85 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-400 focus:outline-none transition"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-zinc-300 mb-1.5">
            Industry
          </label>
          <select
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            className="w-full rounded-xl border border-white/10 bg-[#05070e]/85 px-3 py-3 text-sm text-white focus:border-indigo-400 focus:outline-none transition"
          >
            <option value="">Select Industry</option>
            {industriesData.map((ind) => (
              <option key={ind.id} value={ind.name}>
                {ind.shortName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="relative z-10">
        <label className="block text-xs font-medium text-zinc-300 mb-1.5">
          Tell us about your idea or goals *
        </label>
        <textarea
          required
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="What problem are you solving, key features you imagine, or your target launch timeline..."
          className="w-full rounded-xl border border-white/10 bg-[#05070e]/85 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-indigo-400 focus:outline-none transition"
        />
      </div>

      <button
        type="submit"
        className="btn-shimmer relative z-10 w-full inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold shadow-[0_12px_36px_-10px_rgba(255,255,255,0.35)]"
      >
        <Send className="h-4 w-4" />
        Submit Project Brief
      </button>
    </form>
  );
}
