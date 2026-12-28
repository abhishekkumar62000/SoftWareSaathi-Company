import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, CheckCircle2 } from "lucide-react";
import { portfolioProjects, getProjectBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio
      </Link>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-blue-500/15 border border-blue-500/30 px-3 py-1 font-medium text-blue-300">
            {project.category}
          </span>
          <span className="text-slate-400">{project.industry}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          {project.title}
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          {project.overview}
        </p>
        {project.liveUrl && (
          <div className="pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition"
            >
              Launch Live Application
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <img
          src={project.image}
          alt={project.title}
          className="w-full max-h-[480px] object-cover"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">The Challenge</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.problem}
          </p>
        </div>
        <div className="glass-panel rounded-2xl p-6 space-y-3">
          <h2 className="text-lg font-bold text-white">Our Solution</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            {project.solution}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">Key Features</h2>
          <ul className="space-y-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="flex items-center gap-2.5 text-sm text-slate-300"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-white">Technology Used</h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
