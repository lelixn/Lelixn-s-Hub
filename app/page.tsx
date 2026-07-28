"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { motion } from "framer-motion";
import { PROJECTS } from "@/content/projects";
import { BLOG_POSTS } from "@/content/blog";
import { DeveloperProfileCard } from "@/components/DeveloperProfileCard";
import { AboutSection } from "@/components/AboutSection";
import { ResumeCardPreview } from "@/components/ResumeCardPreview";
import { ResumeExplorer } from "@/components/resume/ResumeExplorer";
import { DEVELOPER_CONFIG } from "@/config/developer";
import { FileText, ArrowRight, Mail } from "lucide-react";

// Reliable SVG Icons
const GithubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.4 1.4 0 1 0 1.4 1.4 1.4 1.4 0 0 0-1.4-1.4z" />
  </svg>
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto space-y-28 md:space-y-36"
      >
        {/* NEW HERO SECTION: Clean 2-Column Layout */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Professional Introduction */}
          <div className="lg:col-span-6 space-y-6">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-medium tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for Opportunities
            </div>
            
            <div className="space-y-2">
              <span className="text-sm font-mono text-slate-400 uppercase tracking-widest block font-medium">
                Hello, I'm
              </span>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                {DEVELOPER_CONFIG.name}
              </h1>
              <p className="text-xl sm:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-300 to-accent">
                {DEVELOPER_CONFIG.role}
              </p>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-slate-200 tracking-tight leading-snug font-sans">
              Building high-performance web applications and scalable backend systems.
            </h2>
            
            <p className="text-base text-slate-400 leading-relaxed font-light">
              Software engineer focused on clean architecture, type safety, and modern user experiences. Experienced in React, TypeScript, Node.js, and Spring Boot API ecosystems.
            </p>
            
            {/* CTAs & Social Links */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  onClick={() => setIsResumeOpen(true)}
                  className="rounded-xl bg-gradient-to-r from-primary via-purple-600 to-accent text-white hover:opacity-95 transition-all duration-200 flex items-center gap-2 text-sm font-semibold shadow-lg shadow-primary/20 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Resume</span>
                </Button>

                <Button asChild size="lg" variant="outline" className="rounded-xl border-white/10 hover:bg-white/[0.05] text-slate-200">
                  <Link href="/projects" className="flex items-center gap-2 no-underline">
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </Link>
                </Button>

                <Button asChild size="lg" variant="ghost" className="rounded-xl text-slate-400 hover:text-white">
                  <Link href="/contact" className="no-underline">
                    Contact Me
                  </Link>
                </Button>
              </div>

              {/* Social Link Chips */}
              <div className="flex items-center gap-3 pt-2 text-xs text-slate-400">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">Connect:</span>
                <a
                  href={DEVELOPER_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-white transition-colors no-underline"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <span>•</span>
                <a
                  href={DEVELOPER_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-white transition-colors no-underline"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <span>•</span>
                <a
                  href={`mailto:${DEVELOPER_CONFIG.email}`}
                  className="flex items-center gap-1.5 hover:text-white transition-colors no-underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Developer Profile Card */}
          <div className="lg:col-span-6 w-full">
            <DeveloperProfileCard onOpenResume={() => setIsResumeOpen(true)} />
          </div>
        </motion.section>

        {/* EDITORIAL ABOUT SECTION (Immediately below Hero) */}
        <motion.section variants={itemVariants}>
          <AboutSection />
        </motion.section>

        {/* RESUME PREVIEW CARD SECTION */}
        <motion.section variants={itemVariants}>
          <ResumeCardPreview onOpenResume={() => setIsResumeOpen(true)} />
        </motion.section>

        {/* FEATURED PROJECTS SECTION */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="flex items-end justify-between border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Featured Work</h2>
              <p className="text-sm text-slate-400">Selected software engineering projects</p>
            </div>
            <Button variant="ghost" asChild className="hover:text-primary transition-colors text-xs font-semibold">
              <Link href="/projects" className="no-underline">View All Projects &rarr;</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project) => (
              <SpotlightCard
                key={project.id}
                spotlightColor="rgba(139, 92, 246, 0.12)"
                className="hover:scale-[1.005] transition-transform duration-300"
                innerClassName="p-0"
              >
                <Link href={`/projects/${project.slug}`} className="block h-full group/card no-underline text-foreground">
                  <div className="relative overflow-hidden h-60 w-full">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090619] via-[#090619]/40 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-primary/80 border border-primary/20 text-white text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="bg-slate-900/80 border border-slate-700 text-slate-300 text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-bold text-white group-hover/card:text-primary transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{project.elevatorPitch}</p>
                    
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="bg-white/[0.03] border border-white/[0.06] text-slate-400 text-[11px] px-2.5 py-1 rounded-md font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* TECHNICAL WRITING SECTION */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="flex items-end justify-between border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Technical Writing</h2>
              <p className="text-sm text-slate-400">Articles on frontend engineering & system architecture</p>
            </div>
            <Button variant="ghost" asChild className="hover:text-primary transition-colors text-xs font-semibold">
              <Link href="/blog" className="no-underline">All Articles &rarr;</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOG_POSTS.map((post) => (
              <SpotlightCard key={post.id} spotlightColor="rgba(6, 182, 212, 0.1)">
                <Link href={`/blog/${post.slug}`} className="block group/blog no-underline text-foreground space-y-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
                    <span className="font-semibold text-primary">{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover/blog:text-primary transition-colors">{post.title}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light">{post.excerpt}</p>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

      </motion.div>

      {/* FULLSCREEN RESUME MODAL */}
      <ResumeExplorer isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
