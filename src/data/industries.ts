export interface IndustryItem {
  id: string;
  name: string;
  shortName: string;
  headline: string;
  description: string;
  solutions: string[];
  impactNote: string;
}

export const industriesData: IndustryItem[] = [
  {
    id: "healthcare",
    name: "Healthcare & Hospitals",
    shortName: "Healthcare",
    headline: "Digital Care & Clinical Operations",
    description:
      "Streamline patient journeys, clinic scheduling, and medical records with secure, compliant healthcare software.",
    solutions: [
      "Hospital Management Systems (HMS)",
      "Doctor Appointment & Queue Platforms",
      "Telemedicine & Video Consultation Apps",
      "Patient & Electronic Health Record (EHR) Software",
    ],
    impactNote: "Built for clinics, diagnostic centers, and multi-specialty hospitals.",
  },
  {
    id: "education",
    name: "Education & Schools",
    shortName: "Education",
    headline: "Modern Campus & Learning Ecosystems",
    description:
      "Empower schools, coaching institutes, and universities with unified academic, fee, and learning management.",
    solutions: [
      "Complete School ERP & Attendance",
      "Student & Parent Communication Portals",
      "Online Learning (LMS) & Exam Platforms",
      "Educational Mobile Applications",
    ],
    impactNote: "Designed to simplify administration and boost student engagement.",
  },
  {
    id: "ecommerce-retail",
    name: "E-commerce & Retail",
    shortName: "Retail & E-commerce",
    headline: "Omnichannel Commerce & Inventory Control",
    description:
      "Connect your physical counters and online storefront with real-time stock, GST billing, and fast checkout.",
    solutions: [
      "Custom E-commerce Web & Mobile Stores",
      "Inventory & Warehouse Management",
      "GST Billing & Point-of-Sale (POS) Systems",
      "Customer Loyalty & Order Tracking",
    ],
    impactNote: "Ideal for D2C brands, wholesalers, and multi-branch retail.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Industries",
    shortName: "Manufacturing",
    headline: "Smart Production & Supply Visibility",
    description:
      "Gain end-to-end visibility from raw material procurement to finished goods dispatch.",
    solutions: [
      "Production & Job-Work Management",
      "Raw Material & Inventory Tracking",
      "Quality Control & Dispatch Software",
      "Enterprise Resource Planning (ERP)",
    ],
    impactNote: "Tailored for factories, workshops, and industrial suppliers.",
  },
  {
    id: "real-estate",
    name: "Real Estate & Construction",
    shortName: "Real Estate",
    headline: "Property, Lead & Project Management",
    description:
      "Manage property listings, site visits, broker commissions, and construction milestones in one place.",
    solutions: [
      "Real Estate CRM & Lead Pipelines",
      "Property Listing & Virtual Tour Portals",
      "Construction Site & Expense Tracking",
      "Booking & Payment Schedule Management",
    ],
    impactNote: "Built for builders, developers, and property agencies.",
  },
  {
    id: "finance",
    name: "Finance & Accounting",
    shortName: "Finance",
    headline: "Automated Ledgers & Financial Clarity",
    description:
      "Reduce manual reconciliation errors with custom invoicing, expense tracking, and compliance-ready reporting.",
    solutions: [
      "Custom Billing & Invoicing Platforms",
      "Client Portfolio & Advisory Dashboards",
      "Automated Expense & Ledger Systems",
      "Financial Analytics & Reporting",
    ],
    impactNote: "Engineered with strict data security and audit trails.",
  },
  {
    id: "logistics",
    name: "Logistics & Transportation",
    shortName: "Logistics",
    headline: "Fleet, Route & Delivery Intelligence",
    description:
      "Track shipments, manage fleet maintenance, and automate dispatch notifications in real time.",
    solutions: [
      "Fleet & Driver Management Apps",
      "Live Shipment & Delivery Tracking",
      "Warehouse & Consignment Software",
      "Automated Dispatch & Billing",
    ],
    impactNote: "Keeps supply chains moving with zero blind spots.",
  },
  {
    id: "hospitality",
    name: "Restaurants & Hospitality",
    shortName: "Hospitality",
    headline: "Seamless Guest & Kitchen Operations",
    description:
      "Deliver faster table service, direct online ordering, and effortless hotel reservation management.",
    solutions: [
      "Restaurant POS & Kitchen Display (KDS)",
      "QR Menu & Direct Online Ordering",
      "Hotel Booking & Front-Desk Software",
      "Table Reservation & Feedback Systems",
    ],
    impactNote: "Built for restaurants, cafes, cloud kitchens, and hotels.",
  },
  {
    id: "startups",
    name: "Startups & Entrepreneurs",
    shortName: "Startups",
    headline: "Rapid MVPs & Scalable SaaS Products",
    description:
      "Go from idea to market-ready product with lean architecture, clean UI/UX, and rapid iteration.",
    solutions: [
      "MVP Design & Rapid Prototyping",
      "Multi-Tenant SaaS Platforms",
      "Investor-Ready Product Demos",
      "AI-First Startup Applications",
    ],
    impactNote: "Your dedicated technical co-building partner from day one.",
  },
  {
    id: "enterprise",
    name: "Corporate & Enterprises",
    shortName: "Enterprise",
    headline: "Unified Systems & Workflow Automation",
    description:
      "Modernize legacy workflows, connect siloed departments, and deploy custom internal tools at scale.",
    solutions: [
      "Custom Enterprise Portals & Intranets",
      "HRMS & Employee Self-Service",
      "API Integration & Legacy Modernization",
      "Executive BI & Analytics Dashboards",
    ],
    impactNote: "Designed for reliability, security, and cross-team adoption.",
  },
  {
    id: "agriculture",
    name: "Agriculture & Rural Businesses",
    shortName: "Agriculture",
    headline: "Agri-Tech & Rural Supply Digitization",
    description:
      "Bridge farmers, mandis, and agri-businesses with accessible mobile apps and supply-chain tracking.",
    solutions: [
      "Farmer & Mandi Management Apps",
      "Crop Advisory & AI Support Tools",
      "Agri-Input Inventory & Billing",
      "Procurement & Cold-Storage Tracking",
    ],
    impactNote: "Accessible, multilingual-ready software for rural & agri enterprises.",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    shortName: "Professional Services",
    headline: "Client Portals & Practice Management",
    description:
      "Automate client onboarding, document sharing, appointments, and billing for service firms.",
    solutions: [
      "Client Portals & Document Vaults",
      "Appointment & Consultation Booking",
      "Case, Task & Time Tracking",
      "Automated Retainer & Invoice Billing",
    ],
    impactNote: "Tailored for CA firms, law practices, agencies, and consultants.",
  },
];
