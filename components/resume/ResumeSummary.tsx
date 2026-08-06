"use client";

import React from "react";
import { ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";

export function ResumeSummary() {
  const techStack = ["React", "Next.js", "TypeScript", "Node.js", "Spring Boot", "Go", "PostgreSQL", "Docker"];

  return (
    <div className="flex flex-col justify-between h-full p-4.5 rounded-xl border border-border bg-card space-y-4 font-tech text-foreground">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-foreground" />
            <h4 className="text-sm font-bold text-foreground font-sans">{PROFILE_CONFIG.role}</h4>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold border border-border bg-muted text-emerald-600 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Open for Hire
          </span>
        </div>

        {/* Current Focus */}
        <div className="space-y-1">
          <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Current Focus</span>
          <p className="text-xs text-muted-foreground font-sans font-light leading-relaxed">
            {PROFILE_CONFIG.currentFocus}
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Tech Stack</span>
          <div className="flex flex-wrap gap-1">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] px-2 py-0.5 rounded border border-border bg-muted/40 text-foreground font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Core Competencies */}
        <div className="space-y-1.5">
          <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Core Specialties</span>
          <div className="grid grid-cols-2 gap-1.5">
            {PROFILE_CONFIG.skills.slice(0, 4).map((skill) => (
              <div key={skill} className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-sans font-light">
                <CheckCircle2 className="w-3 h-3 text-foreground flex-shrink-0" />
                <span className="truncate">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Meta Info */}
      <div className="pt-3 border-t border-border space-y-2">
        <div className="flex items-center justify-between text-xs">
          <a
            href={SOCIAL_CONFIG.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground no-underline transition-colors"
          >
            <span>GitHub (@{SOCIAL_CONFIG.github.username})</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href={SOCIAL_CONFIG.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground no-underline transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
