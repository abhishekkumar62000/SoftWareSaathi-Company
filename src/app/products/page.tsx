import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  GraduationCap,
  HeartPulse,
  PlaySquare,
  Radio,
  Rocket,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Products, Companies & Ventures Ecosystem",
  description:
    "Explore all running ventures and platforms by Abhishek Kumar: Software Saathi, TechSeva IT Solutions, EduSchool Saathi, Sehaat Saathi, Building Bihar News, and Young Entrepreneurs Movement Bihar.",
};

const ventures = [
  {
    name: "EduSchool Saathi",
    category: "EdTech Software Company",
    url: "https://eduschool-saathi.vercel.app/",
    displayUrl: "eduschool-saathi.vercel.app",
    description:
      "A school management and education technology platform designed to simplify school operations, administration, communication, and academic management.",
    points: [
      "Student & academic record management",
      "Attendance, fee & administration workflows",
      "Parent-teacher communication tools",
    ],
    icon: GraduationCap,
    border: "border-indigo-500/35",
    iconStyle: "bg-indigo-500/15 border-indigo-400/30 text-indigo-300",
    checkColor: "text-indigo-400",
    ctaStyle: "text-indigo-300 hover:text-white",
  },
  {
    name: "Sehaat Saathi",
    category: "HealthTech & AI Company",
    url: "https://sehaatsaathi.com",
    displayUrl: "sehaatsaathi.com",
    description:
      "An AI-powered healthcare platform connecting patients, doctors, and healthcare services through accessible digital technology.",
    points: [
      "Patient-doctor digital connectivity",
      "AI-assisted healthcare guidance",
      "Streamlined appointment & service access",
    ],
    icon: HeartPulse,
    border: "border-cyan-500/35",
    iconStyle: "bg-cyan-500/15 border-cyan-400/30 text-cyan-300",
    checkColor: "text-cyan-400",
    ctaStyle: "text-cyan-300 hover:text-white",
  },
  {
    name: "TechSeva IT Solutions",
    category: "Parent IT Solutions Company",
    url: "https://techseva-it-solutions.vercel.app/",
    displayUrl: "techseva-it-solutions.vercel.app",
    description:
      "The parent IT solutions agency powering web development, app development, SEO, digital marketing, internships, and business automation.",
    points: [
      "Full-spectrum agency services",
      "Active internship & mentorship portal",
      "500+ digital launches foundation",
    ],
    icon: Building2,
    border: "border-violet-500/35",
    iconStyle: "bg-violet-500/15 border-violet-400/30 text-violet-300",
    checkColor: "text-violet-400",
    ctaStyle: "text-violet-300 hover:text-white",
  },
  {
    name: "Software Saathi",
    category: "Custom Software & AI Brand",
    url: "/services",
    displayUrl: "softwaresaathi.com",
    description:
      "Dedicated custom software, ERP/CRM, SaaS MVP, mobile application, and AI automation brand partnering with businesses across India and globally.",
    points: [
      "14 specialized engineering & AI services",
      "Industry-specific custom software",
      "Long-term technical partnership",
    ],
    icon: Code2,
    border: "border-blue-500/35",
    iconStyle: "bg-blue-500/15 border-blue-400/30 text-blue-300",
    checkColor: "text-blue-400",
    ctaStyle: "text-blue-300 hover:text-white",
    internal: true,
  },
];

export default function ProductsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">
          Product Ecosystem
        </span>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
          Our Own Digital Products &amp; Ventures
        </h1>
        <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
          Alongside client engineering, we build and operate multiple live
          software companies, digital platforms, a regional media house, and a
          youth startup movement.
        </p>
      </div>

      {/* 4 Software Companies */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {ventures.map((v) => {
          const Icon = v.icon;
          return (
            <div
              key={v.name}
              className={`glass-panel rounded-3xl p-8 flex flex-col justify-between space-y-6 border ${v.border}`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div
                    className={`h-14 w-14 rounded-2xl border flex items-center justify-center ${v.iconStyle}`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="rounded-full bg-white/[0.05] border border-white/10 px-3 py-1 text-xs text-zinc-300">
                    {v.category}
                  </span>
                </div>
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    {v.name}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {v.description}
                  </p>
                </div>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {v.points.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${v.checkColor}`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                {v.internal ? (
                  <Link
                    href={v.url}
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${v.ctaStyle} transition`}
                  >
                    Explore Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm font-semibold ${v.ctaStyle} transition`}
                  >
                    Visit Live Website
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                <span className="text-xs font-mono text-zinc-500">
                  {v.displayUrl}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Building Bihar News Media House */}
      <div className="glass-panel rounded-3xl p-8 border border-amber-400/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4 max-w-2xl">
          <div className="h-14 w-14 shrink-0 rounded-2xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
            <Radio className="h-7 w-7" />
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Media House
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Building Bihar News
            </h2>
            <p className="text-sm text-zinc-300 mt-1">
              Regional journalism, youth voices, entrepreneurship stories, and
              live coverage across Bihar.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={siteConfig.founder.mediaHouse.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-blue-400/40 bg-blue-500/15 px-5 py-2.5 text-sm font-semibold text-blue-200 hover:bg-blue-500/25 transition"
          >
            Facebook <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.founder.mediaHouse.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-5 py-2.5 text-sm font-semibold text-rose-200 hover:bg-rose-500/25 transition"
          >
            <PlaySquare className="h-4 w-4" />
            YouTube Live
          </a>
        </div>
      </div>

      {/* Young Entrepreneurs Movement Bihar Banner */}
      <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/35 bg-gradient-to-r from-indigo-950/70 via-[#0d1430] to-cyan-950/60 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-200">
            <Rocket className="h-3.5 w-3.5" />
            Youth Startup Movement
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            Young Entrepreneurs Movement — Bihar
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Idea hai? Pagalpan hai? Dedication hai? We need young youth
            entrepreneurs! Join our live seminars, mentorship program, and
            startup-building mission.
          </p>
        </div>
        <Link
          href="/young-entrepreneurs-bihar"
          className="btn-shimmer inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold shrink-0"
        >
          Explore Movement
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
