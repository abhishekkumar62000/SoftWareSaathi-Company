export const blogCategories = [
  "All",
  "Artificial Intelligence",
  "Software Development",
  "Business Automation",
  "Digital Transformation",
  "Startup Technology",
  "UI/UX Design",
  "Digital Marketing",
  "SaaS & Cloud Computing",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export interface BlogPost {
  slug: string;
  title: string;
  category: Exclude<BlogCategory, "All">;
  date: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "custom-software-vs-off-the-shelf-2026",
    title: "Custom Software vs. Off-the-Shelf Tools: What Growing Businesses Need in 2026",
    category: "Software Development",
    date: "December 18, 2026",
    readTime: "5 min read",
    featured: true,
    excerpt:
      "Why growing Indian and global businesses are moving away from rigid, disconnected subscriptions toward tailored software built around their exact operations.",
    content: [
      "Every growing business eventually hits the same wall: you start with spreadsheets and off-the-shelf SaaS tools, and within a year your team is spending hours copying data between five different apps.",
      "Off-the-shelf software is designed for the average company—which means it rarely fits your exact billing rules, approval hierarchies, inventory workflows, or customer experience.",
      "Custom software development solves this by unifying your operations into one secure system. You own the roadmap, integrate only the APIs you need, and eliminate recurring per-seat bloat as your team scales.",
      "At Software Saathi, we help businesses evaluate when to buy and when to build—ensuring every rupee invested in technology delivers measurable operational speed.",
    ],
  },
  {
    slug: "ai-automation-practical-workflows-for-smes",
    title: "Practical AI & Workflow Automation for Small and Medium Businesses",
    category: "Artificial Intelligence",
    date: "December 10, 2026",
    readTime: "4 min read",
    excerpt:
      "How practical AI chatbots, automated lead routing, and smart document processing save teams hours every week without enterprise budgets.",
    content: [
      "AI is no longer reserved for tech giants. In 2026, practical AI integrations can answer customer queries 24/7 on WhatsApp, qualify incoming leads, and summarize daily operational reports automatically.",
      "The key is starting with high-friction, repetitive tasks rather than chasing hype. Automating appointment confirmations, invoice reminders, and FAQ responses delivers immediate ROI.",
      "When paired with clean APIs and human-in-the-loop oversight, AI becomes a reliable digital teammate for your business.",
    ],
  },
  {
    slug: "designing-high-trust-b2b-interfaces",
    title: "Designing High-Trust Digital Products: Lessons from Modern SaaS UI/UX",
    category: "UI/UX Design",
    date: "November 28, 2026",
    readTime: "4 min read",
    excerpt:
      "Clarity, typography, and micro-interactions aren't just aesthetic choices—they directly impact user adoption and conversion rates.",
    content: [
      "Users judge the reliability of your software within seconds. Cluttered dashboards, inconsistent spacing, and confusing navigation create friction and erode trust.",
      "Modern UI/UX prioritizes visual hierarchy: generous whitespace, crisp typography, clear primary actions, and accessible contrast.",
      "Whether building a hospital management portal or a startup MVP, investing in thoughtful product design reduces training time and increases customer retention.",
    ],
  },
  {
    slug: "scalable-cloud-architecture-for-startups",
    title: "Choosing the Right Tech Stack & Cloud Architecture for Your Startup MVP",
    category: "SaaS & Cloud Computing",
    date: "November 14, 2026",
    readTime: "6 min read",
    excerpt:
      "How to balance speed-to-market with clean, maintainable architecture when launching your first digital product.",
    content: [
      "Startups face a classic dilemma: ship fast to validate the market, or over-engineer for millions of users you don't have yet.",
      "A modern stack like Next.js, TypeScript, and managed cloud databases gives you rapid iteration today while remaining cleanly extensible tomorrow.",
      "Focus on modular code, automated deployments, and strong authentication from day one so your MVP can evolve smoothly into a full SaaS platform.",
    ],
  },
  {
    slug: "local-to-global-digital-transformation-india",
    title: "Digital Transformation in Tier-2 & Tier-3 India: Opportunities Ahead",
    category: "Digital Transformation",
    date: "October 30, 2026",
    readTime: "5 min read",
    excerpt:
      "From Madhubani to metro cities, local enterprises, schools, and clinics are adopting custom digital systems to scale faster.",
    content: [
      "Digital adoption across India's emerging cities is accelerating. Schools want unified ERP systems, clinics need digital appointment queues, and retailers are connecting offline POS with online ordering.",
      "Building technology for these businesses requires deep empathy for real-world constraints: mobile-first access, simple onboarding, and reliable local support.",
      "Software Saathi is proud to bridge world-class engineering with grassroots business understanding.",
    ],
  },
  {
    slug: "seo-and-conversion-foundations-2026",
    title: "Technical SEO & Conversion Foundations Every Business Website Needs",
    category: "Digital Marketing",
    date: "October 15, 2026",
    readTime: "4 min read",
    excerpt:
      "A great-looking website means little if customers can't find it. Here is how speed, structure, and clear CTAs drive leads.",
    content: [
      "Search engines reward fast, semantically structured websites with clear heading hierarchies and genuine, helpful content.",
      "Beyond rankings, conversion optimization ensures visitors know what you do within 5 seconds and have a frictionless path to contact you via form or WhatsApp.",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((b) => b.slug === slug);
}
