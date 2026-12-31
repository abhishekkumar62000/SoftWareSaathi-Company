import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { industriesData } from "@/data/industries";
import {
  IndustriesShowcase,
  IndustryIcon,
} from "@/components/IndustriesShowcase";

export const metadata: Metadata = {
  title: "Industries — 96 Real-World Software Solutions Across 12 Sectors",
  description:
    "Explore 8 real-world, real-time software & business solutions for every industry: Healthcare, Education, Retail, Manufacturing, Real Estate, Finance, Logistics, Hospitality, Startups, Enterprises, Agriculture & Professional Services.",
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col">
      {/* Bold Tricolor Hero Banner */}
      <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/4 h-[520px] w-[720px] rounded-full bg-[#FF9933]/18 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-[460px] w-[620px] rounded-full bg-[#138808]/20 blur-[130px]"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FF9933]/35 bg-[#FF9933]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFD08A]">
            <Sparkles className="h-3.5 w-3.5 text-[#FF9933]" />
            12 Industries · 96 Real-World Software Solutions
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            No matter your industry, we build software that{" "}
            <span className="text-gradient-accent">speaks your language.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Explore 8 real-time, problem-solving software blueprints for every
            sector — complete with Before/After impact and exact build plans.
          </p>
        </div>
      </section>

      {/* Interactive Searchable Spotlight Stage */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <IndustriesShowcase />
      </section>

      {/* Light Pearl Tricolor Contrast Matrix — All 12 Industries & 6 Ideas Each */}
      <section className="relative w-full overflow-hidden bg-[#f6f7fb] text-slate-950 py-24 sm:py-28">
        <div className="tricolor-bar absolute top-0 inset-x-0 z-20" aria-hidden="true" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 -left-24 h-[440px] w-[540px] rounded-full bg-[#FF9933]/20 blur-[120px]" />
          <div className="absolute -bottom-28 -right-24 h-[440px] w-[540px] rounded-full bg-[#22c55e]/22 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.2]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ea580c]">
              Complete 96-Solution Sector Directory
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-950">
              One Technology Partner. Unlimited Possibilities.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesData.map((ind) => (
              <div
                id={ind.id}
                key={ind.id}
                className="group scroll-mt-24 rounded-3xl bg-white/95 border border-slate-200/90 p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#FF9933]/60 hover:shadow-[0_24px_60px_-20px_rgba(255,153,51,0.2)] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#ea580c] transition group-hover:bg-slate-950 group-hover:text-white shrink-0">
                      <IndustryIcon id={ind.id} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-950">
                        {ind.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#15803d]">
                        {ind.headline}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {ind.description}
                  </p>
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      8 Real-World Software Solutions
                    </div>
                    {ind.projectIdeas.map((idea) => (
                      <div
                        key={idea.title}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#15803d] shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-medium text-slate-900">
                            {idea.title}
                          </strong>{" "}
                          <span className="text-slate-400">({idea.timeline})</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/contact?industry=${encodeURIComponent(ind.name)}`}
                  className="inline-flex items-center gap-1.5 pt-4 border-t border-slate-200 text-xs font-semibold text-slate-900 hover:text-[#ea580c] transition"
                >
                  Request {ind.shortName} Software Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing Bold Pitch */}
      <section className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#FF9933]/35 bg-gradient-to-br from-[#FF9933]/12 via-[#070a15] to-[#138808]/16 p-10 sm:p-14 text-center space-y-6">
          <div className="tricolor-bar-soft absolute top-0 inset-x-0" aria-hidden="true" />
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            Running a niche or unique business?
          </h2>
          <p className="text-base text-zinc-300 max-w-2xl mx-auto">
            Even better. Tell us how your business works on a quick call — we
            love designing bespoke software that gives you an edge no competitor
            can buy off the shelf.
          </p>
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold"
          >
            Start Your Custom Blueprint
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
