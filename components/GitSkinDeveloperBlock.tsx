"use client";

import React, { useEffect, useState } from "react";
import { fetchGithubData, GithubProfileData } from "@/lib/github";
import { SOCIAL_CONFIG } from "@/config/social";
import { PROFILE_CONFIG } from "@/config/profile";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { BounceCard } from "@/components/BounceCard";
import { GithubIcon } from "@/components/icons";
import { FolderGit2, ArrowUpRight, Code2, Terminal, Layers } from "lucide-react";

// Real featured repositories by lelixn
const FEATURED_REPOS = [
  {
    name: "ResourceFlow",
    description: "Enterprise resource management & allocation system in Angular, Spring Boot & Java.",
    url: "https://github.com/lelixn/ResourceFlow",
    lang: "Java",
  },
  {
    name: "TinyVault",
    description: "Secure cross-platform notes & credentials vault built with React Native & TypeScript.",
    url: "https://github.com/lelixn/TinyVault",
    lang: "TypeScript",
  },
  {
    name: "GitScope",
    description: "Developer activity analytics & repository monitor leveraging GitHub REST API.",
    url: "https://github.com/lelixn/GitScope",
    lang: "JavaScript",
  },
];

export function GitSkinDeveloperBlock() {
  const [data, setData] = useState<GithubProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetchGithubData(SOCIAL_CONFIG.github.username);
      setData(res);
      setLoading(false);
    }
    load();
  }, []);

  const username = SOCIAL_CONFIG.github.username;

  return (
    <BounceCard tiltAngle={0.5}>
      <SpotlightCard className="p-5 sm:p-6 space-y-4 font-mono text-xs border border-border bg-card/80">
        {/* Top Banner & Header */}
        <div className="flex items-center justify-between pb-3 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded border border-border bg-secondary">
              <Terminal className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold block">
                DEVELOPER ACTIVITY SNAPSHOT
              </span>
              <span className="text-sm font-bold text-foreground">
                @{username}
              </span>
            </div>
          </div>

          <a
            href={SOCIAL_CONFIG.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-border bg-secondary/60 hover:bg-secondary text-muted-foreground transition-colors no-underline text-[11px]"
          >
            <span>View GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Metrics Row (only display real API values if available) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded border border-border/80 bg-secondary/40">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider block">
              Public Repos
            </span>
            <span className="text-base font-bold text-foreground mt-0.5 block">
              {loading ? "..." : data?.publicRepos ?? "Unavailable"}
            </span>
          </div>

          <div className="p-2.5 rounded border border-border/80 bg-secondary/40">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider block">
              Primary Stack
            </span>
            <span className="text-xs font-semibold text-muted-foreground mt-1 block truncate">
              {PROFILE_CONFIG.stats.mostUsedStack}
            </span>
          </div>

          <div className="p-2.5 rounded border border-border/80 bg-secondary/40 col-span-2 sm:col-span-1">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider block">
              System Status
            </span>
            <span className="text-xs font-semibold text-foreground mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white dark:bg-white bg-black animate-pulse" />
              {PROFILE_CONFIG.status}
            </span>
          </div>
        </div>

        {/* Featured Repositories List */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground font-bold">
            <span className="flex items-center gap-1">
              <Layers className="w-3 h-3" /> Featured Open Source Repos
            </span>
            <span>SYSTEM_SNAP_v3</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {FEATURED_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded border border-border/80 bg-secondary/30 hover:bg-secondary/60 transition-all no-underline block group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground group-hover:underline truncate text-xs">
                    {repo.name}
                  </span>
                  <FolderGit2 className="w-3 h-3 text-muted-foreground shrink-0" />
                </div>
                <p className="text-[10px] text-muted-foreground line-clamp-2 mt-1 font-sans leading-tight">
                  {repo.description}
                </p>
                <div className="mt-2 flex items-center justify-between text-[9px] text-muted-foreground font-mono">
                  <span className="flex items-center gap-1">
                    <Code2 className="w-2.5 h-2.5" />
                    {repo.lang}
                  </span>
                  <span className="group-hover:text-foreground dark:group-hover:text-foreground group-hover:text-black">
                    View →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </SpotlightCard>
    </BounceCard>
  );
}
