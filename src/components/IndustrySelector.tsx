"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Building2 } from "lucide-react";
import { industriesData } from "@/data/industries";

export function IndustrySelector() {
  const [selectedId, setSelectedId] = useState(industriesData[0].id);
  const active =
    industriesData.find((ind) => ind.id === selectedId) || industriesData[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Industry Pills */}
      <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
        {industriesData.map((ind) => {
          const isSelected = ind.id === active.id;
          return (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedId(ind.id)}
              className={`text-left rounded-xl px-3.5 py-3 text-xs sm:text-sm font-medium transition border ${
                isSelected
                  ? "bg-gradient-to-r from-blue-600/25 to-violet-600/25 border-blue-500/60 text-white shadow-lg shadow-blue-950/30"
                  : "bg-slate-900/50 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700"
              }`}
            >
              {ind.shortName}
            </button>
          );
        })}
      </div>

      {/* Right Detail Panel */}
      <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-blue-400">
              {active.name}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {active.headline}
            </h3>
          </div>
        </div>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {active.description}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {active.solutions.map((sol) => (
            <div
              key={sol}
              className="flex items-start gap-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 p-3.5"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-200">{sol}</span>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800/80">
          <p className="text-xs text-slate-400">{active.impactNote}</p>
          <Link
            href={`/contact?industry=${encodeURIComponent(active.name)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 shrink-0"
          >
            Enquire for {active.shortName}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
