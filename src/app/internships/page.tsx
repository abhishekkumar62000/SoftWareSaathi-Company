import type { Metadata } from "next";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  internshipRoles,
  internshipSelectionSteps,
  internshipGoogleFormUrl,
} from "@/data/careers";

export const metadata: Metadata = {
  title: "Internships",
  description:
    "Apply for hands-on internships at Software Saathi in Web Development, App Development, UI/UX Design, AI/ML, Data Science, Power BI, and Digital Marketing.",
};

export default function InternshipsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          Internship Program
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Learn by Shipping Real Projects
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Our internship program bridges classroom theory and real-world
          software delivery with mentor feedback, flexible hours (~1–2 hrs/day),
          and verified completion certificates.
        </p>
        <div className="pt-2">
          <a
            href={internshipGoogleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
          >
            Apply Now
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Selection Process */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {internshipSelectionSteps.map((s) => (
          <div key={s.step} className="glass-panel rounded-2xl p-6 space-y-2">
            <span className="text-xs font-mono font-bold text-blue-400">
              STEP {s.step}
            </span>
            <h2 className="text-lg font-bold text-white">{s.title}</h2>
            <p className="text-sm text-slate-400">{s.detail}</p>
          </div>
        ))}
      </div>

      {/* Active Roles */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          Active Internship Tracks
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internshipRoles.map((role) => (
            <div
              key={role.title}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-blue-400 font-medium">
                    {role.department}
                  </span>
                  <span className="text-slate-500">
                    {role.mode} · {role.commitment}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{role.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {role.description}
                </p>
              </div>
              <a
                href={internshipGoogleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 pt-2"
              >
                Apply for this track
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
