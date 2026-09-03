import { GitHubData, GitHubProfile, GitHubRepo } from "./types";

export const fallbackProfile: GitHubProfile = {
  username: "07adarsh1",
  name: "Adarsh Singh",
  bio: "Software Engineering | Web | AI • B.Tech CSE @ SRM IST",
  avatarUrl: "https://avatars.githubusercontent.com/u/07adarsh1",
  publicRepos: 8,
  followers: 14,
  following: 12,
  url: "https://github.com/07adarsh1",
};

export const fallbackRepos: GitHubRepo[] = [
  {
    name: "SkillSnap",
    fullName: "07adarsh1/SkillSnap",
    description: "AI Resume Analyzer & Semantic Job Matcher powered by embeddings and generative evaluation.",
    url: "https://github.com/07adarsh1/SkillSnap",
    homepage: "https://skillsnap.space",
    language: "JavaScript",
    stars: 12,
    forks: 3,
    updatedAt: "Jan 2026",
    topics: ["ai", "resume-analyzer", "embeddings", "job-matcher"],
  },
  {
    name: "velora_ecommerce",
    fullName: "07adarsh1/velora_ecommerce",
    description: "Full-stack e-commerce application with atomic transactions, HMAC verification, and server-side pricing.",
    url: "https://github.com/07adarsh1/velora_ecommerce",
    homepage: "https://velora-ecommerce-dun.vercel.app",
    language: "TypeScript",
    stars: 9,
    forks: 2,
    updatedAt: "Aug 2026",
    topics: ["ecommerce", "react", "nodejs", "mongodb", "razorpay"],
  },
  {
    name: "SoulNest",
    fullName: "07adarsh1/SoulNest",
    description: "AI-powered mental wellness platform with conversational NLP and structured mood insights (SIH 2025).",
    url: "https://github.com/07adarsh1/SoulNest",
    language: "JavaScript",
    stars: 15,
    forks: 4,
    updatedAt: "Dec 2025",
    topics: ["sih-2025", "ai", "mental-health", "nlp"],
  },
  {
    name: "leetcode-solutions",
    fullName: "07adarsh1/leetcode-solutions",
    description: "180+ Data Structures & Algorithms problem solutions in C++ and Python.",
    url: "https://github.com/07adarsh1",
    language: "C++",
    stars: 6,
    forks: 1,
    updatedAt: "Present",
    topics: ["dsa", "leetcode", "algorithms", "cpp"],
  },
];

export const fallbackGitHubData: GitHubData = {
  profile: fallbackProfile,
  repos: fallbackRepos,
  source: "fallback",
};

// In-memory cache
let cachedData: GitHubData | null = null;
let cacheTime: number = 0;
const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

export function getCachedGitHub(): GitHubData | null {
  if (cachedData && Date.now() - cacheTime < CACHE_TTL_MS) {
    return cachedData;
  }
  return null;
}

export function setCachedGitHub(data: GitHubData): void {
  cachedData = data;
  cacheTime = Date.now();
}
