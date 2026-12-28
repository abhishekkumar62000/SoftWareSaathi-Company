"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, ArrowUpRight, Sparkles, BookOpen } from "lucide-react";
import { blogCategories, blogPosts, type BlogCategory } from "@/data/blog";
import { SpotlightCard } from "@/components/MotionPrimitives";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = blogPosts.filter((post) => {
    const matchesCat =
      selectedCategory === "All" || post.category === selectedCategory;
    const matchesQuery =
      post.title.toLowerCase().includes(query.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  const featured = blogPosts.find((p) => p.featured);

  return (
    <div className="flex flex-col">
      {/* Bold Editorial Hero */}
      <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 h-[480px] w-[1000px] rounded-full bg-gradient-to-b from-violet-500/20 via-indigo-500/12 to-transparent blur-[120px]"
        />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
            <BookOpen className="h-3.5 w-3.5 text-violet-400" />
            Software Saathi Journal
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em] leading-[1.04] text-white">
            Ideas, engineering &amp;{" "}
            <span className="text-gradient-accent">AI insights that ship.</span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Practical guides on custom software, workflow automation, UI/UX
            design, and building digital products that grow real businesses.
          </p>

          {/* Search */}
          <div className="max-w-lg mx-auto relative pt-2">
            <Search className="h-4 w-4 text-zinc-400 absolute left-4 top-[calc(50%+4px)] -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, AI, SaaS, UX..."
              className="w-full rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-xl pl-11 pr-5 py-3.5 text-sm text-white placeholder-zinc-400 focus:border-indigo-400/70 focus:outline-none shadow-lg"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8 space-y-12">
        {/* Featured Spotlight Article */}
        {featured && selectedCategory === "All" && !query && (
          <Link
            href={`/blog/${featured.slug}`}
            className="group block relative overflow-hidden rounded-[2rem] border border-indigo-400/35 bg-gradient-to-br from-indigo-950/60 via-[#0b0e1b] to-violet-950/40 p-8 sm:p-12 shadow-[0_32px_90px_-24px_rgba(99,102,241,0.35)] transition hover:-translate-y-1"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/25 blur-[100px]"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 px-3 py-1 font-semibold text-cyan-200">
                    <Sparkles className="h-3 w-3" />
                    Featured Read
                  </span>
                  <span className="text-indigo-300 font-medium">
                    {featured.category}
                  </span>
                  <span className="text-zinc-500">
                    {featured.date} · {featured.readTime}
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white leading-tight group-hover:text-indigo-200 transition">
                  {featured.title}
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                  {featured.excerpt}
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <span className="btn-shimmer inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
                  Read Article
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {blogCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition border ${
                  active
                    ? "bg-white text-zinc-950 border-white shadow-md"
                    : "bg-white/[0.04] border-white/12 text-zinc-300 hover:bg-white/[0.09] hover:text-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block h-full"
            >
              <SpotlightCard className="rounded-3xl p-7 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-indigo-500/12 border border-indigo-400/25 px-3 py-1 font-medium text-indigo-300">
                      {post.category}
                    </span>
                    <span className="text-zinc-500">{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white group-hover:text-cyan-200 transition leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-zinc-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-zinc-500">{post.date}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-indigo-300 group-hover:text-white transition">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
