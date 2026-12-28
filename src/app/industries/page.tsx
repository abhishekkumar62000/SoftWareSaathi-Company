import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { industriesData } from "@/data/industries";
import {
  IndustriesShowcase,
  IndustryIcon,
} from "@/components/IndustriesShowcase";

export const metadata: Metadata = {
  title: "Industries — Custom Software for Every Sector",
  description:
    "Explore custom software solutions for Healthcare, Education, Retail, Manufacturing, Real Estate, Finance, Logistics, Hospitality, Startups, Enterprises, Agriculture & Professional Services.",
};

export default function IndustriesPage() {
  return (
    <div className="flex flex-col">
      {/* Bold Hero Banner */}
      <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[520px] w-[1040px] rounded-full bg-gradient-to-b from-cyan-500/18 via-indigo-500/15 to-transparent blur-[120px]"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            12+ Industries · Infinite Custom Possibilities
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            No matter your industry, we build software that{" "}
            <span className="text-gradient-accent">speaks your language.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Every sector runs on its own rules, bottlenecks, and customers.
            Select your industry below to explore a tailored digital blueprint.
          </p>
        </div>
      </section>

      {/* Interactive Searchable Spotlight Stage */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <IndustriesShowcase />
      </section>

      {/* Light Pearl Contrast Matrix — All 12 Industries */}
      <section className="relative w-full overflow-hidden bg-[#f6f7fb] text-slate-950 py-24 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 -left-24 h-[420px] w-[520px] rounded-full bg-indigo-300/25 blur-[120px]" />
          <div className="absolute -bottom-28 -right-24 h-[420px] w-[520px] rounded-full bg-cyan-200/35 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.2]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              Complete Sector Directory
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
                className="group scroll-mt-24 rounded-3xl bg-white/90 border border-slate-200/90 p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-[0_24px_60px_-20px_rgba(79,70,229,0.2)] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="h-11 w-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 transition group-hover:bg-slate-950 group-hover:text-white">
                      <IndustryIcon id={ind.id} className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-950">
                        {ind.name}
                      </h3>
                      <p className="text-[11px] font-medium text-indigo-600">
                        {ind.headline}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {ind.description}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {ind.solutions.map((sol) => (
                      <li
                        key={sol}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?industry=${encodeURIComponent(ind.name)}`}
                  className="inline-flex items-center gap-1.5 pt-4 border-t border-slate-200 text-xs font-semibold text-slate-900 hover:text-indigo-600 transition"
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
        <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/30 bg-gradient-to-br from-cyan-950/50 via-[#090d1a] to-indigo-950/50 p-10 sm:p-14 text-center space-y-6">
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
            className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Start Your Custom Blueprint
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
