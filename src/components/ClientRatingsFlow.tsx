"use client";

import React from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";
import { clientRatings, type ClientRating } from "@/data/clients";
import { AshokaChakra } from "./AshokaChakra";

function RatingCard({ item }: { item: ClientRating }) {
  return (
    <div className="w-[330px] sm:w-[370px] shrink-0 rounded-3xl border border-white/12 bg-[#080c17]/90 backdrop-blur-xl p-6 space-y-4 relative overflow-hidden transition hover:border-[#FF9933]/55 hover:-translate-y-1 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.85)]">
      <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />

      {/* Top Row: Stars & Tag */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-0.5 text-[#FF9933]" aria-label="5 out of 5 stars">
          {Array.from({ length: item.rating }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-[#FF9933] text-[#FF9933]" />
          ))}
          <span className="ml-1.5 text-[11px] font-mono font-bold text-white">
            5.0
          </span>
        </div>
        <span className="rounded-full bg-[#138808]/20 border border-[#22c55e]/35 px-2.5 py-0.5 text-[10px] font-semibold text-[#86efac]">
          {item.tag}
        </span>
      </div>

      {/* Review Message */}
      <div className="flex items-start gap-2.5">
        <Quote className="h-4 w-4 text-[#FF9933]/70 shrink-0 mt-1" />
        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed line-clamp-3">
          &ldquo;{item.message}&rdquo;
        </p>
      </div>

      {/* Author Footer */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white truncate flex items-center gap-1.5">
            {item.name}
            <CheckCircle2 className="h-3.5 w-3.5 text-[#22c55e] shrink-0" />
          </div>
          <div className="text-[11px] text-zinc-400 truncate">
            {item.role} · {item.company}
          </div>
        </div>
        <span className="text-[10px] font-mono text-zinc-500 shrink-0">
          {item.city}
        </span>
      </div>
    </div>
  );
}

export function ClientRatingsFlow() {
  const firstHalf = clientRatings.slice(0, 13);
  const secondHalf = clientRatings.slice(13);
  const row1 = [...firstHalf, ...firstHalf];
  const row2 = [...secondHalf, ...secondHalf];

  return (
    <section className="relative w-full overflow-hidden py-20 sm:py-24">
      {/* Subtle Tricolor Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-96 rounded-full bg-[#FF9933]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 right-1/4 h-72 w-96 rounded-full bg-[#138808]/14 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF9933]/35 bg-[#FF9933]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD08A]">
              <AshokaChakra className="h-3.5 w-3.5 text-blue-400" />
              25+ Top Client Ratings · Live Feed
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Loved by founders, schools &amp;{" "}
              <span className="text-gradient-accent">Pan-India brands.</span>
            </h2>
          </div>

          {/* Aggregate Rating Pill */}
          <div className="glass-panel rounded-2xl px-5 py-3.5 border border-white/12 flex items-center gap-4 shrink-0 self-start md:self-auto">
            <div className="flex items-center gap-0.5 text-[#FF9933]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FF9933]" />
              ))}
            </div>
            <div className="h-6 w-px bg-white/15" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-white">
                4.9 / 5.0 Average
              </div>
              <div className="text-[11px] text-[#86efac]">
                {clientRatings.length}+ Featured Ratings
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edge Fade Masks */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 sm:w-32 bg-gradient-to-r from-[#040712] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 sm:w-32 bg-gradient-to-l from-[#040712] to-transparent"
        />

        {/* Dual Opposite Running Rows */}
        <div className="space-y-5">
          <div className="animate-marquee flex items-stretch gap-5">
            {row1.map((item, idx) => (
              <RatingCard key={`r1-${item.id}-${idx}`} item={item} />
            ))}
          </div>

          <div className="animate-marquee-reverse flex items-stretch gap-5">
            {row2.map((item, idx) => (
              <RatingCard key={`r2-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
