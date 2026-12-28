export type ServiceCategory =
  | "Engineering"
  | "AI & Data"
  | "Design & Brand"
  | "Growth & Cloud";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  iconName:
    | "Code2"
    | "Globe"
    | "Smartphone"
    | "Palette"
    | "Bot"
    | "TrendingUp"
    | "Sparkles"
    | "BarChart3"
    | "Video"
    | "CloudCog"
    | "Rocket"
    | "ShoppingCart"
    | "Workflow"
    | "BrainCircuit";
  featured?: boolean;
  capabilities: string[];
  deliverables: string[];
  processHighlights: string[];
}

export const serviceCategories: ("All" | ServiceCategory)[] = [
  "All",
  "Engineering",
  "AI & Data",
  "Design & Brand",
  "Growth & Cloud",
];

export const servicesData: ServiceItem[] = [
  {
    slug: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Engineering",
    tagline:
      "Tailored ERP, CRM, SaaS & enterprise systems engineered for your exact workflow.",
    description:
      "We build custom software from the ground up to match your unique business operations—whether you need an internal ERP, CRM, billing system, or a scalable multi-tenant SaaS platform.",
    iconName: "Code2",
    featured: true,
    capabilities: [
      "Industry-specific software",
      "ERP systems",
      "CRM systems",
      "Management software",
      "Enterprise applications",
      "SaaS platforms",
      "Custom business solutions",
    ],
    deliverables: [
      "System architecture & database schema",
      "Role-based access control & security",
      "REST / GraphQL APIs & third-party integrations",
      "Cloud deployment & documentation",
    ],
    processHighlights: [
      "Deep-dive workflow discovery",
      "Modular, scalable codebase",
      "Automated testing & QA",
    ],
  },
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    category: "Engineering",
    tagline:
      "High-converting, fast, SEO-ready websites and custom web applications.",
    description:
      "From sleek corporate websites and high-converting landing pages to full-featured dynamic web applications, we engineer web experiences that drive measurable growth.",
    iconName: "Globe",
    capabilities: [
      "Business websites",
      "Corporate websites",
      "Custom web applications",
      "Dynamic websites",
      "Landing pages",
      "CMS solutions",
    ],
    deliverables: [
      "Responsive mobile-first UI",
      "Technical SEO & Core Web Vitals optimization",
      "CMS or admin panel integration",
      "SSL, analytics & deployment setup",
    ],
    processHighlights: [
      "Conversion-focused wireframing",
      "Modern Next.js / React stack",
      "Speed & accessibility audits",
    ],
  },
  {
    slug: "app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    category: "Engineering",
    tagline:
      "Native and cross-platform Android & iOS apps built for scale and reliability.",
    description:
      "We design and develop intuitive mobile applications for Android and iOS—covering business apps, on-demand platforms, educational apps, and healthcare solutions from prototype to store launch.",
    iconName: "Smartphone",
    capabilities: [
      "Android applications",
      "iOS applications",
      "Cross-platform apps",
      "Business applications",
      "On-demand applications",
      "Educational applications",
      "Healthcare applications",
    ],
    deliverables: [
      "Android (APK/AAB) & iOS builds",
      "Push notifications & offline sync",
      "Payment gateway & API integration",
      "Play Store & App Store submission support",
    ],
    processHighlights: [
      "Smooth 60fps mobile UX",
      "Secure authentication & data storage",
      "Post-launch store maintenance",
    ],
  },
  {
    slug: "saas-product-development",
    title: "SaaS Product & MVP Development",
    shortTitle: "SaaS & MVPs",
    category: "Engineering",
    tagline:
      "Launch investor-ready MVPs and multi-tenant subscription software fast.",
    description:
      "From idea validation to full subscription SaaS platforms, we help founders design, architect, and launch scalable digital products with billing, auth, and analytics built in.",
    iconName: "Rocket",
    featured: true,
    capabilities: [
      "Rapid MVP development",
      "Multi-tenant SaaS architecture",
      "Subscription & billing integration",
      "User onboarding & dashboards",
      "Product scaling & iteration",
    ],
    deliverables: [
      "Production-ready SaaS web app",
      "Role-based workspace management",
      "Payment & subscription webhooks",
      "Cloud CI/CD deployment pipeline",
    ],
    processHighlights: [
      "Lean founder-focused sprints",
      "Scalable schema from day one",
      "Investor demo readiness",
    ],
  },
  {
    slug: "ecommerce-solutions",
    title: "E-Commerce & Retail Platforms",
    shortTitle: "E-Commerce",
    category: "Engineering",
    tagline:
      "High-converting online stores with inventory, GST billing & payment sync.",
    description:
      "Sell smarter across web and mobile with custom e-commerce storefronts, multi-vendor marketplaces, POS integration, and seamless checkout flows.",
    iconName: "ShoppingCart",
    capabilities: [
      "Custom online storefronts",
      "Multi-vendor marketplaces",
      "Payment gateway integration",
      "Inventory & order tracking",
      "GST billing & POS sync",
    ],
    deliverables: [
      "Fast mobile-first shopping UX",
      "Cart, coupons & order management",
      "Admin dashboard & sales analytics",
      "Shipping & WhatsApp notification hooks",
    ],
    processHighlights: [
      "Checkout friction reduction",
      "Real-time stock management",
      "SEO-friendly product pages",
    ],
  },
  {
    slug: "api-integrations",
    title: "API & System Integration",
    shortTitle: "API Integrations",
    category: "Engineering",
    tagline:
      "Connect CRMs, payment gateways, WhatsApp, ERPs, and legacy tools seamlessly.",
    description:
      "Eliminate manual copy-paste between disconnected apps. We design secure REST APIs, webhooks, and middleware that keep your entire tech stack synchronized in real time.",
    iconName: "Workflow",
    capabilities: [
      "Custom REST & webhook APIs",
      "Payment & SMS/WhatsApp APIs",
      "ERP / CRM synchronization",
      "Third-party SaaS integrations",
      "Legacy system modernization",
    ],
    deliverables: [
      "Documented API endpoints",
      "Secure auth & rate limiting",
      "Error logging & retry queues",
      "Integration test suite",
    ],
    processHighlights: [
      "Clean data mapping",
      "Reliable retry architecture",
      "Zero downtime cutover",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation Solutions",
    shortTitle: "AI & Automation",
    category: "AI & Data",
    tagline:
      "Intelligent chatbots, workflow automation, and custom AI integrations.",
    description:
      "Automate repetitive operations and unlock intelligent decision-making with custom AI chatbots, LLM integrations, document processing, and automated business workflows.",
    iconName: "Bot",
    featured: true,
    capabilities: [
      "AI chatbot development",
      "AI-powered business solutions",
      "Workflow automation",
      "AI integrations",
      "Intelligent business tools",
      "WhatsApp AI assistants",
    ],
    deliverables: [
      "Custom AI agents & RAG assistants",
      "Automated CRM/WhatsApp/Email workflows",
      "API & webhook orchestration",
      "Usage monitoring & guardrails",
    ],
    processHighlights: [
      "ROI-focused automation mapping",
      "Reliable prompt & model pipelines",
      "Human-in-the-loop controls",
    ],
  },
  {
    slug: "data-science-ml",
    title: "Data Science & ML Solutions",
    shortTitle: "Data Science & ML",
    category: "AI & Data",
    tagline:
      "Predictive models, NLP pipelines, and smart analytics built on your data.",
    description:
      "Turn historical data into competitive advantage with machine learning models, demand forecasting, NLP document analysis, and custom Python data pipelines.",
    iconName: "BrainCircuit",
    capabilities: [
      "Predictive analytics & forecasting",
      "NLP & document intelligence",
      "Recommendation engines",
      "Data cleaning & ETL pipelines",
      "Computer vision prototypes",
    ],
    deliverables: [
      "Trained & evaluated ML models",
      "Interactive inference API / web UI",
      "Data pipeline documentation",
      "Model accuracy & monitoring report",
    ],
    processHighlights: [
      "Real-world problem framing",
      "Reproducible Python pipelines",
      "Actionable accuracy metrics",
    ],
  },
  {
    slug: "business-dashboards",
    title: "Business Dashboards & Analytics",
    shortTitle: "Business Dashboards",
    category: "AI & Data",
    tagline:
      "Real-time KPI dashboards, reporting systems, and data visualization.",
    description:
      "Transform raw operational data into actionable clarity with custom admin panels, Power BI / web-based analytics dashboards, and automated executive reporting.",
    iconName: "BarChart3",
    capabilities: [
      "Admin dashboards",
      "Business analytics",
      "Power BI & SQL reporting",
      "Real-time data visualization",
      "Management dashboards",
    ],
    deliverables: [
      "Interactive KPI & chart views",
      "Automated CSV/PDF/Excel exports",
      "Multi-source data pipelines",
      "Role-based executive views",
    ],
    processHighlights: [
      "Clean, scannable data hierarchy",
      "Fast query performance",
      "Actionable metric design",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    category: "Design & Brand",
    tagline:
      "Human-centered product design, interactive prototypes, and design systems.",
    description:
      "Great software starts with clarity. We craft intuitive user journeys, wireframes, interactive prototypes, and developer-ready design systems for web, mobile, and complex dashboards.",
    iconName: "Palette",
    capabilities: [
      "Website design",
      "Mobile app design",
      "Dashboard design",
      "Wireframing",
      "Prototyping",
      "Product design",
    ],
    deliverables: [
      "User flow & information architecture",
      "Interactive Figma prototypes",
      "Component library & style guide",
      "Developer handoff specifications",
    ],
    processHighlights: [
      "User research & usability focus",
      "Accessible contrast & typography",
      "Consistent design tokens",
    ],
  },
  {
    slug: "branding",
    title: "Branding & Graphic Design",
    shortTitle: "Branding & Design",
    category: "Design & Brand",
    tagline:
      "Distinctive brand identities, logos, and cohesive visual systems.",
    description:
      "Build a memorable brand presence with custom logo design, brand guidelines, social media creatives, and marketing collateral that communicate trust and professionalism.",
    iconName: "Sparkles",
    capabilities: [
      "Logo design",
      "Brand identity",
      "Social media creatives",
      "Marketing materials",
      "Business branding",
    ],
    deliverables: [
      "Primary, icon & monochrome logo suite",
      "Color palette & typography guidelines",
      "Social media & pitch deck templates",
      "Print-ready stationery & assets",
    ],
    processHighlights: [
      "Brand positioning alignment",
      "Vector-first scalable assets",
      "Consistent visual storytelling",
    ],
  },
  {
    slug: "video-production",
    title: "Video Editing & Content Creation",
    shortTitle: "Video & Content",
    category: "Design & Brand",
    tagline:
      "Promotional videos, business ads, reels, and product explainers.",
    description:
      "Capture attention across digital channels with crisp promotional videos, product explainers, social media reels, and high-impact video advertisements.",
    iconName: "Video",
    capabilities: [
      "Promotional videos",
      "Business advertisements",
      "Social media reels",
      "Explainer videos",
      "Marketing creatives",
    ],
    deliverables: [
      "Edited HD/4K video deliverables",
      "Motion graphics & captions",
      "Platform-sized formats (16:9, 9:16, 1:1)",
      "Thumbnail & hook variations",
    ],
    processHighlights: [
      "Story-first pacing",
      "Brand-consistent motion",
      "Optimized for retention",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing & SEO",
    shortTitle: "Digital Marketing",
    category: "Growth & Cloud",
    tagline: "Data-driven SEO, paid acquisition, and conversion optimization.",
    description:
      "Turn traffic into qualified leads with search engine optimization, targeted Google & Meta ad campaigns, social media strategy, and conversion-focused landing funnels.",
    iconName: "TrendingUp",
    capabilities: [
      "Search engine optimization",
      "Google Ads",
      "Meta Ads",
      "Social media marketing",
      "Lead generation",
      "Content strategy",
      "Conversion optimization",
    ],
    deliverables: [
      "On-page & technical SEO audit",
      "Ad campaign setup & audience targeting",
      "Monthly performance & ROI reporting",
      "Conversion funnel optimization",
    ],
    processHighlights: [
      "Keyword & competitor research",
      "Continuous A/B testing",
      "Transparent lead tracking",
    ],
  },
  {
    slug: "it-consulting",
    title: "IT Consulting & Cloud Solutions",
    shortTitle: "IT Consulting",
    category: "Growth & Cloud",
    tagline:
      "Software architecture, cloud infrastructure, and long-term tech strategy.",
    description:
      "Make confident technology decisions with expert consulting on software architecture, cloud migration, security hardening, deployment pipelines, and ongoing system maintenance.",
    iconName: "CloudCog",
    capabilities: [
      "Technical consulting",
      "Software architecture",
      "Cloud infrastructure",
      "Technology strategy",
      "Deployment and maintenance",
    ],
    deliverables: [
      "Architecture & stack blueprint",
      "Cloud cost & security optimization",
      "CI/CD & zero-downtime deployment",
      "Ongoing SLA-backed support",
    ],
    processHighlights: [
      "Pragmatic, vendor-neutral advice",
      "Security-first cloud setup",
      "Long-term scalability planning",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
