"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { PROJECTS, getLiveProjectStats } from "@/content/projects";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ProjectPage() {
  const params = useParams();
  const project = PROJECTS.find((p) => p.slug === params.slug);
  const [liveStats, setLiveStats] = useState<{ stars: number; updated: string } | null>(null);

  // Load dynamic stars & update data at runtime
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
      <div className="py-20 text-center text-slate-400">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Button asChild className="mt-4">
          <Link href="/projects">Back to Projects</Link>
        </Button>
      </div>
    );
  }

  const stars = liveStats?.stars ?? project.githubStars ?? 0;
  const lastUpdated = liveStats?.updated ?? project.lastUpdated;

  // Mini System Architecture diagrams depending on project
  const renderArchitectureDiagram = () => {
    if (project.slug === "system-pulse") {
      return (
        <div className="flex flex-col md:flex-row items-center justify-around gap-6 p-8 bg-[#09071c]/60 border border-white/[0.05] rounded-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
          
          <div className="flex flex-col items-center bg-white/[0.02] border border-white/[0.08] p-4 rounded-xl z-10 w-40 text-center">
            <span className="text-[10px] text-primary uppercase font-bold tracking-wider">Collector</span>
            <span className="text-sm font-semibold text-white mt-1">Go Engine</span>
            <span className="text-[10px] text-slate-500 mt-0.5">gopsutil Daemon</span>
          </div>

          <div className="text-slate-600 flex flex-col items-center">
            <span className="text-[10px] text-accent font-semibold font-mono animate-pulse">WebSockets &rarr;</span>
          </div>

          <div className="flex flex-col items-center bg-white/[0.02] border border-primary/20 p-4 rounded-xl z-10 w-44 text-center relative shadow-[0_0_15px_rgba(139,92,246,0.15)]">
            <span className="text-[10px] text-purple-400 uppercase font-bold tracking-wider">Gateway API</span>
            <span className="text-sm font-semibold text-white mt-1">Fiber Router</span>
            <span className="text-[10px] text-slate-500 mt-0.5">JSON Payload Channel</span>
          </div>

          <div className="text-slate-600 flex flex-col items-center">
            <span className="text-[10px] text-accent font-semibold font-mono">Push Stream &rarr;</span>
          </div>

          <div className="flex flex-col items-center bg-white/[0.02] border border-white/[0.08] p-4 rounded-xl z-10 w-40 text-center">
            <span className="text-[10px] text-accent uppercase font-bold tracking-wider">Client Dashboard</span>
            <span className="text-sm font-semibold text-white mt-1">React UI</span>
            <span className="text-[10px] text-slate-500 mt-0.5">ApexCharts Render</span>
          </div>
        </div>
      );
    }

    // Default diagram
    return (
      <div className="flex flex-col md:flex-row items-center justify-around gap-6 p-8 bg-[#09071c]/60 border border-white/[0.05] rounded-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />
        
        <div className="flex flex-col items-center bg-white/[0.02] border border-white/[0.08] p-4 rounded-xl z-10 w-40 text-center">
          <span className="text-[10px] text-primary uppercase font-bold tracking-wider">User Input</span>
          <span className="text-sm font-semibold text-white mt-1">Client Browser</span>
          <span className="text-[10px] text-slate-500 mt-0.5">Gestures & Hover</span>
        </div>

        <div className="text-slate-600 flex flex-col items-center">
          <span className="text-[10px] text-accent font-semibold font-mono animate-pulse">Request Router &rarr;</span>
        </div>

        <div className="flex flex-col items-center bg-white/[0.02] border border-primary/20 p-4 rounded-xl z-10 w-44 text-center relative shadow-[0_0_15px_rgba(139,92,246,0.15)]">
          <span className="text-[10px] text-purple-400 uppercase font-bold tracking-wider">Application Router</span>
          <span className="text-sm font-semibold text-white mt-1">Next.js Edge</span>
          <span className="text-[10px] text-slate-500 mt-0.5">React Client Components</span>
        </div>

        <div className="text-slate-600 flex flex-col items-center">
          <span className="text-[10px] text-accent font-semibold font-mono">Render Stream &rarr;</span>
        </div>

        <div className="flex flex-col items-center bg-white/[0.02] border border-white/[0.08] p-4 rounded-xl z-10 w-40 text-center">
          <span className="text-[10px] text-accent uppercase font-bold tracking-wider">Graphics Pipeline</span>
          <span className="text-sm font-semibold text-white mt-1">HTML5 Canvas</span>
          <span className="text-[10px] text-slate-500 mt-0.5">Framer Motion Nodes</span>
        </div>
      </div>
    );
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Button variant="ghost" asChild className="mb-4 hover:text-primary transition-colors text-slate-400 group">
            <Link href="/projects" className="no-underline flex items-center">
              <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" /> 
              Back to Projects
            </Link>
          </Button>
        </motion.div>

        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          <div className="flex flex-wrap gap-2.5">
            <span className="bg-primary/20 border border-primary/30 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="bg-slate-900 border border-slate-700 text-slate-300 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              {project.year}
            </span>
            <span className="bg-slate-950 border border-white/[0.05] text-slate-400 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider animate-pulse">
              {project.status}
            </span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
            {project.title}
          </h1>
          <p className="text-xl text-slate-400 font-light leading-relaxed">{project.elevatorPitch}</p>
          
          <div className="flex flex-wrap gap-3 pt-2">
            {project.githubUrl && (
              <Button asChild size="lg" className="rounded-xl shadow-lg shadow-primary/20 neon-btn">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  View Source Code {liveStats && `(${liveStats.stars}★)`}
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant="outline" asChild size="lg" className="rounded-xl border-white/[0.08] hover:bg-white/[0.03]">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Launch Demo
                </a>
              </Button>
            )}
          </div>
        </motion.div>

        {/* Cover Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl overflow-hidden border border-white/[0.08] relative group"
        >
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-auto object-cover max-h-[480px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014] to-transparent pointer-events-none opacity-40" />
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.15)">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Role</span>
              <p className="text-base font-semibold text-white">{project.role}</p>
            </div>
          </SpotlightCard>
          <SpotlightCard spotlightColor="rgba(6, 182, 212, 0.15)">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Duration</span>
              <p className="text-base font-semibold text-white">{project.duration}</p>
            </div>
          </SpotlightCard>
          <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.15)">
            <div className="space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Last Updated</span>
              <p className="text-base font-semibold text-white">{lastUpdated}</p>
            </div>
          </SpotlightCard>
        </div>

        {/* Overview */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Project Overview
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed font-light">
            {project.description}
          </p>
        </section>

        {/* Stack */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Technologies Implemented
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="bg-white/[0.02] border border-white/[0.08] text-slate-300 px-4 py-2 rounded-xl text-sm font-medium hover:border-primary/45 transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Metrics & Stars */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Key System Metrics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.2)">
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">GitHub Stars</span>
                <p className="text-4xl font-extrabold text-white text-glow-cyan font-mono">{stars}</p>
              </div>
            </SpotlightCard>

            {project.metrics && project.metrics.map((metric, idx) => (
              <SpotlightCard key={idx} spotlightColor="rgba(6, 182, 212, 0.2)">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{metric.label}</span>
                  <p className="text-4xl font-extrabold text-white text-glow-cyan font-mono">{metric.value}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            System Architecture
          </h2>
          {renderArchitectureDiagram()}
        </section>

        {/* Core Case Studies */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Problem Statement
          </h2>
          <p className="text-slate-300 leading-relaxed font-light">
            Every product begins with a critical challenge. For {project.title}, the main bottleneck was to engineer a high-throughput framework that allows multiple sessions to interact concurrently without causing race conditions or rendering lag. The design utilizes a streamlined flow to maintain data integrity.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Key Insights & Outcomes
          </h2>
          <p className="text-slate-300 leading-relaxed font-light">
            Developing this system provided deep insights into reactive component cycles, socket connection life cycles, and optimal memory management on the web client. As a result, the application demonstrates robust responsiveness, fast initialization, and smooth scaling properties.
          </p>
        </section>
      </div>
    </div>
  );
}
