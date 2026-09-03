export interface GitHubRepo {
  name: string;
  fullName: string;
  description: string;
  url: string;
  homepage?: string;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
}

export interface GitHubProfile {
  username: string;
  name: string;
  bio: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  url: string;
}

export interface GitHubData {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  source: "live" | "cache" | "fallback";
}
