import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Software Saathi.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">
        Privacy Policy
      </h1>
      <div className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4 text-sm text-slate-300 leading-relaxed">
        <p>
          {siteConfig.name} respects your privacy and is committed to protecting
          the personal information you share with us through our website and
          project enquiry forms.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">
          Information We Collect
        </h2>
        <p>
          When you submit a project enquiry or contact us, we collect your name,
          email address, phone/WhatsApp number, organization name, and project
          details solely to respond to your request and provide software
          consulting services.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">
          How We Use Information
        </h2>
        <p>
          We do not sell or rent your personal information to third parties.
          Your data is used strictly for project communication, proposals, and
          technical support.
        </p>
        <h2 className="text-lg font-semibold text-white pt-2">Contact</h2>
        <p>
          For any privacy-related questions, contact us at{" "}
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
