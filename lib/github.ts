export interface GithubProfileData {
  username: string;
  avatarUrl: string;
  bio: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  repos: {
    id: number;
    name: string;
    description: string | null;
    stars: number;
    language: string | null;
    url: string;
    updatedAt: string;
    isFork: boolean;
  }[];
}

export async function fetchGithubData(username: string = "lelienpanda"): Promise<GithubProfileData | null> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github.v3+json" },
      }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=10`, {
        next: { revalidate: 3600 },
        headers: { Accept: "application/vnd.github.v3+json" },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      console.warn(`GitHub API response not ok for ${username}: ${userRes.status}/${reposRes.status}`);
      return null;
    }

    const userData = await userRes.json();
    const reposData = await reposRes.json();

    if (!Array.isArray(reposData)) {
      return null;
    }

    const repos = reposData
      .filter((r: any) => !r.fork)
      .map((r: any) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        stars: r.stargazers_count,
        language: r.language,
        url: r.html_url,
        updatedAt: r.updated_at,
        isFork: r.fork,
      }));

    return {
      username: userData.login,
      avatarUrl: userData.avatar_url,
      bio: userData.bio || "",
      publicRepos: userData.public_repos,
      followers: userData.followers,
      following: userData.following,
      createdAt: userData.created_at,
      repos,
    };
  } catch (err) {
    console.error("Failed to fetch real GitHub data:", err);
    return null;
  }
}
