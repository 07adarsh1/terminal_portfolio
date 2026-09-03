import { GitHubRepo, GitHubProfile } from "./types";

interface RawGitHubRepo {
  name?: string;
  full_name?: string;
  description?: string;
  html_url?: string;
  homepage?: string;
  language?: string;
  stargazers_count?: number;
  forks_count?: number;
  updated_at?: string;
  topics?: string[];
}

interface RawGitHubProfile {
  login?: string;
  name?: string;
  bio?: string;
  avatar_url?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
  html_url?: string;
}

export function normalizeRepo(raw: RawGitHubRepo): GitHubRepo {
  return {
    name: raw.name || "repository",
    fullName: raw.full_name || raw.name || "repository",
    description: raw.description || "No description provided.",
    url: raw.html_url || `https://github.com/07adarsh1/${raw.name}`,
    homepage: raw.homepage || undefined,
    language: raw.language || "TypeScript",
    stars: raw.stargazers_count || 0,
    forks: raw.forks_count || 0,
    updatedAt: raw.updated_at ? new Date(raw.updated_at).toLocaleDateString() : "Recent",
    topics: raw.topics || [],
  };
}

export function normalizeProfile(raw: RawGitHubProfile): GitHubProfile {
  return {
    username: raw.login || "07adarsh1",
    name: raw.name || "Adarsh Singh",
    bio: raw.bio || "Software Engineering | Web | AI",
    avatarUrl: raw.avatar_url || "https://avatars.githubusercontent.com/u/07adarsh1",
    publicRepos: raw.public_repos || 8,
    followers: raw.followers || 12,
    following: raw.following || 10,
    url: raw.html_url || "https://github.com/07adarsh1",
  };
}
