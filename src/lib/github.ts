import snapshot from "../data/github.json";
import { github } from "../data/site";

export interface Repo {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updated: string;
}
export interface GitHubData {
  profile: { name: string; url: string; repos: number; followers: number; since: string };
  repos: Repo[];
}

const api = async (path: string) => {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/${path}`, {
    headers: { Accept: "application/vnd.github+json", ...(token && { Authorization: `Bearer ${token}` }) },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`GitHub API ${path}: ${response.status}`);
  return response.json();
};

/** Live data at build time, or the committed snapshot if GitHub cannot be reached. */
export async function getGitHubData(): Promise<GitHubData> {
  try {
    const [user, ...repos] = await Promise.all([api(`users/${github.user}`), ...github.repos.map((repo) => api(`repos/${repo}`))]);
    return {
      profile: { name: user.login, url: user.html_url, repos: user.public_repos, followers: user.followers, since: user.created_at },
      repos: repos.map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updated: r.pushed_at,
      })),
    };
  } catch (error) {
    console.warn(`[github] Using the saved snapshot. ${error}`);
    return snapshot;
  }
}
