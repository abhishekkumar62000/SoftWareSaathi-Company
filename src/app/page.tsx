import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Code2,
  Globe,
  Quote,
  Phone,
  Mail,
  MapPin,
  Rocket,
} from "lucide-react";
import { VideoHeroBanner } from "@/components/VideoHeroBanner";
import { HeroSection } from "@/components/HeroSection";
import { ServicesIndex } from "@/components/ServicesIndex";
import { IndustrySelector } from "@/components/IndustrySelector";
import { ContactForm } from "@/components/ContactForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TechMarquee } from "@/components/TechMarquee";
import { ProjectEstimator } from "@/components/ProjectEstimator";
import { ProjectVisualCard } from "@/components/ProjectVisualCard";
import { PhilosophyAndProducts } from "@/components/PhilosophyAndProducts";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";
import { portfolioProjects } from "@/data/portfolio";
import { blogPosts } from "@/data/blog";

const processSteps = [
  { num: "01", title: "Discovery", desc: "Understand business goals, users, and workflows." },
  { num: "02", title: "Strategy", desc: "Define architecture, scope, and technology stack." },
  { num: "03", title: "UI/UX Design", desc: "Wireframes, prototypes, and visual systems." },
  { num: "04", title: "Development", desc: "Clean, scalable engineering with modern APIs." },
  { num: "05", title: "Testing & QA", desc: "Performance, responsiveness, and security audits." },
  { num: "06", title: "Launch", desc: "Cloud deployment and app store publishing." },
  { num: "07", title: "Support", desc: "Ongoing improvements and long-term maintenance." },
];

export default function HomePage() {
  const featuredProjects = portfolioProjects.slice(0, 4);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* 1ST SCREEN — CINEMATIC VIDEO HERO (video02 + toggle to video01) */}
      <VideoHeroBanner />

      {/* 2ND SECTION — KINETIC EDITORIAL HERO & 3D ECOSYSTEM */}
      <HeroSection />

      {/* ARCHITECTURAL HAIRLINE STATS STRIP */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-16 pt-2">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-white/10 border-y border-white/10">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="py-10 px-6 text-center">
              <div className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-white tabular-nums">
                {stat.value}
                <span className="text-indigo-400">{stat.suffix}</span>
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.2em] text-zinc-500 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SEAMLESS TECHNOLOGY MARQUEE */}
      <TechMarquee />

      {/* INTERACTIVE SERVICES INDEX — Signature Agency Layout */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]">
              Everything you need to design, build &amp; scale.
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition shrink-0"
          >
            View all 10 services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <ServicesIndex />
      </section>

      {/* HIGH-CONTRAST LIGHT EDITORIAL BAND — Innovative Aurora Background */}
      <PhilosophyAndProducts />

      {/* EDITORIAL 2-COLUMN PORTFOLIO SHOWCASE */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Live products &amp; AI builds.
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/[0.06] transition shrink-0"
          >
            View Full Portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <Link href={`/portfolio/${project.slug}`} className="group block space-y-4">
                <div className="relative">
                  <ProjectVisualCard
                    slug={project.slug}
                    title={project.title}
                    category={project.category}
                  />
                  <span className="absolute bottom-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-950 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition shadow-lg">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 px-1">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-indigo-300 transition">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400 line-clamp-1">
                      {project.shortDescription}
                    </p>
                  </div>
                  <span className="text-xs text-zinc-500 shrink-0 pt-1">
                    {project.industry}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* INTERACTIVE SCOPE EXPLORER */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal>
          <ProjectEstimator />
        </Reveal>
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* INDUSTRIES */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Industries
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            One Technology Partner. Unlimited Industry Possibilities.
          </h2>
        </Reveal>
        <IndustrySelector />
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* PROCESS — CLEAN HORIZONTAL NUMBERED STRIP */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Process
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            From concept to launch, engineered with precision.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {processSteps.map((step) => (
            <div
              key={step.num}
              className="border-r border-b border-white/10 p-6 space-y-3 hover:bg-white/[0.03] transition"
            >
              <span className="font-mono text-xs text-indigo-400">
                {step.num}
              </span>
              <h3 className="font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
          <Link
            href="/contact"
            className="border-r border-b border-white/10 p-6 flex flex-col justify-between bg-gradient-to-br from-indigo-600/20 via-violet-600/15 to-transparent hover:from-indigo-600/30 hover:via-violet-600/25 transition group"
          >
            <span className="font-mono text-xs text-cyan-300">08 · START</span>
            <div className="space-y-2 mt-4">
              <h3 className="font-display text-lg font-semibold text-white flex items-center justify-between">
                Build Your Product
                <ArrowUpRight className="h-5 w-5 text-cyan-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Book a free consultation &amp; project roadmap.
              </p>
            </div>
          </Link>
        </div>
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* TESTIMONIALS */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            Client Stories
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white">
            Trusted by businesses &amp; founders.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((t, idx) => (
            <Reveal key={t.author} delay={idx * 0.06}>
              <SpotlightCard className="rounded-3xl p-8 h-full flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <Quote className="h-6 w-6 text-indigo-400/70" />
                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="text-sm font-semibold text-white">
                    {t.author}
                  </div>
                  <div className="text-xs text-zinc-400">{t.role}</div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FOUNDER */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-panel rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src={siteConfig.founder.photo}
                  alt={siteConfig.founder.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                Founder
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight">
                Building Technology. Empowering Businesses. Creating Impact.
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {siteConfig.founder.bio}
              </p>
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
                  GitHub
                </a>
                <a
                  href={siteConfig.founder.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300 hover:text-white transition"
                >
                  <Globe className="h-4 w-4" />
                  Personal Portfolio
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CAREERS & BLOG */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8 space-y-20">
        <div className="glass-panel rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              <Rocket className="h-3.5 w-3.5" />
              Careers &amp; Internships
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Grow With Software Saathi
            </h2>
            <p className="text-sm text-zinc-400">
              Hands-on internships in Web, App, UI/UX, AI/ML, Data Science, and
              Digital Marketing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/internships"
              className="btn-shimmer rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              View Internships
            </Link>
            <Link
              href="/careers"
              className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-zinc-200 hover:bg-white/[0.06] transition"
            >
              Careers Portal
            </Link>
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
                Insights
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white mt-1">
                From our journal.
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1"
            >
              All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block h-full">
                <SpotlightCard className="rounded-2xl p-6 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="text-xs font-medium text-indigo-400">
                      {post.category}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="text-xs text-zinc-500 pt-2 border-t border-white/10">
                    {post.date} · {post.readTime}
                  </div>
                </SpotlightCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* FAQ */}
      <section className="mx-auto w-full max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="text-center space-y-3 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
            FAQ
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Frequently Asked Questions
          </h2>
        </Reveal>
        <FaqAccordion items={siteConfig.faqs} />
      </section>

      <div className="divider-glow mx-auto w-full max-w-6xl" />

      {/* CONTACT */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-tight">
              Have an idea? Let&apos;s build it.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Share your requirements and our team will respond with a tailored
              architecture plan and quotation.
            </p>
            <div className="space-y-4 pt-2 text-sm text-zinc-300">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <span>{siteConfig.location}</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  {siteConfig.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/[^+\d]/g, "")}`}
                      className="hover:text-white transition"
                    >
                      {p}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  {siteConfig.emails.map((e) => (
                    <a
                      key={e}
                      href={`mailto:${e}`}
                      className="hover:text-white transition"
                    >
                      {e}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
