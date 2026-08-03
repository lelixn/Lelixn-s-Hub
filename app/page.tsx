"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { PROJECTS } from "@/content/projects";
import { BLOG_POSTS } from "@/content/blog";
import { DeveloperProfileCard } from "@/components/DeveloperProfileCard";
import { AboutSection } from "@/components/AboutSection";
import { ResumeCardPreview } from "@/components/ResumeCardPreview";
import { ResumeExplorer } from "@/components/resume/ResumeExplorer";
import { GithubWidget } from "@/components/GithubWidget";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";
import { FileText, ArrowRight, Mail, ExternalLink, Code2, Terminal } from "lucide-react";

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
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="py-10 md:py-16 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto space-y-20 md:space-y-28"
      >
        {/* HERO SECTION: Clean Swiss 2-Column Layout */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Technical Introduction */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border bg-muted/40 text-foreground text-xs font-tech">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {PROFILE_CONFIG.status}
            </div>
            
            <div className="space-y-1.5">
              <span className="text-xs font-tech text-muted-foreground uppercase tracking-widest block font-medium">
                Software Engineer
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
                {PROFILE_CONFIG.name}
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-muted-foreground font-tech">
                {PROFILE_CONFIG.role}
              </p>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight leading-snug font-sans">
              {PROFILE_CONFIG.headline}
            </h2>
            
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans font-light">
              {PROFILE_CONFIG.shortSummary}
            </p>
            
            {/* Primary Action Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  size="lg"
                  onClick={() => setIsResumeOpen(true)}
                  className="rounded-lg bg-foreground text-background hover:opacity-90 font-tech font-bold text-xs flex items-center gap-2 shadow-xs cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Open Resume</span>
                </Button>

                <Button asChild size="lg" variant="outline" className="rounded-lg border-border hover:bg-muted font-tech text-xs font-bold text-foreground">
                  <Link href="/projects" className="flex items-center gap-2 no-underline">
                    <span>View Projects</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                  </Link>
                </Button>

                <Button asChild size="lg" variant="ghost" className="rounded-lg text-muted-foreground hover:text-foreground font-tech text-xs">
                  <Link href="/contact" className="no-underline">
                    Contact
                  </Link>
                </Button>
              </div>

              {/* Social Link Chips */}
              <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground font-tech">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Connect:</span>
                <a
                  href={SOCIAL_CONFIG.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-foreground transition-colors no-underline"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-foreground" />
                  <span>GitHub</span>
                </a>
                <span>•</span>
                <a
                  href={SOCIAL_CONFIG.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-foreground transition-colors no-underline"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-foreground" />
                  <span>LinkedIn</span>
                </a>
                <span>•</span>
                <a
                  href={`mailto:${SOCIAL_CONFIG.email}`}
                  className="flex items-center gap-1.5 hover:text-foreground transition-colors no-underline"
                >
                  <Mail className="w-3.5 h-3.5 text-foreground" />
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

        {/* REAL GITHUB INTEGRATION WIDGET */}
        <motion.section variants={itemVariants}>
          <GithubWidget />
        </motion.section>

        {/* EDITORIAL ABOUT SECTION */}
        <motion.section variants={itemVariants}>
          <AboutSection />
        </motion.section>

        {/* RESUME PREVIEW CARD SECTION */}
        <motion.section variants={itemVariants}>
          <ResumeCardPreview onOpenResume={() => setIsResumeOpen(true)} />
        </motion.section>

        {/* FEATURED PROJECTS SECTION */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-end justify-between border-b border-border pb-3">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-foreground tracking-tight font-sans">Featured Work</h2>
              <p className="text-xs text-muted-foreground font-tech">Real software engineering projects with technical case studies</p>
            </div>
            <Button variant="ghost" asChild className="hover:text-foreground transition-colors text-xs font-tech font-bold">
              <Link href="/projects" className="no-underline">View All Projects &rarr;</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="rounded-xl border border-border bg-card hover:border-foreground/40 transition-all duration-200 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="relative overflow-hidden h-52 w-full border-b border-border bg-muted">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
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

                  <div className="p-5 space-y-2.5">
                    <h3 className="text-lg font-bold text-foreground tracking-tight group-hover:underline">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans font-light">
                      {project.elevatorPitch}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-2 font-tech">
                      {project.technologies.slice(0, 4).map((tech) => (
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

                <div className="p-5 pt-0 flex items-center justify-between border-t border-border mt-3 text-xs font-tech">
                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground flex items-center gap-1 no-underline"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Source</span>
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
                    className="text-foreground hover:underline font-bold flex items-center gap-1 no-underline"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* TECHNICAL WRITING SECTION */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-end justify-between border-b border-border pb-3">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-foreground tracking-tight font-sans">Engineering Notes</h2>
              <p className="text-xs text-muted-foreground font-tech">Articles on frontend systems & backend architecture</p>
            </div>
            <Button variant="ghost" asChild className="hover:text-foreground transition-colors text-xs font-tech font-bold">
              <Link href="/blog" className="no-underline">All Articles &rarr;</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="p-5 rounded-xl border border-border bg-card hover:border-foreground/40 transition-all duration-200">
                <Link href={`/blog/${post.slug}`} className="block no-underline space-y-2 group">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground font-tech">
                    <span className="font-bold text-foreground">{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-foreground group-hover:underline">{post.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">{post.excerpt}</p>
                </Link>
              </div>
            ))}
          </div>
        </motion.section>

      </motion.div>

      {/* FULLSCREEN RESUME MODAL */}
      <ResumeExplorer isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
