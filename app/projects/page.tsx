"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, getLiveProjectStats } from "@/content/projects";
import { Star, ExternalLink, ArrowRight } from "lucide-react";

const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [liveStats, setLiveStats] = useState<Record<string, { stars: number; updated: string }>>({});

  useEffect(() => {
    async function loadStats() {
      const statsMap: Record<string, { stars: number; updated: string }> = {};
      for (const project of PROJECTS) {
        const stats = await getLiveProjectStats(project.slug);
        if (stats) {
          statsMap[project.slug] = stats;
        }
      }
      setLiveStats(statsMap);
    }
    loadStats();
  }, []);

  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.elevatorPitch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Engineered Projects
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl font-sans font-light">
              Curated software applications, developer tools, and systems built with clean type-safe architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground font-tech border border-border bg-muted/30 p-3 rounded-lg max-w-2xl">
            <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Real GitHub Projects
            </span>
            <span>•</span>
            <span>{PROJECTS.length} Recorded Systems</span>
            <span>•</span>
            <span>Zero Fake Stats</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border border-border bg-card p-3.5 rounded-xl shadow-xs font-tech">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground bg-muted/40 hover:text-foreground hover:bg-muted border border-border"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search projects or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-3 pr-4 py-1.5 text-xs bg-muted/40 text-foreground border border-border rounded-lg outline-none focus:border-foreground/50 transition-colors"
            />
          </div>
        </div>

        {/* Grid List */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const stars = liveStats[project.slug]?.stars ?? project.githubStars ?? 0;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="engineering-card rounded-xl border border-border bg-card hover:border-foreground/40 transition-all duration-200 overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative overflow-hidden h-56 w-full border-b border-border bg-muted">
                      <Image
                        src={project.coverImage}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-102"
                      />
                      <div className="absolute top-3 left-3 flex gap-2 font-tech">
                        <span className="bg-background/90 border border-border text-foreground text-[10px] px-2.5 py-0.5 rounded font-bold uppercase">
                          {project.category}
                        </span>
                        <span className="bg-background/90 border border-border text-muted-foreground text-[10px] px-2.5 py-0.5 rounded font-bold">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="text-xl font-bold text-foreground group-hover:underline">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans font-light">
                        {project.elevatorPitch}
                      </p>

                      <div className="flex flex-wrap gap-1 pt-1 font-tech">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="bg-muted/50 border border-border text-muted-foreground text-[10px] px-2 py-0.5 rounded font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-3 flex items-center justify-between border-t border-border mt-3 text-xs font-tech">
                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground flex items-center gap-1 no-underline"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code {stars > 0 && `(${stars}★)`}</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground flex items-center gap-1 no-underline"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Demo</span>
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="text-foreground font-bold hover:underline flex items-center gap-1 no-underline"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 border border-border bg-card rounded-xl p-8 text-muted-foreground font-sans">
            <p>No projects found matching criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
