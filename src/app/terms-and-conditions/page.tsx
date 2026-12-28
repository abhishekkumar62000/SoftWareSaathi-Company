import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Software Saathi.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">
        Terms &amp; Conditions
      </h1>
      <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          By accessing and using the {siteConfig.name} website, you agree to
          comply with these terms and conditions.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">
          Services &amp; Project Agreements
        </h2>
        <p>
          All custom software development, web, mobile, AI, and consulting
          engagements are governed by a separate written project proposal,
          scope of work, and milestone agreement.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">
          Intellectual Property
        </h2>
        <p>
          All brand assets, original content, and designs on this website belong
          to {siteConfig.name}. Client project IP ownership is defined in each
          respective service agreement.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">Contact</h2>
        <p>
          Questions regarding these terms may be directed to{" "}
          <a
            href={`mailto:${siteConfig.emails[0]}`}
            className="text-blue-400 hover:underline"
          >
            {siteConfig.emails[0]}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
