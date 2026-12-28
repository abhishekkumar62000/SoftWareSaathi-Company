"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search } from "lucide-react";
import {
  portfolioCategories,
  portfolioProjects,
  type PortfolioCategory,
} from "@/data/portfolio";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All Projects");
  const [query, setQuery] = useState("");

  const filtered = portfolioProjects.filter((project) => {
    const matchesCategory =
      activeCategory === "All Projects" || project.category === activeCategory;
    const matchesQuery =
      project.title.toLowerCase().includes(query.toLowerCase()) ||
      project.industry.toLowerCase().includes(query.toLowerCase()) ||
      project.shortDescription.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
          Our Portfolio
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          Digital Products &amp; AI Solutions
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Explore live applications, AI-powered tools, and custom software built
          by our team.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition border ${
                activeCategory === cat
                  ? "bg-blue-600 border-blue-500 text-white"
                  : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="h-4 w-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-xl border border-slate-800 bg-slate-950/70 pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-slate-400">
          No projects match your current filter. Try selecting &ldquo;All
          Projects&rdquo; or clearing the search.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div
              key={project.slug}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="aspect-video w-full overflow-hidden bg-slate-900 border-b border-slate-800/80">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-blue-400 font-medium">
                      {project.category}
                    </span>
                    <span className="text-slate-500">{project.industry}</span>
                  </div>
                  <h2 className="text-lg font-bold text-white">
                    {project.title}
                  </h2>
                  <p className="text-sm text-slate-400 line-clamp-2">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300"
                  >
                    View Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                    >
                      Live App
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
