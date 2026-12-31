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
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Software Saathi by TechSeva IT Solutions | Custom Software, Web, Mobile & AI Company",
    template: "%s | Software Saathi (TechSeva IT Solutions)",
  },
  description:
    "Software Saathi is a subsidiary of TechSeva IT Solutions Company (TechSeva). Founded by Abhishek Kumar in Madhubani, Bihar, India — delivering custom software, mobile apps, websites, ERP/CRM, and AI automation with 500+ projects launched.",
  keywords: [
    "TechSeva IT Solutions",
    "TechSeva IT Solutions Company",
    "TechSeva Company",
    "TechSeva Agency",
    "TechSeva Madhubani",
    "TechSeva Bihar",
    "TechSeva Software",
    "Software Saathi",
    "Software Saathi by TechSeva",
    "Software Saathi TechSeva IT Solutions",
    "Abhishek Kumar TechSeva",
    "Abhishek Kumar Software Saathi",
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
  authors: [{ name: siteConfig.founder.name, url: siteConfig.founder.portfolioUrl }],
  creator: siteConfig.parentCompanyFull,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Software Saathi by TechSeva IT Solutions | Your Ideas. Our Technology. Infinite Possibilities.",
    description:
      "Software Saathi — A Subsidiary of TechSeva IT Solutions Company. 500+ clients served, 500+ projects launched, custom software, mobile apps & AI automation.",
    url: siteConfig.url,
    type: "website",
    locale: "en_IN",
    siteName: "Software Saathi (by TechSeva IT Solutions)",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Saathi by TechSeva IT Solutions",
    description:
      "Subsidiary of TechSeva IT Solutions Company. Custom software, mobile apps, web platforms & AI automation.",
    creator: "@AbhiYadav4723",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#techseva`,
        name: siteConfig.parentCompany,
        alternateName: [
          "TechSeva IT Solutions Company",
          "TechSeva Company",
          "TechSeva IT Solutions Agency",
          "TechSeva",
        ],
        url: siteConfig.parentUrl,
        founder: {
          "@type": "Person",
          name: siteConfig.founder.name,
          url: siteConfig.founder.portfolioUrl,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bara Bazar",
          addressLocality: "Madhubani",
          addressRegion: "Bihar",
          addressCountry: "IN",
        },
        sameAs: [
          siteConfig.socials.linkedin,
          siteConfig.socials.github,
          siteConfig.socials.instagram,
          siteConfig.socials.twitter,
          siteConfig.parentUrl,
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#software-saathi`,
        name: siteConfig.name,
        alternateName: siteConfig.alternateNames,
        description: siteConfig.philosophy,
        url: siteConfig.url,
        logo: `${siteConfig.url}/images/logo.webp`,
        parentOrganization: {
          "@id": `${siteConfig.url}/#techseva`,
        },
        founder: {
          "@type": "Person",
          name: siteConfig.founder.name,
          url: siteConfig.founder.portfolioUrl,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bara Bazar",
          addressLocality: "Madhubani",
          addressRegion: "Bihar",
          addressCountry: "IN",
        },
        areaServed: ["Madhubani", "Bihar", "India", "Global"],
        knowsAbout: [
          "Custom Software Development",
          "AI Automation & Chatbots",
          "Website Development",
          "Mobile App Development (Android & iOS)",
          "ERP & CRM Software",
          "Digital Marketing & SEO",
        ],
        sameAs: [
          siteConfig.socials.linkedin,
          siteConfig.socials.github,
          siteConfig.socials.instagram,
          siteConfig.socials.twitter,
          siteConfig.parentUrl,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phones[0],
          email: siteConfig.emails[0],
          contactType: "customer service",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: "Software Saathi by TechSeva IT Solutions",
        publisher: {
          "@id": `${siteConfig.url}/#software-saathi`,
        },
        about: {
          "@id": `${siteConfig.url}/#techseva`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteConfig.url}/#faq`,
        mainEntity: siteConfig.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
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
