export type PortfolioCategory =
  | "All Projects"
  | "Websites"
  | "Mobile Applications"
  | "SaaS Products"
  | "Custom Software"
  | "E-commerce"
  | "Dashboards";

export interface PortfolioProject {
  slug: string;
  title: string;
  industry: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  shortDescription: string;
  image: string;
  liveUrl?: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  features: string[];
}

export const portfolioCategories: PortfolioCategory[] = [
  "All Projects",
  "Websites",
  "Mobile Applications",
  "SaaS Products",
  "Custom Software",
  "E-commerce",
  "Dashboards",
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "ai-resumexpert-analyst",
    title: "AI ResumeXpert Analyst",
    industry: "HR Tech & Career Services",
    category: "SaaS Products",
    shortDescription:
      "AI-powered resume analyzer that evaluates ATS compatibility, skill gaps, and role alignment.",
    image: "https://abhi-yadav.vercel.app/assets/images/resume.png",
    liveUrl: "https://ai-resumexpert-analyst.streamlit.app/",
    overview:
      "An intelligent career analysis SaaS application built to help job seekers and recruiters evaluate resumes against target job descriptions.",
    problem:
      "Candidates often get filtered out by Applicant Tracking Systems (ATS) without knowing which keywords, skills, or formatting elements are missing.",
    solution:
      "Built an NLP-driven resume parser and LLM evaluation engine that scores resumes, highlights missing competencies, and suggests actionable improvements.",
    technologies: ["Python", "Streamlit", "Generative AI", "NLP", "PDF Parsing"],
    features: [
      "Instant ATS compatibility scoring",
      "Job description keyword matching",
      "Actionable improvement recommendations",
      "Clean, interactive web interface",
    ],
  },
  {
    slug: "news-saathi-ai",
    title: "News Saathi.AI",
    industry: "Media & Information",
    category: "Websites",
    shortDescription:
      "AI-powered news aggregation and summarization platform delivering concise, verified updates.",
    image: "https://abhi-yadav.vercel.app/assets/images/news.png",
    liveUrl: "https://news-saathi-ai.streamlit.app/",
    overview:
      "A smart news companion that aggregates trending stories and uses AI summarization to present key takeaways in seconds.",
    problem:
      "Readers are overwhelmed by lengthy articles and fragmented news sources across topics.",
    solution:
      "Developed an automated news pipeline with AI-generated summaries and topic filtering for fast daily briefings.",
    technologies: ["Python", "Streamlit", "News APIs", "Generative AI", "NLP"],
    features: [
      "Real-time news fetching",
      "AI-powered concise summaries",
      "Category-based filtering",
      "Clean reading experience",
    ],
  },
  {
    slug: "certificate-saathi-ai",
    title: "CertificateSaathi.AI",
    industry: "Education & Training",
    category: "Custom Software",
    shortDescription:
      "Automated certificate generation and verification workflow for institutions and events.",
    image: "https://abhi-yadav.vercel.app/assets/images/logo.png",
    liveUrl: "https://certificate-saathi-ai.streamlit.app/",
    overview:
      "A custom automation tool designed for educational institutions, workshops, and organizations to generate and manage participant certificates at scale.",
    problem:
      "Manually designing, personalizing, and distributing hundreds of certificates after events is slow and error-prone.",
    solution:
      "Created a template-driven certificate generator that processes participant lists and outputs ready-to-share certificates.",
    technologies: ["Python", "Streamlit", "Pillow", "Automation"],
    features: [
      "Bulk participant processing",
      "Custom template support",
      "Instant downloadable certificates",
      "Consistent typography & layout",
    ],
  },
  {
    slug: "ai-personal-finance-agent",
    title: "AI Personal Finance Agent",
    industry: "Finance & Accounting",
    category: "Dashboards",
    shortDescription:
      "Intelligent personal finance assistant for expense tracking, budgeting, and financial insights.",
    image: "https://abhi-yadav.vercel.app/assets/images/finance.png",
    liveUrl: "https://ai-personal-finance-agent.streamlit.app/",
    overview:
      "An AI-assisted financial planning and analytics dashboard that helps users understand spending patterns and build better budgets.",
    problem:
      "Individuals and small business owners struggle to turn raw expense logs into clear, actionable financial decisions.",
    solution:
      "Built an interactive finance dashboard with AI-driven categorization, visual breakdowns, and personalized savings insights.",
    technologies: ["Python", "Streamlit", "Data Visualization", "Generative AI"],
    features: [
      "Interactive expense & budget charts",
      "AI-generated financial recommendations",
      "Goal tracking & savings projections",
      "Simple, intuitive dashboard UI",
    ],
  },
  {
    slug: "dsa-codemastery-club-ai",
    title: "DSA CodeMastery Club.AI",
    industry: "Education & EdTech",
    category: "SaaS Products",
    shortDescription:
      "AI-powered Data Structures & Algorithms learning companion for developers and students.",
    image: "https://abhi-yadav.vercel.app/assets/images/DSA.png",
    liveUrl: "https://dsa-codemastery-club-ai.streamlit.app/",
    overview:
      "An interactive AI tutoring platform focused on helping students master Data Structures and Algorithms through guided problem-solving.",
    problem:
      "Learners often get stuck on algorithmic problems without structured hints or complexity explanations.",
    solution:
      "Engineered an AI mentor that provides step-by-step hints, code walkthroughs, and time/space complexity analysis.",
    technologies: ["Python", "Streamlit", "Generative AI", "EdTech"],
    features: [
      "Guided DSA problem-solving",
      "Code & complexity explanations",
      "Structured learning flow",
      "Interactive Q&A",
    ],
  },
  {
    slug: "snapdiet-ai",
    title: "SnapDiet.AI",
    industry: "Healthcare & Wellness",
    category: "Mobile Applications",
    shortDescription:
      "AI-powered food scanning and nutrition analysis application for healthier daily habits.",
    image: "https://abhi-yadav.vercel.app/assets/images/AI.png",
    liveUrl: "https://snapdiet-ai.streamlit.app/",
    overview:
      "A smart nutrition companion that analyzes food items and provides instant calorie and macronutrient breakdowns.",
    problem:
      "Manual calorie logging is tedious, causing most users to abandon their health tracking goals.",
    solution:
      "Integrated vision-capable AI models to identify meals and estimate nutritional values in seconds.",
    technologies: ["Python", "Vision AI", "Streamlit", "Healthcare AI"],
    features: [
      "Image-based food recognition",
      "Calorie & macro estimation",
      "Dietary insights",
      "Fast, mobile-friendly interface",
    ],
  },
  {
    slug: "youtube-insight-ai",
    title: "YouTube Insight.AI",
    industry: "Content & Media",
    category: "Dashboards",
    shortDescription:
      "AI video summarization and content insight extractor for creators and researchers.",
    image: "https://abhi-yadav.vercel.app/assets/images/youtube.png",
    liveUrl: "https://youtube-insightai.streamlit.app/",
    overview:
      "A productivity tool that extracts transcripts from YouTube videos and generates structured summaries and key insights.",
    problem:
      "Watching hour-long videos to extract a few key points wastes valuable research and study time.",
    solution:
      "Built an automated transcript-to-insight pipeline using Generative AI for instant video breakdowns.",
    technologies: ["Python", "Streamlit", "YouTube API", "Generative AI"],
    features: [
      "Instant video transcript extraction",
      "Structured key-point summaries",
      "Topic & takeaway highlights",
      "Fast web-based workflow",
    ],
  },
  {
    slug: "mindgraphx-visionary-app",
    title: "MindGraphX Visionary",
    industry: "Productivity & Strategy",
    category: "Custom Software",
    shortDescription:
      "AI-powered mind mapping and visual brainstorming application for teams and founders.",
    image: "https://abhi-yadav.vercel.app/assets/images/mindmap.png",
    liveUrl: "https://mindgraphx.streamlit.app/",
    overview:
      "A visual ideation tool that transforms complex topics and business ideas into structured mind maps.",
    problem:
      "Brainstorming sessions often result in unstructured notes that are hard to organize into actionable plans.",
    solution:
      "Created an AI-assisted mind-mapping app that structures concepts hierarchically for clearer planning.",
    technologies: ["Python", "Streamlit", "Generative AI", "Graph Visualization"],
    features: [
      "AI-generated concept trees",
      "Visual hierarchy mapping",
      "Rapid idea expansion",
      "Clean, distraction-free UI",
    ],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}
