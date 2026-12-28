import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Code2, Palette, TrendingUp, Users } from "lucide-react";
import { internshipGoogleFormUrl } from "@/data/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore internship, developer, UI/UX design, digital marketing, and collaboration opportunities at Software Saathi.",
};

export default function CareersPage() {
  const tracks = [
    {
      icon: Users,
      title: "Internship Opportunities",
      desc: "Hands-on mentorship across Web, App, UI/UX, AI/ML, Data Science, Power BI, and Digital Marketing.",
      href: "/internships",
      cta: "Explore Internships",
    },
    {
      icon: Code2,
      title: "Developer Opportunities",
      desc: "Collaborate with us on Next.js, React, Python, AI, and mobile application projects.",
      href: internshipGoogleFormUrl,
      external: true,
      cta: "Apply Now",
    },
    {
      icon: Palette,
      title: "UI/UX Design Opportunities",
      desc: "Craft clean, high-trust interfaces, design systems, and interactive prototypes.",
      href: internshipGoogleFormUrl,
      external: true,
      cta: "Apply Now",
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing & Content",
      desc: "Drive SEO, social media growth, and video content creation for our clients.",
      href: internshipGoogleFormUrl,
      external: true,
      cta: "Apply Now",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-14">
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          Careers &amp; Collaboration
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Build Your Career With Software Saathi
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          We welcome passionate builders, designers, AI enthusiasts, and
          marketers who want to work on real-world digital products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tracks.map((track) => (
          <div
            key={track.title}
            className="glass-panel rounded-2xl p-7 flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="h-11 w-11 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <track.icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-white">{track.title}</h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                {track.desc}
              </p>
            </div>
            <div>
              {track.external ? (
                <a
                  href={track.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  {track.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              ) : (
                <Link
                  href={track.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
                >
                  {track.cta}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
