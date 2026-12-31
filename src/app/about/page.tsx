import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Compass,
  Cpu,
  ExternalLink,
  Globe,
  Handshake,
  HeartHandshake,
  MapPin,
  Radio,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  PlaySquare,
  Quote,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { YoungEntrepreneursBiharSection } from "@/components/YoungEntrepreneursBiharSection";

export const metadata: Metadata = {
  title:
    "About Software Saathi & Founder Abhishek Kumar | Custom Software & AI Company in India",
  description:
    "Software Saathi (evolved from parent company TechSeva IT Solutions) is a custom software, mobile app, ERP/CRM, and AI automation company founded by serial entrepreneur Abhishek Kumar in Madhubani, Bihar, India — part of a multi-venture ecosystem including Sehaat Saathi, EduSchool Saathi & Building Bihar News.",
  keywords: [
    "About Software Saathi",
    "Abhishek Kumar Entrepreneur",
    "Software Development Company in Bihar",
    "Custom Software Company in Madhubani",
    "AI Automation Company India",
    "TechSeva IT Solutions Parent Company",
    "Sehaat Saathi HealthTech",
    "EduSchool Saathi EdTech",
    "Building Bihar News",
    "Serial Entrepreneur Bihar India",
  ],
  openGraph: {
    title: "About Software Saathi | Built by Serial Entrepreneur Abhishek Kumar",
    description:
      "500+ clients served, 500+ projects launched, 316 GitHub repositories. Discover the vision, ventures, and engineering philosophy behind Software Saathi.",
    type: "profile",
  },
};

const values = [
  {
    num: "01",
    icon: Compass,
    title: "Outcomes Over Output",
    desc: "We don't ship lines of code for vanity metrics. Every screen, API, and workflow is engineered to save hours, win trust, and multiply business revenue.",
  },
  {
    num: "02",
    icon: Cpu,
    title: "AI-First by Default",
    desc: "Where others bolt on automation as an afterthought, we weave intelligent AI agents, WhatsApp workflows, and smart analytics directly into your core product.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Enterprise Craft. Startup Speed.",
    desc: "Clean TypeScript architecture, mobile-first UX, and resilient cloud deployment—built to launch fast today and scale effortlessly for years.",
  },
  {
    num: "04",
    icon: HeartHandshake,
    title: "A True Long-Term Saathi",
    desc: "Agencies vanish after invoicing. We stay in your corner—monitoring performance, shipping upgrades, and guiding your next digital leap.",
  },
];

const journeyMilestones = [
  {
    step: "CHAPTER 01",
    title: "Rooted in Purpose — TechSeva IT Solutions",
    desc: "Founded in Madhubani, Bihar with one conviction: world-class websites, apps, and software shouldn't belong only to metro giants.",
  },
  {
    step: "CHAPTER 02",
    title: "Proof at Scale — 500+ Launches",
    desc: "Rapidly partnered with 500+ businesses across FMCG, retail, schools, clinics, and startups—backed by 316+ open-source & engineering repositories.",
  },
  {
    step: "CHAPTER 03",
    title: "Beyond Services — Multi-Venture Builder",
    desc: "Expanded into an entrepreneurial ecosystem launching dedicated platforms: Sehaat Saathi (HealthTech), EduSchool Saathi (EdTech), and Building Bihar News.",
  },
  {
    step: "CHAPTER 04",
    title: "The Bold Next Era — Software Saathi",
    desc: "A sharper identity, elevated engineering bar, and global ambition—standing as the trusted technology companion for ambitious founders everywhere.",
  },
];

const aboutFaqs = [
  {
    q: "Who is the founder of Software Saathi?",
    a: "Software Saathi is founded by Abhishek Kumar, a serial entrepreneur, AI/ML engineer, and multi-venture builder based in Madhubani, Bihar, India. He also leads parent company TechSeva IT Solutions, Sehaat Saathi (HealthTech), EduSchool Saathi (EdTech), and media house Building Bihar News.",
  },
  {
    q: "What is the relationship between Software Saathi and TechSeva IT Solutions?",
    a: "TechSeva IT Solutions is the parent IT solutions company. Software Saathi is its transformed, flagship software development and AI engineering brand serving startups, SMEs, schools, healthcare providers, and enterprises across India and globally.",
  },
  {
    q: "Where is Software Saathi located and who do you serve?",
    a: "Software Saathi is headquartered at Bara Bazar, Madhubani, Bihar, India, and delivers custom software, mobile apps, ERP/CRM systems, and AI automation remotely for clients across India and worldwide.",
  },
  {
    q: "What makes Software Saathi different from typical web agencies?",
    a: "We are not just freelancers building static templates. As active product builders running our own HealthTech and EdTech platforms, we bring real startup product thinking, full-stack engineering, AI automation, and 3+ years of proven execution to every client project.",
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Software Saathi",
        parentOrganization: {
          "@type": "Organization",
          name: "TechSeva IT Solutions",
        },
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/logo.webp`,
        description:
          "Custom software development, mobile application, ERP/CRM, web engineering, and AI automation company in Madhubani, Bihar, India.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bara Bazar",
          addressLocality: "Madhubani",
          addressRegion: "Bihar",
          addressCountry: "IN",
        },
        founder: {
          "@type": "Person",
          name: "Abhishek Kumar",
        },
      },
      {
        "@type": "Person",
        name: "Abhishek Kumar",
        jobTitle: "Serial Entrepreneur, AI/ML Engineer & Founder",
        url: siteConfig.founder.portfolioUrl,
        image: `${siteConfig.url}/images/founder.jpg`,
        sameAs: [
          siteConfig.founder.linkedin,
          siteConfig.founder.github,
          siteConfig.founder.twitter,
        ],
        worksFor: [
          { "@type": "Organization", name: "Software Saathi" },
          { "@type": "Organization", name: "TechSeva IT Solutions" },
          { "@type": "Organization", name: "Sehaat Saathi" },
          { "@type": "Organization", name: "EduSchool Saathi" },
          { "@type": "Organization", name: "Building Bihar News" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: aboutFaqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <article className="flex flex-col">
      {/* Structured Data for SEO / GEO / AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO — Bold Editorial Split with Official Brand Emblem */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/4 h-[520px] w-[720px] rounded-full bg-indigo-600/22 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 right-0 h-[440px] w-[560px] rounded-full bg-cyan-500/14 blur-[130px]"
        />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-200">
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                Software Saathi · Built in Bihar, Engineered for the World
              </div>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.03] text-white">
                Great ideas deserve more than code.{" "}
                <span className="text-gradient-accent">
                  They deserve a relentless partner.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl">
                <strong className="text-white">Software Saathi</strong> — the
                flagship software &amp; AI arm of parent company{" "}
                <strong className="text-white">{siteConfig.formerName}</strong>{" "}
                — is a premier custom software development company in{" "}
                <span className="text-white font-medium">
                  Madhubani, Bihar, India
                </span>
                . We build high-impact websites, mobile apps, custom ERP/CRM
                platforms, and intelligent AI automation that turn bold business
                visions into unstoppable digital engines.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shadow-[0_12px_36px_-10px_rgba(255,255,255,0.4)]"
                >
                  Build With Software Saathi
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/clients"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-zinc-100 hover:bg-white/[0.1] transition"
                >
                  See 500+ Client Stories
                </Link>
              </div>

              <div className="inline-flex items-center gap-2 text-xs text-zinc-400 pt-1">
                <MapPin className="h-4 w-4 text-cyan-400" />
                <span>{siteConfig.location} · Serving India &amp; Global Clients</span>
              </div>
            </div>

            {/* Right Official Logo Showcase Emblem */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="absolute h-80 w-80 rounded-full border border-indigo-400/20"
                />
                <div
                  aria-hidden="true"
                  className="absolute h-64 w-64 rounded-full border border-dashed border-white/15"
                />
                <div className="relative rounded-[2.2rem] p-[2px] bg-gradient-to-br from-indigo-400 via-violet-500 to-cyan-400 shadow-[0_32px_100px_-20px_rgba(99,102,241,0.55)]">
                  <div className="rounded-[2.1rem] bg-[#0a0c16] p-8 flex flex-col items-center text-center space-y-5">
                    <div className="h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
                      <img
                        src="/images/logo.webp"
                        alt="Software Saathi Official Brand Logo"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="font-display text-2xl font-bold text-white">
                        Software{" "}
                        <span className="text-gradient-accent">Saathi</span>
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400">
                        Your Ideas. Our Technology.
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-3.5 py-1 text-[11px] font-medium text-emerald-300">
                      <Handshake className="h-3.5 w-3.5" />
                      Parent: TechSeva IT Solutions
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED IMPACT COUNTERS */}
      <section
        aria-label="Verified company statistics"
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-20"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {siteConfig.stats.map((stat) => (
            <AnimatedCounter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </section>

      {/* LIGHT PEARL CONTRAST BAND — Why We Exist & 4 Pillars */}
      <section className="relative w-full overflow-hidden bg-[#f6f7fb] text-slate-950 py-24 sm:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-28 -right-24 h-[440px] w-[560px] rounded-full bg-indigo-300/30 blur-[120px]" />
          <div className="absolute -bottom-28 -left-24 h-[440px] w-[560px] rounded-full bg-cyan-200/35 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.2]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
                The Software Saathi Difference
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-slate-950">
                In Hindi, <span className="text-indigo-600">Saathi</span> means
                companion. We build like one.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-slate-700 leading-relaxed">
              <p>
                Most businesses don&apos;t fail from a lack of ambition — they
                get slowed down by rigid spreadsheets, disconnected tools, and
                short-sighted vendors who disappear after delivery.
              </p>
              <p>
                <strong className="text-slate-950">Software Saathi</strong>{" "}
                exists to change that story. We combine{" "}
                <strong className="text-slate-950">
                  custom software development, mobile apps, UI/UX design, and
                  AI automation
                </strong>{" "}
                into complete digital ecosystems engineered specifically around
                how your organization actually operates.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm font-medium text-slate-900">
                {[
                  { icon: Code2, text: "Custom ERP, CRM & SaaS Systems" },
                  { icon: Smartphone, text: "Android & iOS Mobile Apps" },
                  { icon: Bot, text: "AI Agents & Workflow Automation" },
                  { icon: Rocket, text: "High-Converting Web & SEO Growth" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2.5 rounded-2xl bg-white/90 border border-slate-200 px-4 py-3.5 shadow-sm"
                  >
                    <item.icon className="h-4 w-4 text-indigo-600 shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.num}
                  className="rounded-3xl bg-white/90 border border-slate-200/90 p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {v.num}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-950">
                    {v.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* EVOLUTION TIMELINE */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 space-y-12">
        <Reveal className="max-w-3xl space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Our Journey
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            From one ambitious agency to a multi-venture tech ecosystem.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyMilestones.map((m, idx) => (
            <Reveal key={m.step} delay={idx * 0.06}>
              <SpotlightCard className="rounded-3xl p-7 h-full space-y-3">
                <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-indigo-300">
                  {m.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {m.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{m.desc}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXECUTIVE FOUNDER SPOTLIGHT — SEO / GEO / AEO Authority */}
      <section
        id="founder"
        aria-label="Founder Abhishek Kumar"
        className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="relative overflow-hidden rounded-[2.25rem] border border-indigo-400/30 bg-gradient-to-br from-[#0b0f1f] via-[#090b14] to-[#08121c] p-8 sm:p-12 shadow-[0_32px_100px_-24px_rgba(99,102,241,0.35)] space-y-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-indigo-600/20 blur-[120px]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Founder Portrait */}
            <div className="lg:col-span-5 space-y-4">
              <div className="w-full p-1 rounded-3xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-2xl">
                <img
                  src={siteConfig.founder.photo}
                  alt="Abhishek Kumar — Founder & Serial Entrepreneur at Software Saathi"
                  className="w-full aspect-[16/10] rounded-[20px] object-cover object-top bg-slate-950"
                />
              </div>
              <blockquote className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 flex items-start gap-3">
                <Quote className="h-5 w-5 text-cyan-400 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm italic text-zinc-200 leading-relaxed">
                  &ldquo;When technology solves a real human problem — in a
                  hospital, a school, or a growing business — that&apos;s when
                  impact becomes unstoppable.&rdquo;
                </p>
              </blockquote>
            </div>

            {/* Founder Bio & Multi-Venture Empire */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
                <Sparkles className="h-3.5 w-3.5" />
                Serial Entrepreneur · Multi-Venture Builder
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
                  {siteConfig.founder.name}
                </h2>
                <p className="mt-1.5 text-sm sm:text-base font-medium text-indigo-300">
                  Founder &amp; CEO · AI/ML Engineer · Media House Leader ·{" "}
                  {siteConfig.founder.location}
                </p>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {siteConfig.founder.bio}
              </p>

              {/* 4 Software Ventures Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {siteConfig.founder.ventures.map((v) => (
                  <a
                    key={v.name}
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 hover:border-indigo-400/50 hover:bg-white/[0.06] transition"
                  >
                    <div className="text-sm font-semibold text-white flex items-center justify-between">
                      {v.name}
                      <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-cyan-300 transition" />
                    </div>
                    <div className="text-xs text-zinc-400 mt-0.5">{v.role}</div>
                  </a>
                ))}
              </div>

              {/* Media House Highlight Bar */}
              <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/12 via-orange-500/8 to-transparent p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-300 shrink-0">
                    <Radio className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                      Media House
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {siteConfig.founder.mediaHouse.name}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <a
                    href={siteConfig.founder.mediaHouse.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-blue-400/35 bg-blue-500/15 px-4 py-1.5 text-blue-200 hover:bg-blue-500/25 transition"
                  >
                    Facebook
                  </a>
                  <a
                    href={siteConfig.founder.mediaHouse.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/35 bg-rose-500/15 px-4 py-1.5 text-rose-200 hover:bg-rose-500/25 transition"
                  >
                    <PlaySquare className="h-3.5 w-3.5" />
                    YouTube Live
                  </a>
                </div>
              </div>

              {/* Direct Profile Links */}
              <div className="flex flex-wrap items-center gap-5 pt-2">
                <a
                  href={siteConfig.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition"
                >
                  <ExternalLink className="h-4 w-4 text-indigo-400" />
                  LinkedIn
                </a>
                <a
                  href={siteConfig.founder.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 hover:text-white transition"
                >
                  <Code2 className="h-4 w-4" />
                  GitHub (316 Repos)
                </a>
                <a
                  href={siteConfig.founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-white transition"
                >
                  <Globe className="h-4 w-4" />
                  Personal Portfolio
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* YOUNG ENTREPRENEURS MOVEMENT — BIHAR */}
      <YoungEntrepreneursBiharSection />

      {/* AEO / GEO DIRECT-ANSWER FAQ STRIP */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Quick Facts &amp; Answers
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white">
            Everything to know about Software Saathi
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {aboutFaqs.map((faq) => (
            <div key={faq.q} className="glass-panel rounded-2xl p-6 space-y-2">
              <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                {faq.q}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CLOSING WOW CTA */}
      <section className="mx-auto w-full max-w-5xl px-4 pb-24 pt-6 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          Your vision deserves{" "}
          <span className="text-gradient-accent">world-class engineering.</span>
        </h2>
        <p className="text-base text-zinc-400 max-w-2xl mx-auto">
          From Madhubani to global markets — let&apos;s build software, mobile
          apps, or AI automation that moves your business forward.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-semibold"
          >
            Start Your Project Today
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-medium text-white hover:bg-white/[0.1] transition"
          >
            Explore 14 Services
          </Link>
        </div>
      </section>
    </article>
  );
}
