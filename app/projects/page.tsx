"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, getLiveProjectStats } from "@/content/projects";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [liveStats, setLiveStats] = useState<Record<string, { stars: number; updated: string }>>({});

  // Dynamically load GitHub stars & update dates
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

  // Extract categories dynamically
  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

  // Filter projects based on query and category
  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.elevatorPitch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Engineered Projects
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl font-light">
              A curated list of applications, systems design, and tools built with strict code quality.
            </p>
          </div>

          {/* Retro Status Strip */}
          <div className="flex flex-wrap items-center gap-6 text-[10px] text-slate-500 font-mono border border-white/[0.04] bg-white/[0.01] p-3.5 rounded-xl max-w-2xl">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              GitHub Sync: Connected
            </span>
            <span>•</span>
            <span className="text-primary">Repos: 4 Loaded</span>
            <span>•</span>
            <span className="text-accent">Buffer Offset: 0xF3C0A</span>
            <span>•</span>
            <span className="text-yellow-500/80">Revalidate: 3600s</span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/[0.01] border border-white/[0.05] p-4 rounded-2xl backdrop-blur-md">
          {/* Categories Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-lg uppercase tracking-wider transition-all duration-300 ${
                  selectedCategory === category
                    ? "text-white bg-primary"
                    : "text-slate-400 bg-white/[0.02] border border-white/[0.05] hover:text-white hover:bg-white/[0.05]"
                }`}
                style={{
                  boxShadow: selectedCategory === category ? "0 0 15px rgba(139, 92, 246, 0.3)" : "none",
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:max-w-xs">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search projects or stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white/[0.02] text-white border border-white/[0.08] rounded-xl outline-none focus:border-primary/50 transition-colors"
            />
          </div>
        </div>

        {/* Grid List */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const stars = liveStats[project.slug]?.stars ?? project.githubStars ?? 0;
              const lastUpdated = liveStats[project.slug]?.updated ?? project.lastUpdated;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 18 }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(139, 92, 246, 0.2)"
                    className="h-full flex flex-col hover:scale-[1.01] transition-transform duration-300"
                    innerClassName="p-0 flex flex-col justify-between h-full"
                  >
                    <Link href={`/projects/${project.slug}`} className="block h-full group no-underline text-foreground">
                      <div className="relative overflow-hidden h-64 w-full">
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a21] via-[#0d0a21]/50 to-transparent" />
                        
                        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                          <span className="bg-primary/80 border border-primary/20 text-white text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                            {project.category}
                          </span>
                          <span className="bg-slate-900/80 border border-slate-700 text-slate-300 text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                            {project.year}
                          </span>
                          <span className="bg-slate-950/80 border border-white/[0.05] text-slate-400 text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                            {project.status}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 space-y-4 flex-1">
                        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">{project.elevatorPitch}</p>
                        
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="bg-white/[0.03] border border-white/[0.05] text-slate-400 text-[11px] px-2.5 py-1 rounded-md font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 border-t border-white/[0.03]">
                          <span>{project.role}</span>
                          <span>•</span>
                          <span>{project.duration}</span>
                          <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {stars} stars
                          </span>
                        </div>
                      </div>
                    </Link>

                    {/* Card Actions */}
                    <div className="px-6 pb-6 pt-2 flex gap-3 z-20">
                      {project.githubUrl && (
                        <Button variant="outline" size="sm" asChild className="rounded-lg border-white/[0.08] hover:bg-white/[0.03] text-xs">
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            GitHub
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button size="sm" asChild className="rounded-lg text-xs neon-btn">
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-white/[0.01] border border-white/[0.05] rounded-2xl p-8">
            <p className="text-slate-400">No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
