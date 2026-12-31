import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { clientImpactStats } from "@/data/clients";
import { ClientsShowcase } from "@/components/ClientsShowcase";
import { ClientRatingsFlow } from "@/components/ClientRatingsFlow";

export const metadata: Metadata = {
  title: "Clients & Live Projects",
  description:
    "Explore Software Saathi's 500+ clients served, 500+ launched projects, 316 GitHub repositories, and featured live partners including Cityking Masala, Shree Saket Makhana, Ambition Public School, IT.PlacementX, Swayam Healing, Mithila Madhur Oil, and Sehaat Saathi.",
};

export default function ClientsPage() {
  return (
    <div className="flex flex-col">
      {/* Bold Hero */}
      <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[500px] w-[1000px] rounded-full bg-gradient-to-b from-amber-500/14 via-indigo-500/18 to-transparent blur-[120px]"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            Our Happy Clients &amp; Live Ecosystem
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            Trusted by brands that{" "}
            <span className="text-gradient-accent">
              refuse to stand still.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            From Pan-India FMCG leaders and modern schools to AI-powered career
            and healthcare platforms — here are real businesses running on
            software we engineered.
          </p>
        </div>
      </section>

      {/* Impact Stats Strip */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {clientImpactStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel rounded-2xl p-5 text-center border border-white/10"
            >
              <div className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-zinc-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Clients Showcase */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <ClientsShowcase />
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* 25+ Client Ratings Running Flow */}
      <ClientRatingsFlow />

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* Closing CTA */}
      <section className="mx-auto w-full max-w-5xl px-4 py-20 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          Ready to become our next{" "}
          <span className="text-gradient-accent">success story?</span>
        </h2>
        <p className="text-base text-zinc-400 max-w-xl mx-auto">
          Let&apos;s build your website, mobile app, custom ERP, or AI solution
          with the same craft and commitment.
        </p>
        <div className="pt-2">
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
