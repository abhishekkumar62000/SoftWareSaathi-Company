"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Heart,
  Sparkles,
} from "lucide-react";
import {
  clientsData,
  clientCategories,
  type ClientCategory,
} from "@/data/clients";
import { SpotlightCard } from "./MotionPrimitives";

export function ClientsShowcase() {
  const [selected, setSelected] = useState<ClientCategory>("All");

  const filtered =
    selected === "All"
      ? clientsData
      : clientsData.filter((c) => c.category === selected);

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {clientCategories.map((cat) => {
          const isActive = selected === cat;
          const count =
            cat === "All"
              ? clientsData.length
              : clientsData.filter((c) => c.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition border ${
                isActive
                  ? "bg-white text-zinc-950 border-white shadow-[0_8px_28px_-8px_rgba(255,255,255,0.45)]"
                  : "bg-white/[0.04] border-white/12 text-zinc-300 hover:bg-white/[0.09] hover:text-white"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  isActive
                    ? "bg-zinc-950/10 text-zinc-800"
                    : "bg-white/10 text-zinc-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {filtered.map((client) => {
          const isExternal = client.url.startsWith("http");
          return (
            <div id={client.id} key={client.id} className="scroll-mt-24 h-full">
              <SpotlightCard
                className={`group rounded-[2rem] border ${client.border} bg-gradient-to-br ${client.gradient} p-7 sm:p-9 flex flex-col justify-between h-full space-y-6`}
              >
                <div className="space-y-5">
                  {/* Header Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full ${client.badgeBg} border ${client.border} px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${client.accent}`}
                    >
                      <Sparkles className="h-3 w-3" />
                      {client.shortTag}
                    </span>
                    {client.badge && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] border border-white/12 px-3 py-1 text-[11px] font-medium text-zinc-200">
                        {client.badge === "Happy Client" && (
                          <Heart className="h-3 w-3 text-rose-400 fill-rose-400" />
                        )}
                        {client.badge}
                      </span>
                    )}
                  </div>

                  {/* Client Title & Tagline */}
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {client.name}
                    </h2>
                    <p className={`mt-1.5 text-sm font-medium ${client.accent}`}>
                      {client.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {client.description}
                  </p>

                  {/* Deliverables Chips */}
                  <div className="space-y-2.5 pt-1">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      What We Delivered
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {client.servicesDelivered.map((srv) => (
                        <span
                          key={srv}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/35 px-3 py-1.5 text-xs text-zinc-200"
                        >
                          <CheckCircle2 className={`h-3.5 w-3.5 ${client.accent}`} />
                          {srv}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Link Bar */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <Globe className="h-3.5 w-3.5" />
                    <span>{client.displayUrl}</span>
                  </div>

                  {isExternal ? (
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shimmer inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
                    >
                      Visit Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={client.url}
                      className="btn-shimmer inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold"
                    >
                      Build Similar Solution
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </SpotlightCard>
            </div>
          );
        })}
      </div>

      {/* Extra GitHub Engineering Note */}
      <div className="glass-panel rounded-3xl p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-white/12">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Open Engineering Track Record
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
            316 GitHub Repositories · 294 Stars · 100+ Live Client Projects
          </h3>
          <p className="text-sm text-zinc-400">
            Beyond our featured clients, our team has shipped 500+ total
            projects spanning AI agents, custom ERPs, web platforms, and mobile
            apps.
          </p>
        </div>
        <a
          href="https://github.com/abhishekkumar62000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-white hover:bg-white/[0.12] transition shrink-0"
        >
          View GitHub Profile
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
