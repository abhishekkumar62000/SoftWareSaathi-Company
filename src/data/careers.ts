export interface InternshipRole {
  title: string;
  department: string;
  mode: string;
  commitment: string;
  description: string;
}

export const internshipRoles: InternshipRole[] = [
  {
    title: "Web Development Intern",
    department: "Engineering",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Work on modern responsive websites, Next.js/React interfaces, and real client deployments.",
  },
  {
    title: "App Development Intern",
    department: "Mobile",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Assist in building Android and cross-platform mobile applications with clean UI and APIs.",
  },
  {
    title: "UI/UX Design Intern",
    department: "Design",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Design wireframes, Figma prototypes, and user-centered interfaces for web and mobile products.",
  },
  {
    title: "AI / ML Intern",
    department: "AI & Data",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Build practical AI workflows, chatbots, and machine learning prototypes using Python.",
  },
  {
    title: "Generative AI Intern",
    department: "AI & Data",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Develop LLM-powered applications, prompt pipelines, and intelligent automation tools.",
  },
  {
    title: "Data Science & Analyst Intern",
    department: "AI & Data",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Analyze datasets, build predictive models, and uncover actionable business insights.",
  },
  {
    title: "Power BI Intern",
    department: "Analytics",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Create interactive business dashboards, KPI trackers, and automated executive reports.",
  },
  {
    title: "Digital Marketing & Social Media Intern",
    department: "Growth",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Support SEO, content campaigns, social media growth, and lead generation initiatives.",
  },
  {
    title: "Content Creator Intern",
    department: "Creative",
    mode: "Remote / Hybrid",
    commitment: "1–2 hrs/day",
    description:
      "Craft engaging reels, promotional videos, and written content for digital campaigns.",
  },
];

export const internshipSelectionSteps = [
  {
    step: "01",
    title: "Application & Resume Review",
    detail: "Submit your application. Our team reviews profiles within 3–5 business days.",
  },
  {
    step: "02",
    title: "Quick Skill Check",
    detail: "A short 5–10 minute role-specific assessment to understand your fundamentals.",
  },
  {
    step: "03",
    title: "Mentor Interview",
    detail: "A 15–25 minute conversation with a mentor; final decision within 5–7 days.",
  },
];

export const internshipGoogleFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSfQyo0-v4pqtY_Q79I6jmbw17XDzlP2TWoSx-BhNoaDG2kC0g/viewform?usp=header";
