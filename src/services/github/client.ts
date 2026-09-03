import { GitHubData } from "./types";
import { normalizeProfile, normalizeRepo } from "./normalize";
import { fallbackGitHubData, getCachedGitHub, setCachedGitHub } from "./cache";

const GITHUB_USERNAME = "07adarsh1";
const TIMEOUT_MS = 3500;

export async function fetchGitHubData(): Promise<GitHubData> {
  // 1. Check cache first
  const cached = getCachedGitHub();
  if (cached) {
    return cached;
  }

  // 2. Attempt live fetch with strict timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        signal: controller.signal,
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
        {
          signal: controller.signal,
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
        }
      ),
    ]);

    clearTimeout(timeoutId);

    if (!profileRes.ok || !reposRes.ok) {
      // If rate limited or unavailable, return fallback
      return fallbackGitHubData;
    }

    const rawProfile = await profileRes.json();
    const rawRepos = await reposRes.json();

    const profile = normalizeProfile(rawProfile);
    const repos = Array.isArray(rawRepos) ? rawRepos.map(normalizeRepo) : fallbackGitHubData.repos;

    const liveData: GitHubData = {
      profile,
      repos,
      source: "live",
    };

    setCachedGitHub(liveData);
    return liveData;
  } catch {
    // Network error, timeout, or offline: graceful fallback
    return fallbackGitHubData;
  }
}
