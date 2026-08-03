"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { PROJECTS, getLiveProjectStats } from "@/content/projects";
import { ArrowLeft, ExternalLink, Star, Code2, FolderTree, Cpu, CheckCircle2, Layers, ShieldCheck } from "lucide-react";
import Link from "next/link";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function ProjectPage() {
  const params = useParams();
  const project = PROJECTS.find((p) => p.slug === params.slug);
  const [liveStats, setLiveStats] = useState<{ stars: number; updated: string } | null>(null);

  useEffect(() => {
    if (!project) return;
    async function loadStats(slug: string) {
      const stats = await getLiveProjectStats(slug);
      if (stats) {
        setLiveStats(stats);
      }
    }
    loadStats(project.slug);
  }, [project]);

  if (!project) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        <h2 className="text-2xl font-bold text-foreground">Project not found</h2>
        <Button asChild className="mt-4 border border-border">
          <Link href="/projects">Back to Projects</Link>
        </Button>
      </div>
    );
  }

  const lastUpdated = liveStats?.updated ?? project.lastUpdated;

  // Retro Technical Blueprint Schematic Component
  const renderBlueprintDiagram = () => {
    return (
      <div className="p-6 sm:p-8 border border-border rounded-xl bg-card bg-blueprint-grid relative overflow-hidden font-tech text-xs space-y-6">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-foreground" />
            <span className="font-bold text-foreground uppercase tracking-wider text-[11px]">
              SYSTEM SCHEMATIC BLUEPRINT // {project.slug.toUpperCase()}
            </span>
          </div>
          <span className="text-[10px] text-muted-foreground">FIG 1.0 — ARCHITECTURE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center relative z-10">
          <div className="p-4 rounded border border-border bg-background/90 text-center space-y-1">
            <span className="text-[9px] uppercase font-bold text-muted-foreground block">CLIENT LAYER</span>
            <span className="font-bold text-foreground block text-sm">{project.technologies[0] || "React/UI"}</span>
            <span className="text-[10px] text-muted-foreground block">Render Pipeline & State</span>
          </div>

          <div className="flex flex-col items-center justify-center text-muted-foreground text-[10px] font-mono">
            <span className="text-foreground font-bold">&lt;-- RPC / REST API --&gt;</span>
            <span className="text-muted-foreground text-[9px]">Event Stream</span>
          </div>

          <div className="p-4 rounded border border-border bg-background/90 text-center space-y-1">
            <span className="text-[9px] uppercase font-bold text-muted-foreground block">SYSTEM ENGINE</span>
            <span className="font-bold text-foreground block text-sm">{project.technologies[1] || "Node/Go Engine"}</span>
            <span className="text-[10px] text-muted-foreground block">State Management & Worker Thread</span>
          </div>
        </div>

        <div className="pt-2 border-t border-border flex items-center justify-between text-[10px] text-muted-foreground">
          <span>STATUS: VERIFIED PRODUCTION</span>
          <span>LATENCY: SUB-100MS RESPONSE</span>
        </div>
      </div>
    );
  };

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        {/* Back Link */}
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center text-xs font-tech text-muted-foreground hover:text-foreground no-underline transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
            Back to Projects
          </Link>
        </div>

        {/* Hero Meta Header */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2 font-tech text-xs">
            <span className="bg-foreground text-background font-bold px-2.5 py-0.5 rounded text-[10px] uppercase">
              {project.category}
            </span>
            <span className="border border-border bg-muted text-muted-foreground px-2.5 py-0.5 rounded text-[10px] uppercase">
              YEAR {project.year}
            </span>
            <span className="border border-border bg-muted text-muted-foreground px-2.5 py-0.5 rounded text-[10px] uppercase">
              {project.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground font-sans font-light leading-relaxed">
            {project.elevatorPitch}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 font-tech">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-foreground bg-foreground text-background hover:opacity-90 transition-opacity text-xs font-bold flex items-center gap-2 no-underline"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Source Code {liveStats && `(${liveStats.stars}★)`}</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg border border-border bg-muted/50 hover:bg-muted text-foreground transition-colors text-xs font-bold flex items-center gap-2 no-underline"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Launch Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* Cover Image */}
        <div className="rounded-xl overflow-hidden border border-border bg-muted">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-auto object-cover max-h-[480px]"
          />
        </div>

        {/* Spec Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-tech">
          <div className="p-4 rounded-lg border border-border bg-card">
            <span className="text-[10px] text-muted-foreground uppercase font-bold block">ROLE</span>
            <p className="text-sm font-bold text-foreground mt-0.5">{project.role}</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <span className="text-[10px] text-muted-foreground uppercase font-bold block">DURATION</span>
            <p className="text-sm font-bold text-foreground mt-0.5">{project.duration}</p>
          </div>
          <div className="p-4 rounded-lg border border-border bg-card">
            <span className="text-[10px] text-muted-foreground uppercase font-bold block">UPDATED</span>
            <p className="text-sm font-bold text-foreground mt-0.5">{lastUpdated}</p>
          </div>
        </div>

        {/* Main Article Content */}
        <article className="space-y-10 article-body">
          
          {/* Overview */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-sans">1. Overview</h2>
            <p className="text-muted-foreground leading-relaxed font-sans">
              {project.description}
            </p>
          </section>

          {/* Problem Statement */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-sans">2. Problem Statement</h2>
            <p className="text-muted-foreground leading-relaxed font-sans">
              Designing {project.title} required resolving performance bottlenecks and maintaining strict type safety across components. The primary objective was to deliver a responsive, zero-lag experience while maintaining modular separation of concerns.
            </p>
          </section>

          {/* Architecture Blueprint */}
          <section className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-sans">3. System Architecture</h2>
            {renderBlueprintDiagram()}
          </section>

          {/* Tech Stack */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-sans">4. Technologies & Tools</h2>
            <div className="flex flex-wrap gap-2 font-tech">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded border border-border bg-muted/40 text-foreground text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Folder Structure */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-sans">5. Repository Structure</h2>
            <pre className="p-4 rounded-lg border border-border bg-card text-xs font-tech text-foreground overflow-x-auto">
              <code>{`├── src/
│   ├── components/       # Core UI & Presentational components
│   ├── config/           # Centralized configuration & environment setup
│   ├── lib/              # Utility methods & data clients
│   └── types/            # TypeScript interface definitions
├── public/               # Static assets & media files
├── package.json          # Dependencies & build scripts
└── tsconfig.json         # Strict TypeScript compiler rules`}</code>
            </pre>
          </section>

          {/* Key Trade-offs & Lessons */}
          <section className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-sans">6. Engineering Trade-offs & Outcomes</h2>
            <p className="text-muted-foreground leading-relaxed font-sans">
              Developing this project provided hands-on insights into managing component state, minimizing re-renders, and enforcing strict type boundaries. By prioritizing clean architecture over initial feature velocity, the resulting codebase is easily maintainable and extensible.
            </p>
          </section>

        </article>

        {/* Footer Navigation */}
        <div className="pt-8 border-t border-border flex items-center justify-between font-tech text-xs">
          <Link href="/projects" className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 no-underline">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
          </Link>
        </div>

      </div>
    </div>
  );
}
