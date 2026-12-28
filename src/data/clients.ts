export type ClientCategory =
  | "All"
  | "FMCG & Retail"
  | "EdTech & Schools"
  | "HealthTech & Wellness"
  | "Career & AI";

export interface ClientItem {
  id: string;
  name: string;
  shortTag: string;
  category: Exclude<ClientCategory, "All">;
  industry: string;
  url: string;
  displayUrl: string;
  badge?: string;
  tagline: string;
  description: string;
  servicesDelivered: string[];
  gradient: string;
  border: string;
  accent: string;
  badgeBg: string;
  audience?: string;
}

export const clientCategories: ClientCategory[] = [
  "All",
  "FMCG & Retail",
  "EdTech & Schools",
  "HealthTech & Wellness",
  "Career & AI",
];

export const clientsData: ClientItem[] = [
  {
    id: "cityking-masala",
    name: "Cityking Masala Company",
    shortTag: "FMCG & Spices Brand",
    category: "FMCG & Retail",
    industry: "FMCG / Food & Spices",
    url: "https://cityking.in",
    displayUrl: "cityking.in",
    badge: "Happy Client",
    tagline: "Authentic Indian spices brand scaling nationwide digital presence.",
    description:
      "A flagship Indian FMCG masala brand trusted by households and distributors. We partnered with Cityking to strengthen their digital storefront, brand identity, and customer reach across markets.",
    servicesDelivered: [
      "Brand Website",
      "FMCG Digital Showcase",
      "Product Catalog",
      "Growth & Support",
    ],
    gradient: "from-amber-500/25 via-orange-600/15 to-[#090b14]",
    border: "border-amber-400/35",
    accent: "text-amber-300",
    badgeBg: "bg-amber-500/15",
  },
  {
    id: "saket-makhana",
    name: "Shree Saket Makhana",
    shortTag: "Pan-India Makhana Company",
    category: "FMCG & Retail",
    industry: "FMCG / Agro Exports",
    url: "https://shreesaketmakhana.in/",
    displayUrl: "shreesaketmakhana.in",
    badge: "End-to-End Partner",
    tagline: "Complete Website, App, Meta Ads, Digital Marketing & Custom ERP/CRM.",
    description:
      "A Pan-India Makhana company delivering healthy superfoods across the country. Software Saathi engineered their complete digital ecosystem—from storefront website and mobile app to Meta Ads, digital marketing, and custom ERP/CRM operations software.",
    servicesDelivered: [
      "Website & Storefront",
      "Mobile Application",
      "Custom ERP & CRM",
      "Digital Marketing & Meta Ads",
    ],
    gradient: "from-emerald-500/25 via-teal-600/15 to-[#090b14]",
    border: "border-emerald-400/35",
    accent: "text-emerald-300",
    badgeBg: "bg-emerald-500/15",
  },
  {
    id: "ambition-public-school",
    name: "Ambition Public School",
    shortTag: "Complete School Ecosystem",
    category: "EdTech & Schools",
    industry: "Education & Schools",
    url: "https://ambition-public-school-of-excellenc.vercel.app/",
    displayUrl: "ambition-public-school.vercel.app",
    badge: "Happy Client",
    tagline: "Entire Website, Mobile App & Custom School ERP Management Software.",
    description:
      "A modern educational institution powered by a unified digital campus built by Software Saathi—combining a high-trust school website, dedicated mobile application, and custom ERP software for admissions, attendance, fees, and academics.",
    servicesDelivered: [
      "School Website",
      "Mobile Application",
      "Custom School ERP",
      "Academic Management",
    ],
    gradient: "from-indigo-500/25 via-blue-600/15 to-[#090b14]",
    border: "border-indigo-400/35",
    accent: "text-indigo-300",
    badgeBg: "bg-indigo-500/15",
  },
  {
    id: "it-placementx",
    name: "IT.PlacementX (CorporateX)",
    shortTag: "Career & Placement Platform",
    category: "Career & AI",
    industry: "EdTech / IT Careers",
    url: "https://it-placementx-platform.vercel.app/",
    displayUrl: "it-placementx-platform.vercel.app",
    badge: "Freshers & Working Pros",
    tagline: "Bridge the gap between college education and the real IT industry.",
    description:
      "Become Industry Ready. Get Hired Faster. Built for both fresher students and working professionals—transforming learners into industry-ready engineers with senior mentors from FAANG, production-level projects, AI career guidance, and placement assistance.",
    audience: "For Freshers & Working Professionals",
    servicesDelivered: [
      "Platform Web App",
      "AI Career Guidance",
      "Mentor & Project Flows",
      "Placement Assistance UI",
    ],
    gradient: "from-violet-500/25 via-purple-600/15 to-[#090b14]",
    border: "border-violet-400/35",
    accent: "text-violet-300",
    badgeBg: "bg-violet-500/15",
  },
  {
    id: "swayam-healing",
    name: "स्वयं Healing (Swayam Healing)",
    shortTag: "Wellness & Healing Platform",
    category: "HealthTech & Wellness",
    industry: "Wellness & Mental Health",
    url: "https://swayam-healing-platform.vercel.app/",
    displayUrl: "swayam-healing-platform.vercel.app",
    badge: "Live Platform",
    tagline: "Heal Within. Live Beyond.",
    description:
      "A calm, serene digital healing platform crafted to help individuals explore mindfulness, holistic wellness, and personal transformation through an inviting, intuitive online experience.",
    servicesDelivered: [
      "Brand-Aligned UI/UX",
      "Healing Platform Web App",
      "Responsive Design",
      "User Journey Architecture",
    ],
    gradient: "from-fuchsia-500/22 via-pink-600/12 to-[#090b14]",
    border: "border-fuchsia-400/35",
    accent: "text-fuchsia-300",
    badgeBg: "bg-fuchsia-500/15",
  },
  {
    id: "mithila-madhur-oil",
    name: "Mithila Madhur Oil Company",
    shortTag: "Manufacturing & Oil Factory",
    category: "FMCG & Retail",
    industry: "Manufacturing / Edible Oils",
    url: "https://mithila-madhur-craft.lovable.app/",
    displayUrl: "mithila-madhur-craft.lovable.app",
    badge: "Factory & Brand",
    tagline: "Showcasing pure, traditional oil craftsmanship for modern markets.",
    description:
      "A digital brand and factory showcase for Mithila Madhur Oil Company—highlighting authentic manufacturing processes, product purity, and direct business enquiries.",
    servicesDelivered: [
      "Factory Showcase Website",
      "Product Presentation",
      "Responsive Craft UI",
      "Business Enquiry Flow",
    ],
    gradient: "from-yellow-500/22 via-amber-600/12 to-[#090b14]",
    border: "border-yellow-400/35",
    accent: "text-yellow-300",
    badgeBg: "bg-yellow-500/15",
  },
  {
    id: "sehaat-saathi",
    name: "Sehaat Saathi App",
    shortTag: "AI HealthTech Startup",
    category: "HealthTech & Wellness",
    industry: "Healthcare & AI",
    url: "https://sehaatsaathi.com",
    displayUrl: "sehaatsaathi.com",
    badge: "Own Venture",
    tagline: "AI-powered healthcare platform connecting patients, doctors & care.",
    description:
      "Our flagship HealthTech venture founded by Abhishek Kumar—bringing accessible AI-assisted healthcare services, doctor discovery, and patient-first digital tools together under one roof.",
    servicesDelivered: [
      "AI HealthTech App",
      "Patient & Doctor Flows",
      "Full-Stack Architecture",
      "Ongoing Product Innovation",
    ],
    gradient: "from-cyan-500/25 via-sky-600/15 to-[#090b14]",
    border: "border-cyan-400/35",
    accent: "text-cyan-300",
    badgeBg: "bg-cyan-500/15",
  },
];

export const clientImpactStats = [
  { value: "500+", label: "Clients Served" },
  { value: "500+", label: "Total Projects Launched" },
  { value: "316", label: "GitHub Repositories" },
  { value: "294", label: "GitHub Stars" },
  { value: "100+", label: "Live Client Projects" },
  { value: "3+", label: "Years Legacy" },
];
