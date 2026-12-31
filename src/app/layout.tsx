import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { QuickCommandDock } from "@/components/QuickCommandDock";
import { TricolorFireworks } from "@/components/TricolorFireworks";
import { AmbientBackground } from "@/components/AmbientBackground";
import { ScrollProgress } from "@/components/MotionPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "Software Saathi | Custom Software, Web, Mobile & AI Solutions",
    template: "%s | Software Saathi",
  },
  description:
    "Software Saathi is a premier software development company in India building custom software, web applications, mobile apps, AI automation, and digital growth solutions.",
  keywords: [
    "Software Development Company in India",
    "Custom Software Development Company",
    "Website Development Company",
    "Mobile App Development Company",
    "IT Solutions Company",
    "AI Automation Services",
    "Custom Business Software",
    "Software Development Company in Bihar",
    "Website Development in Madhubani",
    "App Development in Bihar",
  ],
  openGraph: {
    title: "Software Saathi | Your Ideas. Our Technology. Infinite Possibilities.",
    description:
      "Complete custom software, mobile app, web development, and AI automation solutions for startups and enterprises.",
    type: "website",
    locale: "en_IN",
    siteName: "Software Saathi",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bara Bazar",
      addressLocality: "Madhubani",
      addressRegion: "Bihar",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phones[0],
      contactType: "customer service",
    },
  };

  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#050508] text-zinc-50 selection:bg-indigo-500/35 selection:text-white relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AmbientBackground />
        <TricolorFireworks />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
        <QuickCommandDock />
        <WhatsAppButton />
      </body>
    </html>
  );
}
