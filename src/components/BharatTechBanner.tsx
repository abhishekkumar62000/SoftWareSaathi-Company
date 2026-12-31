import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { AshokaChakra } from "./AshokaChakra";

export function BharatTechBanner() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[2.25rem] p-[2px] bg-gradient-to-r from-[#FF9933] via-white/90 to-[#138808] shadow-[0_32px_90px_-24px_rgba(255,153,51,0.28),0_32px_90px_-24px_rgba(19,136,8,0.28)]">
        <div className="relative overflow-hidden rounded-[2.15rem] bg-[#050918] px-6 py-10 sm:px-12 sm:py-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Background glowing tricolor corners + giant Ashoka Chakra */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[#FF9933]/25 blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#138808]/30 blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 opacity-[0.07] hidden md:block"
          >
            <AshokaChakra className="h-56 w-56 text-blue-400" />
          </div>

          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              <AshokaChakra className="h-4 w-4 text-blue-400" />
              <span>Digital India · Global Quality</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.08]">
              Proudly engineered in{" "}
              <span className="text-[#FF9933]">Madhubani,</span>{" "}
              <span className="text-white">Bihar</span> — built for{" "}
              <span className="text-[#22c55e]">the world.</span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Combining Indian entrepreneurial grit, modern full-stack software
              engineering, and AI automation to empower startups, schools,
              hospitals, and FMCG brands everywhere.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#FF9933]" />
                Madhubani, Bihar, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#22c55e]" />
                Trusted by 500+ Clients
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                AI &amp; Custom Software Specialists
              </span>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap lg:flex-col gap-3 shrink-0">
            <Link
              href="/young-entrepreneurs-bihar"
              className="btn-shimmer inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold"
            >
              Young Entrepreneurs Bihar
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/clients"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-7 py-3 text-sm font-semibold text-white hover:bg-white/[0.12] transition"
            >
              View Live Client Work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
