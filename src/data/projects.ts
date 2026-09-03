import { ProjectData } from "@/types";

export const projects: ProjectData[] = [
  {
    id: "skillsnap",
    slug: "skillsnap",
    name: "SkillSnap",
    subtitle: "AI Resume Analyzer & Job Matcher",
    date: "Jan 2026",
    description: "AI-powered resume analysis and semantic job matching platform.",
    overview:
      "SkillSnap automates the end-to-end resume evaluation workflow by parsing candidate credentials, generating deterministic ATS compatibility scores, and performing embedding-based semantic matching against real job requisitions.",
    capabilities: [
      "resume analysis",
      "ATS scoring",
      "semantic job matching",
      "embedding-based matching",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "Firebase",
      "REST APIs",
      "Embeddings",
      "Generative AI",
    ],
    metrics: [
      { label: "Resumes Processed", value: "50+" },
      { label: "Matching Architecture", value: "Embedding-based" },
      { label: "Parsing Engine", value: "ATS-optimized" },
    ],
    live: "https://skillsnap.space",
    source: "https://github.com/07adarsh1/SkillSnap",
  },
  {
    id: "velora",
    slug: "velora",
    name: "Velora",
    subtitle: "Full-Stack E-Commerce Platform",
    date: "Aug 2026",
    description:
      "Full-stack e-commerce platform focused on secure authentication, payments, pricing, and transactional integrity.",
    overview:
      "Velora is an enterprise-grade e-commerce application engineered with strict state isolation, server-side pricing validation to prevent client-side cart tampering, rotating JWT refresh tokens, and atomic MongoDB transactions for resilient order checkout.",
    capabilities: [
      "product management",
      "JWT authentication",
      "RBAC",
      "payment verification",
      "server-side pricing",
      "atomic transactions",
      "integration testing",
    ],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TanStack Query",
      "JWT",
    ],
    security: [
      "rotating refresh tokens",
      "Role-Based Access Control (RBAC)",
      "server-side pricing validation",
      "Razorpay HMAC payment verification",
    ],
    testing: "53 automated integration test suites validating end-to-end checkout & auth",
    metrics: [
      { label: "Catalog Products", value: "42" },
      { label: "Integration Suites", value: "53" },
      { label: "Payment Verification", value: "HMAC SHA-256" },
    ],
    live: "https://velora-ecommerce-dun.vercel.app",
    source: "https://github.com/07adarsh1/velora_ecommerce",
  },
  {
    id: "soulnest",
    slug: "soulnest",
    name: "SoulNest",
    subtitle: "AI-Powered Mental Wellness Platform",
    date: "Smart India Hackathon 2025",
    context: "Smart India Hackathon 2025",
    description:
      "AI-powered mental wellness platform built around conversational functionality, journaling, and insights.",
    overview:
      "SoulNest was engineered during Smart India Hackathon 2025 as a collaborative solution for accessible mental wellness. It leverages conversational NLP to power guided reflection, mood logging, and structured sentiment insights while upholding user privacy.",
    team: "6 members",
    capabilities: [
      "conversational AI",
      "NLP",
      "journaling",
      "insights",
      "REST APIs",
    ],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "NLP",
      "REST APIs",
      "Generative AI",
    ],
    metrics: [
      { label: "Demo Users", value: "50+" },
      { label: "Team Collaboration", value: "6 members" },
      { label: "Hackathon Stage", value: "National Qualifier" },
    ],
    source: "https://github.com/07adarsh1/SoulNest",
  },
];

export function getProject(query: string): ProjectData | undefined {
  const normalized = query.trim().toLowerCase();
  return projects.find(
    (p) =>
      p.id.toLowerCase() === normalized ||
      p.slug.toLowerCase() === normalized ||
      p.name.toLowerCase() === normalized
  );
}
