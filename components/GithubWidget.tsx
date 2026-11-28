"use client";

import React, { useEffect, useState } from "react";
import { fetchGithubData, GithubProfileData } from "@/lib/github";
import { Star, FolderGit2, Users, GitFork, ExternalLink, Activity } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { RESUME_DATA } from "@/config/resumeData";

// Hardcoded pinned repos (GitHub API doesn't expose pinned repos publicly)
const PINNED_REPOS = [
  {
    name: "ResourceFlow",
    description: "Enterprise Resource Management Platform — Angular, Spring Boot, Java, MySQL",
    url: "https://github.com/lelixn/ResourceFlow",
    language: "Java",
  },
  {
    name: "TinyVault",
    description: "Secure cross-platform notes & credentials app — React Native, TypeScript",
    url: "https://github.com/lelixn/TinyVault",
    language: "TypeScript",
  },
  {
    name: "GitScope",
    description: "GitHub analytics & developer activity monitor — React, GitHub REST API",
    url: "https://github.com/lelixn/GitScope",
    language: "JavaScript",
  },
];

// Language color map (monochrome-accent palette)
const LANG_COLORS: Record<string, string> = {
  Java: "#b07219",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Go: "#00ADD8",
  Rust: "#dea584",
  "C++": "#f34b7d",
  Shell: "#89e051",
};

function getLanguageColor(lang: string): string {
  return LANG_COLORS[lang] || "#737373";
}

function computeLanguageStats(repos: GithubProfileData["repos"]) {
  const counts: Record<string, number> = {};
  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
  }
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([lang, count]) => ({
      lang,
      count,
      pct: total > 0 ? Math.round((count / total) * 100) : 0,
    }));
}

export function GithubWidget() {
  const [data, setData] = useState<GithubProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [graphError, setGraphError] = useState(false);
  const { personal } = RESUME_DATA;

  useEffect(() => {
    async function load() {
      const result = await fetchGithubData(personal.github.username);
      setData(result);
      setLoading(false);
    }
    load();
  }, [personal.github.username]);

  if (loading) {
    return (
      <SpotlightCard className="p-6 space-y-5 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="h-5 w-56 bg-secondary rounded" />
          <div className="h-5 w-24 bg-secondary rounded" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-secondary rounded border border-border" />
          ))}
        </div>
        <div className="h-32 bg-secondary rounded border border-border" />
      </SpotlightCard>
    );
  }

  const langStats = data ? computeLanguageStats(data.repos) : [];

  return (
    <SpotlightCard className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <div className="p-1.5 rounded-lg border border-border bg-secondary">
            <GithubIcon className="w-4 h-4 text-foreground" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-mono text-foreground uppercase tracking-tight">
              GitHub — @{personal.github.username}
            </h3>
            {data?.bio && (
              <p className="text-[11px] font-mono text-muted-foreground mt-0.5">{data.bio}</p>
            )}
          </div>
        </div>
        <a
          href={personal.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-secondary hover:bg-secondary text-xs font-mono text-muted-foreground hover:text-foreground transition-colors no-underline"
        >
          <span>Profile</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Stats Row */}
      {data && (
        <div className="grid grid-cols-3 gap-3 font-mono">
          <div className="p-3 rounded-lg border border-border bg-secondary/60 flex flex-col gap-1">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <FolderGit2 className="w-3 h-3" /> Repositories
            </span>
            <span className="text-xl font-bold text-foreground">{data.publicRepos}</span>
          </div>
          <div className="p-3 rounded-lg border border-border bg-secondary/60 flex flex-col gap-1">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <Users className="w-3 h-3" /> Followers
            </span>
            <span className="text-xl font-bold text-foreground">{data.followers}</span>
          </div>
          <div className="p-3 rounded-lg border border-border bg-secondary/60 flex flex-col gap-1">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider flex items-center gap-1">
              <GitFork className="w-3 h-3" /> Following
            </span>
            <span className="text-xl font-bold text-foreground">{data.following}</span>
          </div>
        </div>
      )}

      {/* Contribution Graph */}
      {!graphError && (
        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Activity className="w-3 h-3" /> Contribution Activity
          </span>
          <div className="rounded-lg border border-border bg-secondary/40 overflow-hidden p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://ghchart.rshah.org/${personal.github.username}`}
              alt={`${personal.github.username} contribution graph`}
              className="w-full h-auto opacity-80 invert"
              onError={() => setGraphError(true)}
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Language Distribution */}
      {langStats.length > 0 && (
        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground block">
            Language Distribution
          </span>
          {/* Bar */}
          <div className="flex h-2 rounded-full overflow-hidden gap-px">
            {langStats.map((l) => (
              <div
                key={l.lang}
                style={{ width: `${l.pct}%`, backgroundColor: getLanguageColor(l.lang) }}
                title={`${l.lang}: ${l.pct}%`}
              />
            ))}
          </div>
          {/* Legend */}
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {langStats.map((l) => (
              <span key={l.lang} className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: getLanguageColor(l.lang) }}
                />
                {l.lang} <span className="text-muted-foreground">{l.pct}%</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Pinned Repositories */}
      <div className="space-y-2">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground block">
          Pinned Repositories
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PINNED_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border bg-secondary/50 hover:bg-secondary hover:border-primary/40 transition-all no-underline block group"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-foreground font-mono group-hover:underline truncate">
                  {repo.name}
                </span>
                <FolderGit2 className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed font-sans line-clamp-2">
                {repo.description}
              </p>
              {repo.language && (
                <div className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getLanguageColor(repo.language) }}
                  />
                  {repo.language}
                </div>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Recent Repositories */}
      {data && data.repos.length > 0 && (
        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted-foreground block">
            Recent Activity
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono">
            {data.repos.slice(0, 4).map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border bg-secondary/40 hover:bg-secondary hover:border-primary/40 transition-all no-underline block group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground group-hover:underline truncate">
                    {repo.name}
                  </span>
                  {repo.stars > 0 && (
                    <span className="text-[11px] text-muted-foreground flex items-center gap-1 flex-shrink-0">
                      <Star className="w-3 h-3 fill-muted-foreground" />
                      {repo.stars}
                    </span>
                  )}
                </div>
                {repo.description && (
                  <p className="text-[11px] text-muted-foreground line-clamp-1 mt-1 font-sans font-light">
                    {repo.description}
                  </p>
                )}
                {repo.language && (
                  <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: getLanguageColor(repo.language) }}
                    />
                    {repo.language}
                  </div>
                )}
              </a>
            ))}
          </div>
        </div>
      )}
    </SpotlightCard>
  );
}
