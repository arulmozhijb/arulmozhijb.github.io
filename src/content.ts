/**
 * Single source of truth for portfolio content.
 * Every statement below is taken from (or rephrased from) the uploaded resume.
 * Project case studies live in `./projects.ts`.
 */

const BASE = import.meta.env.BASE_URL;

export const profile = {
  name: "Arul Mozhi JB",
  shortName: "Arul Mozhi",
  initials: "AM",
  role: "MBA Candidate | Product Management",
  headline: ["Aspiring Product Manager", "AI", "Quantum-Inspired Computing"],
  intro:
    "MBA candidate with a BCA background, developing expertise in Product Management, AI, and emerging technologies. I build product concepts through UX and product projects, with a strong interest in AI-powered products and Quantum-Inspired Computing.",
  summary: [
    "I am an MBA candidate with a BCA background, developing expertise in Product Management, Artificial Intelligence, and emerging technologies.",
    "My hands-on experience comes from developing product concepts through UX and product projects, from analyzing existing products and defining opportunities to scoping MVPs and choosing success metrics.",
    "I am especially interested in AI-powered products and Quantum-Inspired Computing, and in how new technologies can become useful, user-centric products.",
  ],
  pillars: [
    "Product Management",
    "AI & Generative AI",
    "Quantum-Inspired Computing",
    "Emerging Technologies",
  ],
  email: "arulmozhijb2004@gmail.com",
  linkedin: "https://www.linkedin.com/in/arulmozhijb",
  linkedinLabel: "linkedin.com/in/arulmozhijb",
  location: "Coimbatore, Tamil Nadu, India",
  resumeUrl: `${BASE}Arul-Mozhi-JB-Resume.pdf`,
  resumeFileName: "Arul-Mozhi-JB-Resume.pdf",
  resumePreview: `${BASE}resume-preview.webp`,
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export const focusAreas = [
  {
    title: "Product thinking",
    body: "Framing problems as opportunities, then shaping them into features, MVP scope, and success metrics.",
    icon: "compass",
  },
  {
    title: "User-centric design",
    body: "Grounded in UX practice: user research, information architecture, prototyping, and usability testing.",
    icon: "users",
  },
  {
    title: "AI-powered products",
    body: "Exploring how AI, GenAI, and agentic systems can become dependable products for real business workflows.",
    icon: "sparkles",
  },
  {
    title: "Emerging technology",
    body: "Studying Quantum-Inspired Computing and where it could improve reasoning and optimization problems.",
    icon: "atom",
  },
] as const;

export const journey = [
  {
    when: "2021 – 2022",
    title: "Class XII (CBSE)",
    where: "Royal International Senior Secondary School",
  },
  { when: "2022 – 2025", title: "BCA", where: "Kongu Arts and Science College" },
  { when: "May 2025", title: "Google UX Design Certificate", where: "Coursera" },
  {
    when: "2026 – 2028",
    title: "MBA (Expected)",
    where: "Sri Krishna College of Engineering and Technology",
  },
  { when: "In progress", title: "IBM AI Product Manager Certificate", where: "Coursera" },
];

export const education = [
  {
    degree: "MBA",
    full: "Master of Business Administration",
    institution: "Sri Krishna College of Engineering and Technology",
    location: "Coimbatore",
    period: "2026 – 2028",
    status: "Expected",
    current: true,
  },
  {
    degree: "BCA",
    full: "Bachelor of Computer Applications",
    institution: "Kongu Arts and Science College",
    location: "Erode",
    period: "2022 – 2025",
    status: null,
    current: false,
  },
  {
    degree: "Class XII",
    full: "Senior Secondary (CBSE)",
    institution: "Royal International Senior Secondary School",
    location: "Namakkal",
    period: "2021 – 2022",
    status: null,
    current: false,
  },
];

export const skillGroups = [
  {
    title: "Product Management",
    caption: "From discovery to go-to-market",
    icon: "layers",
    skills: [
      "Product Discovery",
      "Product Strategy",
      "Product Requirements",
      "Prioritization",
      "Product Roadmapping",
      "Product Analytics",
      "Agile / Scrum",
      "GTM",
    ],
  },
  {
    title: "AI & Technology",
    caption: "Intelligent and emerging systems",
    icon: "cpu",
    skills: [
      "AI / GenAI",
      "Agentic AI",
      "Prompt Engineering",
      "Quantum Computing Fundamentals",
      "Quantum-Inspired Computing",
    ],
  },
  {
    title: "UX",
    caption: "Designing with users",
    icon: "pen",
    skills: ["User Research", "Information Architecture", "Prototyping", "Usability Testing"],
  },
  {
    title: "Tools & Platforms",
    caption: "Everyday toolkit",
    icon: "wrench",
    skills: ["Figma", "Jira", "Notion", "SQL Fundamentals"],
  },
] as const;

export { projects, type Project } from "./projects";

export const certifications = [
  {
    title: "Google UX Design Professional Certificate",
    issuer: "Google · Coursera",
    status: "Issued May 2025",
    complete: true,
    credentialId: "3UI0GY2TWY5L",
    url: "https://www.coursera.org/account/accomplishments/specialization/3UI0GY2TWY5L",
  },
  {
    title: "IBM AI Product Manager Professional Certificate",
    issuer: "IBM · Coursera",
    status: "In progress",
    complete: false,
    credentialId: null,
    url: null,
  },
];
