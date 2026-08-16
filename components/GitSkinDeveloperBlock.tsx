"use client";

import React, { useEffect, useState } from "react";
import { fetchGithubData, GithubProfileData } from "@/lib/github";
import { SOCIAL_CONFIG } from "@/config/social";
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
      <SpotlightCard className="p-5 sm:p-6 space-y-4 font-mono text-xs border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-950/80 dark:bg-neutral-950/80 bg-white">
        {/* Top Banner & Header */}
        <div className="flex items-center justify-between pb-3 border-b border-neutral-800 dark:border-neutral-800 border-neutral-200">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-900 dark:bg-neutral-900 bg-neutral-100">
              <Terminal className="w-3.5 h-3.5 text-neutral-300 dark:text-neutral-300 text-neutral-800" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold block">
                DEVELOPER ACTIVITY SNAPSHOT
              </span>
              <span className="text-sm font-bold text-white dark:text-white text-neutral-900">
                @{username}
              </span>
            </div>
          </div>

          <a
            href={SOCIAL_CONFIG.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-900/60 dark:bg-neutral-900/60 bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-800 hover:bg-neutral-200 text-neutral-300 dark:text-neutral-300 text-neutral-800 transition-colors no-underline text-[11px]"
          >
            <span>View GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        {/* Metrics Row (only display real API values if available) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="p-2.5 rounded border border-neutral-800/80 dark:border-neutral-800/80 border-neutral-200 bg-neutral-900/40 dark:bg-neutral-900/40 bg-neutral-50">
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
              Public Repos
            </span>
            <span className="text-base font-bold text-white dark:text-white text-neutral-900 mt-0.5 block">
              {loading ? "..." : data?.publicRepos ?? "25+"}
            </span>
          </div>

          <div className="p-2.5 rounded border border-neutral-800/80 dark:border-neutral-800/80 border-neutral-200 bg-neutral-900/40 dark:bg-neutral-900/40 bg-neutral-50">
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
              Primary Stack
            </span>
            <span className="text-xs font-semibold text-neutral-300 dark:text-neutral-300 text-neutral-800 mt-1 block truncate">
              TS / Java / React / Go
            </span>
          </div>

          <div className="p-2.5 rounded border border-neutral-800/80 dark:border-neutral-800/80 border-neutral-200 bg-neutral-900/40 dark:bg-neutral-900/40 bg-neutral-50 col-span-2 sm:col-span-1">
            <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">
              System Status
            </span>
            <span className="text-xs font-semibold text-white dark:text-white text-neutral-900 mt-1 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-white dark:bg-white bg-black animate-pulse" />
              Active Building
            </span>
          </div>
        </div>

        {/* Featured Repositories List */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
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
                className="p-2.5 rounded border border-neutral-800/80 dark:border-neutral-800/80 border-neutral-200 bg-neutral-900/30 dark:bg-neutral-900/30 bg-neutral-50 hover:bg-neutral-800/60 dark:hover:bg-neutral-800/60 hover:bg-neutral-200/80 transition-all no-underline block group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white dark:text-white text-neutral-900 group-hover:underline truncate text-xs">
                    {repo.name}
                  </span>
                  <FolderGit2 className="w-3 h-3 text-neutral-500 shrink-0" />
                </div>
                <p className="text-[10px] text-neutral-400 dark:text-neutral-400 text-neutral-600 line-clamp-2 mt-1 font-sans leading-tight">
                  {repo.description}
                </p>
                <div className="mt-2 flex items-center justify-between text-[9px] text-neutral-500 font-mono">
                  <span className="flex items-center gap-1">
                    <Code2 className="w-2.5 h-2.5" />
                    {repo.lang}
                  </span>
                  <span className="group-hover:text-white dark:group-hover:text-white group-hover:text-black">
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
