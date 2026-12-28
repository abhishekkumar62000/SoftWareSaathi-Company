"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight, Sparkles } from "lucide-react";
import { Logo } from "./Logo";
import { ServiceIcon } from "./ServiceIcon";
import { IndustryIcon } from "./IndustriesShowcase";
import { servicesData } from "@/data/services";
import { industriesData } from "@/data/industries";
import { siteConfig } from "@/data/site";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", dropdown: "services" as const },
  { label: "Industries", href: "/industries", dropdown: "industries" as const },
  { label: "Clients", href: "/clients" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "industries" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-[#040712]/90 backdrop-blur-xl shadow-lg shadow-black/30"
          : "bg-[#040712]/55 backdrop-blur-md"
      }`}
    >
      <div className="tricolor-bar-soft" aria-hidden="true" />
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Software Saathi Home" className="shrink-0">
          <Logo variant="full" theme="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            if (item.dropdown === "services") {
              return (
                <div
                  key={item.href}
                  className="relative group"
                  onMouseEnter={() => setOpenMenu("services")}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-white bg-white/10"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>

                  {openMenu === "services" && (
                    <div className="absolute -left-24 top-full pt-3 w-[780px] z-50">
                      <div className="rounded-3xl border border-white/15 bg-[#090b14]/98 backdrop-blur-2xl p-5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4 px-2">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-indigo-300">
                            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                            <span>14 Services · One Technology Partner</span>
                          </div>
                          <Link
                            href="/services"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-cyan-300 transition"
                          >
                            View All Services
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {servicesData.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="group/item flex items-start gap-3 rounded-2xl p-2.5 transition-all hover:bg-white/[0.06] border border-transparent hover:border-white/10"
                            >
                              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/12 border border-indigo-400/25 text-indigo-300 transition group-hover/item:bg-indigo-500/25 group-hover/item:text-cyan-300">
                                <ServiceIcon name={service.iconName} className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-white truncate flex items-center gap-1.5">
                                  {service.shortTitle}
                                  {service.featured && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                                  )}
                                </div>
                                <div className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                                  {service.category}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.dropdown === "industries") {
              return (
                <div
                  key={item.href}
                  className="relative group"
                  onMouseEnter={() => setOpenMenu("industries")}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-white bg-white/10"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>

                  {openMenu === "industries" && (
                    <div className="absolute -left-48 top-full pt-3 w-[760px] z-50">
                      <div className="rounded-3xl border border-white/15 bg-[#090b14]/98 backdrop-blur-2xl p-5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.9)]">
                        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4 px-2">
                          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
                            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                            <span>12 Industries · Custom Software Solutions</span>
                          </div>
                          <Link
                            href="/industries"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-cyan-300 transition"
                          >
                            Explore All Industries
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          {industriesData.map((ind) => (
                            <Link
                              key={ind.id}
                              href={`/industries#${ind.id}`}
                              className="group/item flex items-start gap-3 rounded-2xl p-2.5 transition-all hover:bg-white/[0.06] border border-transparent hover:border-white/10"
                            >
                              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 transition group-hover/item:bg-cyan-500/25 group-hover/item:text-white">
                                <IndustryIcon id={ind.id} className="h-4 w-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-white truncate">
                                  {ind.shortName}
                                </div>
                                <div className="text-[11px] text-zinc-400 line-clamp-1 mt-0.5">
                                  {ind.headline}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white bg-white/10"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-500/60 hover:text-white"
          >
            Let&apos;s Talk
          </a>
          <Link
            href="/contact"
            className="btn-shimmer inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-sm font-semibold"
          >
            Get a Free Quote
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 p-2 text-slate-200 hover:text-white"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-h-[calc(100vh-76px)] overflow-y-auto border-t border-white/10 bg-[#040712]/98 backdrop-blur-xl px-4 py-5 space-y-2">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600/20 text-white border border-blue-500/30"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 flex flex-col gap-2.5 border-t border-slate-800/80">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200"
            >
              Let&apos;s Talk on WhatsApp
            </a>
            <Link
              href="/contact"
              className="w-full text-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
