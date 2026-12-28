import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { servicesData, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8 space-y-14">
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Services
      </Link>

      <div className="space-y-5">
        <div className="h-14 w-14 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
          <ServiceIcon name={service.iconName} className="h-7 w-7" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          {service.title}
        </h1>
        <p className="text-lg text-slate-300 leading-relaxed max-w-3xl">
          {service.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-7 space-y-4">
          <h2 className="text-xl font-bold text-white">Key Capabilities</h2>
          <ul className="space-y-2.5">
            {service.capabilities.map((cap) => (
              <li key={cap} className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-2xl p-7 space-y-4">
          <h2 className="text-xl font-bold text-white">What You Receive</h2>
          <ul className="space-y-2.5">
            {service.deliverables.map((del) => (
              <li key={del} className="flex items-center gap-2.5 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{del}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-blue-500/30">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white">
            Ready to build with {service.shortTitle}?
          </h3>
          <p className="text-sm text-slate-300">
            Get a custom architecture plan and project quotation from our team.
          </p>
        </div>
        <Link
          href={`/contact?service=${encodeURIComponent(service.title)}`}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shrink-0"
        >
          Get a Free Quote
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
