import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  Lightbulb,
  MessageCircle,
  Mic,
  Phone,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { CouponBadge } from "@/components/CouponBadge";
import { YoungEntrepreneursBiharSection } from "@/components/YoungEntrepreneursBiharSection";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Young Entrepreneurs Movement – Bihar | Build Your Startup, Build Bihar",
  description:
    "Join the Young Entrepreneurs Movement – Bihar presented by TechSeva IT Solutions & Software Saathi. We need young youth entrepreneurs! Get platform, mentorship, live seminars, and startup support.",
  keywords: [
    "Young Entrepreneurs Movement Bihar",
    "Youth Entrepreneurs Bihar",
    "Startup Hub Bihar",
    "TechSeva IT Solutions",
    "Software Saathi Startup Mentorship",
    "Madhubani Startup Community",
  ],
};

const movementPillars = [
  {
    num: "01",
    icon: Lightbulb,
    title: "Top Ideas",
    subtitle: "Top Notch Ideas ki Talash",
    desc: "Have a bold idea that can solve a real problem or change lives? We actively scout driven young founders with fresh, fearless thinking.",
  },
  {
    num: "02",
    icon: Users,
    title: "Mentorship",
    subtitle: "Experienced Mentors ka Margdarshan",
    desc: "Learn directly from builders and entrepreneurs who have shipped real software, HealthTech, EdTech, and business ventures from Bihar.",
  },
  {
    num: "03",
    icon: Handshake,
    title: "Platform",
    subtitle: "Apne Startup ko Sahi Platform",
    desc: "From MVP development and branding to websites, apps, and go-to-market guidance — get the complete launchpad your idea deserves.",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Grow Together",
    subtitle: "Bihar se Build Karein Apna Empire",
    desc: "Join a tribe of action-takers committed to making Bihar a thriving startup capital — building globally competitive companies from home.",
  },
];

const joinMessage = encodeURIComponent(
  "Hello Team! I want to join the Young Entrepreneurs Movement – Bihar.\nI have an idea / startup mindset and would love to know about upcoming seminars & mentorship.\nCoupon Code: MINDSET30"
);

export default function YoungEntrepreneursBiharPage() {
  return (
    <div className="flex flex-col">
      {/* HERO — Poster + High-Energy Mission */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/4 h-[520px] w-[720px] rounded-full bg-indigo-600/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-20 right-0 h-[460px] w-[560px] rounded-full bg-amber-500/18 blur-[130px]"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left High-Energy Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-200">
                <Rocket className="h-3.5 w-3.5 text-amber-300" />
                TechSeva &amp; Software Saathi Presents
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.03] text-white">
                Young Entrepreneurs{" "}
                <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 bg-clip-text text-transparent">
                  Movement — Bihar.
                </span>
              </h1>

              <p className="font-display text-xl sm:text-2xl font-medium text-amber-300 leading-snug">
                Idea Hai? Pagalpan Hai? Dedication Hai? Toh Hum Aapke Saath
                Hain!
              </p>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                <strong className="text-white">
                  We Need Young Youth Entrepreneurs.
                </strong>{" "}
                If you are a driven young mind ready to build something
                meaningful that transforms lives, we give you the{" "}
                <span className="text-cyan-300 font-semibold">
                  Platform · Mentorship · Support
                </span>{" "}
                to turn your dream into a real startup — right from Bihar.
              </p>

              {/* Interactive Coupon Badge */}
              <div className="pt-1">
                <CouponBadge code="MINDSET30" />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${joinMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-[0_12px_36px_-10px_rgba(255,255,255,0.4)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Join the Movement on WhatsApp
                </a>
                <a
                  href="tel:+916200087830"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-zinc-100 hover:bg-white/[0.1] transition"
                >
                  <Phone className="h-4 w-4 text-amber-300" />
                  +91-6200087830
                </a>
              </div>
            </div>

            {/* Right Official Movement Poster */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative rounded-[2rem] p-1.5 bg-gradient-to-br from-amber-400 via-indigo-500 to-cyan-400 shadow-[0_32px_100px_-20px_rgba(245,158,11,0.35)] max-w-md w-full">
                <img
                  src="/images/young-entrepreneurs-bihar.jpg"
                  alt="Young Entrepreneurs Movement Bihar — Official Poster"
                  className="w-full rounded-[1.7rem] object-cover bg-[#050814]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENTREPRENEUR VIDEO SHOWCASE (video01 & video02) */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            Watch the Movement in Action
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Entrepreneur Stories &amp; Vision Films
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Hit play to experience the energy, mindset, and mission behind our
            startup movement in Bihar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="rounded-3xl border border-[#FF9933]/35 bg-[#090c16] p-3.5 shadow-2xl space-y-3 flex flex-col items-center">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-[9/16] w-full max-h-[540px]">
              <video
                src="/videos/video01.mp4"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain bg-black"
              />
            </div>
            <div className="w-full px-2 pb-1 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-white">
                  Entrepreneur Vision — Film 01
                </div>
                <div className="text-xs text-zinc-400">
                  Idea · Mindset · Execution
                </div>
              </div>
              <span className="rounded-full bg-[#FF9933]/15 border border-[#FF9933]/35 px-2.5 py-0.5 text-[10px] font-mono text-[#FF9933]">
                9:16 Reel
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-[#22c55e]/35 bg-[#08120c] p-3.5 shadow-2xl space-y-3 flex flex-col items-center">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black aspect-[4/5] w-full max-h-[540px]">
              <video
                src="/videos/video02.mp4"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain bg-black"
              />
            </div>
            <div className="w-full px-2 pb-1 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-white">
                  Entrepreneur Showcase — Film 02
                </div>
                <div className="text-xs text-zinc-400">
                  Build Your Startup · Build Bihar
                </div>
              </div>
              <span className="rounded-full bg-[#22c55e]/15 border border-[#22c55e]/35 px-2.5 py-0.5 text-[10px] font-mono text-[#22c55e]">
                Featured
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 PILLARS — LIGHT PEARL CONTRAST BAND */}
      <section className="relative w-full overflow-hidden bg-[#f6f7fb] text-slate-950 py-24 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 -left-24 h-[420px] w-[520px] rounded-full bg-amber-200/35 blur-[120px]" />
          <div className="absolute -bottom-28 -right-24 h-[420px] w-[520px] rounded-full bg-indigo-200/35 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.2]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
              <Sparkles className="h-3.5 w-3.5" />
              Bihar Ko Young Entrepreneurs Ki Jarurat Hai
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-slate-950">
              Build Your Startup. Build Bihar. Build the Future.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {movementPillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.num}
                  className="rounded-3xl bg-white/90 border border-slate-200/90 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {p.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      {p.title}
                    </h3>
                    <div className="text-xs font-semibold text-indigo-600 mt-0.5">
                      {p.subtitle}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE SEMINARS & MEETUPS SECTION */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-[2.25rem] border border-amber-400/30 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
              <Mic className="h-3.5 w-3.5" />
              Live Seminars &amp; Meetups
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              Hum Live Seminar &amp; Meetups Karne Wale Hain
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Where we meet in person, listen to your vision, select{" "}
              <strong className="text-white">TOP YOUNG MINDS</strong>, and back
              them with technology support, mentorship, and execution guidance
              to build successful startups from Bihar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-zinc-200">
              {[
                "Idea Validation & Pitch Sessions",
                "1-on-1 Founder Mentorship",
                "Tech & MVP Build Guidance",
                "Startup Networking in Bihar",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-300 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl border border-white/12 bg-[#070a14]/90 p-7 space-y-5 text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Startup Hub Mission
            </div>
            <div className="font-display text-2xl sm:text-3xl font-bold text-white">
              Idea to Innovation.
              <br />
              <span className="text-gradient-accent">
                Together for Bihar.
              </span>
            </div>
            <p className="text-xs text-zinc-400">
              Use code <strong className="text-amber-300 font-mono">MINDSET30</strong> when
              reaching out for young entrepreneur offers.
            </p>
            <div className="flex flex-col gap-3 pt-1">
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${joinMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
              >
                Register Interest on WhatsApp
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-zinc-200 hover:bg-white/[0.1] transition"
              >
                Submit Your Startup Idea
              </Link>
            </div>
          </div>
        </div>
      </section>

      <YoungEntrepreneursBiharSection showFullPageLink={false} />
    </div>
  );
}
