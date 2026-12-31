import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { developerProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — 500+ AI Agents, RAG, ML, Power BI & Software Builds",
  description:
    "Explore 500+ projects including AI agents, RAG pipelines, healthcare diagnostics, banking fraud detection, Power BI dashboards, and custom business systems built at TechSeva & Software Saathi.",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col">
      {/* Bold Tricolor Hero */}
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
            500+ Projects · 316+ GitHub Repos
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            Real engineering.{" "}
            <span className="text-gradient-accent">
              500+ AI &amp; software builds shipped.
            </span>
          </h1>

          {/* Powerful Innovative Statement Card */}
          <div className="mx-auto max-w-3xl rounded-3xl p-[1.5px] bg-gradient-to-r from-[#FF9933]/65 via-white/30 to-[#138808]/65 shadow-[0_20px_60px_-20px_rgba(255,153,51,0.22)]">
            <div className="rounded-[1.42rem] bg-[#070b16]/95 backdrop-blur-xl px-6 py-5 sm:px-8 sm:py-6 space-y-4">
              <p className="font-display text-base sm:text-xl font-medium text-white leading-relaxed">
                &ldquo;We don&apos;t just write code — we engineer{" "}
                <span className="text-[#FF9933]">autonomous AI agents</span>,{" "}
                <span className="text-white underline decoration-blue-400/60 underline-offset-4">
                  scalable SaaS products
                </span>
                , and{" "}
                <span className="text-[#22c55e]">
                  real-world business software
                </span>{" "}
                that turn bold ideas into unstoppable digital empires.&rdquo;
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-[11px] font-mono uppercase tracking-wider">
                <span className="rounded-full border border-[#FF9933]/35 bg-[#FF9933]/10 px-3 py-1 text-[#FFD08A]">
                  500+ Total Launches
                </span>
                <span className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-white">
                  316 GitHub Repos
                </span>
                <span className="rounded-full border border-[#22c55e]/35 bg-[#138808]/20 px-3 py-1 text-[#86efac]">
                  100+ Live Client Systems
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-2xl mx-auto">
            Explore {developerProjects.length} featured developer builds &amp;
            our <strong className="text-zinc-200">Top 100 Industry Projects</strong>{" "}
            from our 500+ project catalog across Healthcare, Banking, Retail,
            OTT, Sports, Real Estate, Power BI &amp; Agentic AI.
          </p>
        </div>
      </section>

      {/* Filterable 45-Project Directory */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <ProjectsDirectory />
      </section>

      {/* Closing CTA */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-24 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          Want a custom build like these{" "}
          <span className="text-gradient-accent">for your business?</span>
        </h2>
        <p className="text-base text-zinc-400 max-w-xl mx-auto">
          Tell us what you want to automate or launch — we&apos;ll architect it
          around your exact workflow.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
