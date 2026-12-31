"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cpu,
  ExternalLink,
  Search,
  Sparkles,
} from "lucide-react";
import {
  developerProjects,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";
import { SpotlightCard } from "./MotionPrimitives";

export function ProjectsDirectory() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = developerProjects.filter((p) => {
    const matchesCat =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesQuery =
      p.name.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-10">
      {/* Search Bar */}
      <div className="max-w-xl mx-auto relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 500+ projects catalog (e.g., Fraud, Heart, IPL, RAG, School, Zomato, Power BI)..."
          className="w-full rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl pl-11 pr-5 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-[#FF9933] focus:outline-none shadow-lg"
        />
      </div>

      {/* Tricolor Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {projectCategories.map((cat) => {
          const isActive = selectedCategory === cat;
          const count =
            cat === "All"
              ? developerProjects.length
              : developerProjects.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition border ${
                isActive
                  ? "bg-white text-zinc-950 border-white shadow-[0_8px_24px_-8px_rgba(255,255,255,0.45)]"
                  : "bg-white/[0.04] border-white/12 text-zinc-300 hover:bg-white/[0.09] hover:text-white"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${
                  isActive
                    ? "bg-zinc-950/10 text-zinc-800"
                    : "bg-white/10 text-zinc-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center text-zinc-400">
          No matching projects found. Try clearing your search or selecting
          &ldquo;All&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((proj, idx) => (
            <SpotlightCard
              key={proj.id}
              className="rounded-3xl p-6 flex flex-col justify-between h-full border border-white/10 relative overflow-hidden"
            >
              <div
                className="tricolor-bar-soft absolute top-0 inset-x-0"
                aria-hidden="true"
              />
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold text-[#FF9933]">
                    <Cpu className="h-3.5 w-3.5 text-[#22c55e]" />
                    PRJ #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-0.5 text-[10px] text-zinc-300 truncate max-w-[170px]">
                    {proj.category}
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-lg font-semibold text-white leading-snug">
                    {proj.name}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(proj.name)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFB35C] hover:text-white transition"
                >
                  Request Similar Build
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {proj.liveUrl ? (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#138808]/20 border border-[#22c55e]/35 px-3 py-1 text-[11px] font-semibold text-[#86efac] hover:bg-[#138808]/35 transition"
                  >
                    Live
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-500">
                    <Code2 className="h-3 w-3" />
                    In-House Build
                  </span>
                )}
              </div>
            </SpotlightCard>
          ))}
        </div>
      )}

      {/* GitHub Archive Note */}
      <div className="glass-panel rounded-3xl p-7 border border-[#FF9933]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF9933]">
            <Sparkles className="h-3.5 w-3.5" />
            316+ Repositories · 500+ Total Projects
          </div>
          <p className="text-sm text-zinc-300">
            Showing {developerProjects.length} featured &amp; Top-100 builds
            from our 500+ projects shipped at TechSeva &amp; Software Saathi.
          </p>
        </div>
        <a
          href="https://github.com/abhishekkumar62000"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-shimmer inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold shrink-0"
        >
          Explore GitHub
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
