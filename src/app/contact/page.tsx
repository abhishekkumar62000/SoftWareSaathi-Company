import type { Metadata } from "next";
import { Suspense } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us — Start Your Project",
  description:
    "Connect with Software Saathi for custom software development, mobile apps, websites, ERP/CRM, and AI automation. Get a free consultation and custom quote today.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      {/* Bold Hero */}
      <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[500px] w-[1040px] rounded-full bg-gradient-to-b from-indigo-500/22 via-cyan-500/12 to-transparent blur-[120px]"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Accepting New Projects · Free Consultation
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            Great software starts with{" "}
            <span className="text-gradient-accent">one bold conversation.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Share your idea, bottleneck, or product vision. We&apos;ll reply with a
            clear architecture roadmap and honest quotation — zero obligation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 pt-2 text-xs text-zinc-400">
            {[
              "Free Discovery Call",
              "Clear Architecture Plan",
              "Honest Pricing",
              "Fast WhatsApp Support",
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main Split Contact Stage */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Quick-Connect Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Instant WhatsApp Hero Card */}
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative overflow-hidden rounded-3xl border border-emerald-400/35 bg-gradient-to-br from-emerald-600/25 via-emerald-950/60 to-[#070f10] p-7 transition hover:-translate-y-1 hover:border-emerald-300/60 shadow-[0_24px_60px_-24px_rgba(16,185,129,0.4)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <ArrowUpRight className="h-5 w-5 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <div className="mt-5 space-y-1">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                  Fastest Response
                </div>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Chat on WhatsApp
                </h2>
                <p className="text-sm text-zinc-300">
                  Talk directly with our founder &amp; tech team about your idea.
                </p>
              </div>
            </a>

            {/* Phone & Email Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="glass-panel rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Direct Call
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/[^+\d]/g, "")}`}
                      className="font-display text-lg font-semibold text-white hover:text-cyan-300 transition"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Email Us
                  </div>
                </div>
                <div className="flex flex-col space-y-1">
                  {siteConfig.emails.map((e) => (
                    <a
                      key={e}
                      href={`mailto:${e}`}
                      className="text-sm font-medium text-white hover:text-cyan-300 transition break-all"
                    >
                      {e}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Office & Hours */}
            <div className="glass-panel rounded-2xl p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Headquarters
                  </div>
                  <div className="text-white mt-0.5">{siteConfig.location}</div>
                </div>
              </div>
              <div className="h-px bg-white/10" />
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Working Hours
                  </div>
                  <div className="text-white mt-0.5">{siteConfig.openingHours}</div>
                </div>
              </div>
            </div>

            {/* Creative Note */}
            <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/5 p-5 flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-xs text-zinc-300 leading-relaxed">
                Serving startups, schools, hospitals, FMCG brands &amp;
                enterprises across <strong className="text-white">India &amp; worldwide</strong>.
              </p>
            </div>
          </div>

          {/* Right Interactive Project Brief Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="glass-panel rounded-3xl p-8 text-zinc-400">
                  Loading project brief...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
