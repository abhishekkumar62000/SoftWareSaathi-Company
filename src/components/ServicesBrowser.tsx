"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import {
  servicesData,
  serviceCategories,
  type ServiceCategory,
} from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";
import { SpotlightCard } from "./MotionPrimitives";

export function ServicesBrowser() {
  const [selected, setSelected] = useState<"All" | ServiceCategory>("All");

  const filtered =
    selected === "All"
      ? servicesData
      : servicesData.filter((s) => s.category === selected);

  return (
    <div className="space-y-10">
      {/* Interactive Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {serviceCategories.map((cat) => {
          const isActive = selected === cat;
          const count =
            cat === "All"
              ? servicesData.length
              : servicesData.filter((s) => s.category === cat).length;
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

      {/* Bento Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((service) => (
          <SpotlightCard
            key={service.slug}
            className={`rounded-3xl p-7 flex flex-col justify-between h-full ${
              service.featured
                ? "border-indigo-400/40 bg-gradient-to-br from-indigo-950/40 via-[#0b0d17]/90 to-[#070910]/90"
                : ""
            }`}
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div
                  className={`h-12 w-12 rounded-2xl flex items-center justify-center border ${
                    service.featured
                      ? "bg-gradient-to-br from-indigo-500/25 to-violet-500/25 border-indigo-400/40 text-cyan-300"
                      : "bg-indigo-500/12 border-indigo-400/25 text-indigo-300"
                  }`}
                >
                  <ServiceIcon name={service.iconName} className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5 text-[10px] font-medium text-zinc-400">
                    {service.category}
                  </span>
                  {service.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/20 border border-indigo-400/35 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-200">
                      <Sparkles className="h-2.5 w-2.5" />
                      Core
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-1.5 pt-1">
                {service.capabilities.slice(0, 5).map((cap) => (
                  <li
                    key={cap}
                    className="flex items-center gap-2 text-xs text-zinc-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-4 border-t border-white/10 flex items-center justify-between">
              <Link
                href={`/services/${service.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:text-cyan-300 transition"
              >
                Explore Service
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white hover:text-zinc-950 transition"
              >
                Get a Quote
              </Link>
            </div>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
