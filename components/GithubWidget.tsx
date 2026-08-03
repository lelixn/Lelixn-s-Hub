"use client";

import React, { useEffect, useState } from "react";
import { fetchGithubData, GithubProfileData } from "@/lib/github";
import { Star, GitFork, FolderGit2, Users, ExternalLink, Code2 } from "lucide-react";
import { SOCIAL_CONFIG } from "@/config/social";

export function GithubWidget() {
  const [data, setData] = useState<GithubProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const result = await fetchGithubData(SOCIAL_CONFIG.github.username);
      setData(result);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="p-6 rounded-xl border border-border bg-card animate-pulse space-y-4">
        <div className="h-5 w-40 bg-muted rounded" />
        <div className="grid grid-cols-2 gap-4">
          <div className="h-16 bg-muted rounded" />
          <div className="h-16 bg-muted rounded" />
        </div>
      </div>
    );
  }

  // Gracefully hide if GitHub data cannot be fetched (No fake stats!)
  if (!data) {
    return null;
  }

  return (
    <div className="p-6 rounded-xl border border-border bg-card space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg border border-border bg-muted">
            <FolderGit2 className="w-5 h-5 text-foreground" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">GitHub Open Source Activity</h3>
            <p className="text-xs text-muted-foreground font-tech">@{data.username}</p>
          </div>
        </div>

        <a
          href={SOCIAL_CONFIG.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-tech text-muted-foreground hover:text-foreground flex items-center gap-1 no-underline"
        >
          <span>View Profile</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Real Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-lg border border-border bg-muted/30 flex flex-col justify-between">
          <span className="text-[11px] font-tech text-muted-foreground uppercase">Public Repos</span>
          <span className="text-2xl font-bold font-tech text-foreground mt-1">{data.publicRepos}</span>
        </div>

        <div className="p-3.5 rounded-lg border border-border bg-muted/30 flex flex-col justify-between">
          <span className="text-[11px] font-tech text-muted-foreground uppercase">Followers</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-2xl font-bold font-tech text-foreground">{data.followers}</span>
            <Users className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        <div className="p-3.5 rounded-lg border border-border bg-muted/30 flex flex-col justify-between col-span-2 sm:col-span-1">
          <span className="text-[11px] font-tech text-muted-foreground uppercase">Top Repositories</span>
          <span className="text-2xl font-bold font-tech text-foreground mt-1">{data.repos.length}</span>
        </div>
      </div>

      {/* Real Repositories List */}
      {data.repos.length > 0 && (
        <div className="space-y-3 pt-2">
          <span className="text-xs font-tech font-bold uppercase tracking-wider text-muted-foreground block">
            Recent Public Repositories
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.repos.slice(0, 4).map((repo) => (
              <a
                key={repo.id}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg border border-border hover:border-foreground/40 bg-card hover:bg-muted/30 transition-all no-underline block group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-tech text-foreground group-hover:underline truncate">
                    {repo.name}
                  </span>
                  {repo.stars > 0 && (
                    <span className="text-[11px] font-tech text-muted-foreground flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      {repo.stars}
                    </span>
                  )}
                </div>

                {repo.description && (
                  <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1.5 font-sans font-light">
                    {repo.description}
                  </p>
                )}

                {repo.language && (
                  <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-tech text-muted-foreground">
                    <span className="w-2 h-2 rounded-full bg-foreground/60" />
                    <span>{repo.language}</span>
                  </div>
                )}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
