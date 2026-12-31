"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { AshokaChakra } from "./AshokaChakra";
import { siteConfig } from "@/data/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2026);
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#03050d] text-slate-300 relative">
      <div className="tricolor-bar-soft" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-28 sm:pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="Software Saathi">
              <Logo variant="full" theme="dark" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {siteConfig.philosophy}
            </p>
            <p className="text-xs font-medium text-blue-400">
              {siteConfig.footerTagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-indigo-400/50 hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-indigo-400/50 hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-indigo-400/50 hover:text-white"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-slate-400 hover:text-white transition">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/clients" className="text-slate-400 hover:text-white transition">
                  Clients
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-slate-400 hover:text-white transition">
                  Projects (500+ Builds)
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-400 hover:text-white transition">
                  Our Ventures
                </Link>
              </li>
              <li>
                <Link href="/young-entrepreneurs-bihar" className="text-amber-300 hover:text-white transition">
                  Young Entrepreneurs Bihar
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-slate-400 hover:text-white transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/internships" className="text-slate-400 hover:text-white transition">
                  Internships
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-400 hover:text-white transition">
                  Blog &amp; Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              Services
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 hover:text-white transition"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide uppercase">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{siteConfig.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="hover:text-white transition"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="hover:text-white transition"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {currentYear} {siteConfig.name} — A Subsidiary of{" "}
            <a
              href={siteConfig.parentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white underline underline-offset-2"
            >
              {siteConfig.parentCompanyFull}
            </a>
            . All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-zinc-300 transition">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-zinc-300 transition">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        {/* Signature Glowing Tricolor Finale Wordmark */}
        <div className="relative mt-12 pt-10 overflow-hidden text-center select-none">
          {/* Ambient Tricolor Glow Halos Behind Wordmark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-[8%] h-40 w-80 rounded-full bg-[#FF9933]/22 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 h-36 w-80 rounded-full bg-blue-500/18 blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-[8%] h-40 w-80 rounded-full bg-[#22c55e]/22 blur-[90px]"
          />

          {/* Subtle Top Emblem Line */}
          <div className="relative z-10 inline-flex items-center gap-3 text-[10px] sm:text-xs font-mono uppercase tracking-[0.26em] text-zinc-400 mb-3">
            <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#FF9933]" />
            <AshokaChakra className="h-4 w-4 text-blue-400" />
            <span>TechSeva IT Solutions · Software Saathi · Made in India</span>
            <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#22c55e]" />
          </div>

          {/* Giant Shimmering Tricolor Display Wordmark */}
          <div className="group relative z-10 cursor-default">
            <div className="font-display font-bold uppercase tracking-[-0.03em] text-[clamp(2rem,8.5vw,7.6rem)] leading-[0.95] text-gradient-accent opacity-80 group-hover:opacity-100 transition-opacity duration-500 whitespace-nowrap drop-shadow-[0_0_32px_rgba(255,153,51,0.18)]">
              Software Saathi
            </div>
            {/* Soft horizon fade on bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#03050d] via-[#03050d]/55 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Crisp Razor-Thin Tricolor Bottom Anchor */}
      <div className="tricolor-bar" aria-hidden="true" />
    </footer>
  );
}
