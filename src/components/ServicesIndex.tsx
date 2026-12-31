"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData } from "@/data/services";
import { ServiceIcon } from "./ServiceIcon";

export function ServicesIndex() {
  const [activeSlug, setActiveSlug] = useState(servicesData[0].slug);
  const activeService =
    servicesData.find((s) => s.slug === activeSlug) || servicesData[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      {/* Left Interactive Architectural List */}
      <div className="lg:col-span-7 border-t border-white/10">
        {servicesData.map((service, idx) => {
          const isActive = service.slug === activeSlug;
          return (
            <button
              key={service.slug}
              type="button"
              onMouseEnter={() => setActiveSlug(service.slug)}
              onClick={() => setActiveSlug(service.slug)}
              className={`group w-full flex items-center justify-between gap-4 border-b border-white/10 py-5 text-left transition-all ${
                isActive
                  ? "pl-3 border-b-[#FF9933]/50 bg-gradient-to-r from-[#FF9933]/[0.06] via-transparent to-transparent"
                  : "hover:pl-2"
              }`}
            >
              <div className="flex items-center gap-5 min-w-0">
                <span
                  className={`font-mono text-xs transition-colors ${
                    isActive ? "text-[#FF9933] font-bold" : "text-zinc-600"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-display text-lg sm:text-2xl font-medium transition-colors truncate ${
                    isActive
                      ? "text-white"
                      : "text-zinc-400 group-hover:text-zinc-100"
                  }`}
                >
                  {service.title}
                </span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {service.featured && (
                  <span className="hidden sm:inline-block rounded-full border border-[#FF9933]/35 bg-[#FF9933]/12 px-2.5 py-0.5 text-[10px] font-semibold text-[#FFB35C]">
                    Core
                  </span>
                )}
                <ArrowUpRight
                  className={`h-5 w-5 transition-all ${
                    isActive
                      ? "text-[#22c55e] translate-x-0.5 -translate-y-0.5"
                      : "text-zinc-600 group-hover:text-zinc-300"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right Sticky Editorial Preview Panel */}
      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="glass-panel rounded-3xl p-7 sm:p-8 space-y-6 border border-[#FF9933]/25 relative overflow-hidden"
          >
            <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#FF9933]/20 via-white/10 to-[#138808]/20 border border-white/15 flex items-center justify-center text-[#FFB35C]">
              <ServiceIcon name={activeService.iconName} className="h-6 w-6" />
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-2xl font-semibold text-white">
                {activeService.title}
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {activeService.description}
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#FF9933]">
                Capabilities
              </div>
              <div className="grid grid-cols-1 gap-2">
                {activeService.capabilities.slice(0, 5).map((cap) => (
                  <div
                    key={cap}
                    className="flex items-center gap-2.5 text-sm text-zinc-200"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#22c55e] shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              <Link
                href={`/services/${activeService.slug}`}
                className="btn-shimmer inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold"
              >
                Explore Service
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08] transition"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
