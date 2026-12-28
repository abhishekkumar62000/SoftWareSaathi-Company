import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, ShieldCheck, Layers } from "lucide-react";
import { ServicesBrowser } from "@/components/ServicesBrowser";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Services — Custom Software, AI, Mobile & Digital Growth",
  description:
    "Explore Software Saathi's 14 end-to-end IT and software engineering services: Custom Software, SaaS & MVPs, Web & Mobile Apps, AI Automation, Data Science, E-Commerce, APIs, UI/UX, Dashboards, and Cloud.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      {/* Bold Editorial Hero Banner */}
      <section className="relative overflow-hidden pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[500px] w-[1000px] rounded-full bg-gradient-to-b from-indigo-500/22 via-violet-500/12 to-transparent blur-[120px]"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            {servicesData.length} Full-Spectrum Digital Services
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            If you can imagine it,{" "}
            <span className="text-gradient-accent">
              we can engineer, automate &amp; scale it.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Most agencies do one piece. Software Saathi unites{" "}
            <strong className="text-white">
              engineering, AI, product design, data, and growth
            </strong>{" "}
            under one roof — so your idea ships faster, cleaner, and built for
            real revenue.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              Idea-to-Launch Delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-indigo-400" />
              Custom Architecture
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Long-Term Support
            </span>
          </div>
        </div>
      </section>

      {/* Interactive Filterable Services Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <ServicesBrowser />
      </section>

      {/* Bold Closing Pitch Strip */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-indigo-400/30 bg-gradient-to-br from-indigo-950/60 via-[#0b0e1c] to-violet-950/50 p-10 sm:p-14 text-center space-y-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-indigo-500/25 blur-[90px]"
          />
          <h2 className="relative z-10 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            Don&apos;t see your exact software listed?
          </h2>
          <p className="relative z-10 text-base text-zinc-300 max-w-2xl mx-auto">
            Good — custom software is our specialty. Bring us your toughest
            workflow problem and we&apos;ll architect a solution built exclusively
            for your business.
          </p>
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold"
            >
              Discuss Your Custom Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-medium text-white hover:bg-white/[0.1] transition"
            >
              Browse Industry Solutions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
