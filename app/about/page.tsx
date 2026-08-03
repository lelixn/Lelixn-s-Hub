"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";
import { RESUME_CONFIG } from "@/config/resume";
import { User, Compass, Target, ShieldCheck, Zap, Sparkles, Award, GraduationCap, Code2, ArrowRight } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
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

export default function AboutPage() {
  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto space-y-20 md:space-y-24"
      >
        {/* Hero Header */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border bg-muted text-muted-foreground text-xs font-tech">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
              <span>ABOUT {PROFILE_CONFIG.name.toUpperCase()}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-tight">
              Software Engineer & System Builder.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground font-sans font-light leading-relaxed max-w-xl">
              {PROFILE_CONFIG.shortSummary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2 font-tech">
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-lg border border-foreground bg-foreground text-background font-bold text-xs hover:opacity-90 transition-opacity no-underline"
              >
                Get In Touch
              </Link>
              <Link
                href="/projects"
                className="px-5 py-2.5 rounded-lg border border-border bg-muted/50 text-foreground font-bold text-xs hover:bg-muted transition-colors no-underline"
              >
                View Projects
              </Link>
            </div>
          </div>

          {/* Right Column: Profile Box */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-sm p-6 rounded-xl border border-border bg-card space-y-5">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="relative w-24 h-24 rounded-xl overflow-hidden border border-border">
                  <Image
                    src={PROFILE_CONFIG.profilePicture}
                    alt={PROFILE_CONFIG.name}
                    fill
                    priority
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <h2 className="text-lg font-bold text-foreground">{PROFILE_CONFIG.name}</h2>
                  <p className="text-xs font-semibold text-muted-foreground font-tech">{PROFILE_CONFIG.role}</p>
                  <p className="text-[11px] text-muted-foreground font-tech">@{SOCIAL_CONFIG.github.username}</p>
                </div>

                <div className="w-full grid grid-cols-2 gap-2 font-tech">
                  <div className="p-2.5 rounded border border-border bg-muted/30 flex flex-col items-center">
                    <span className="text-base font-bold text-foreground">{PROFILE_CONFIG.stats.yearsCoding}</span>
                    <span className="text-[9px] text-muted-foreground uppercase">Coding</span>
                  </div>
                  <div className="p-2.5 rounded border border-border bg-muted/30 flex flex-col items-center">
                    <span className="text-base font-bold text-foreground">{PROFILE_CONFIG.stats.projectsBuilt}</span>
                    <span className="text-[9px] text-muted-foreground uppercase">Built</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-tech">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>{PROFILE_CONFIG.status}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Engineering Philosophy */}
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight font-sans">Engineering Approach</h2>
            <p className="text-xs font-tech text-muted-foreground">Core technical values applied to every codebase</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl border border-border bg-card space-y-3">
              <div className="w-8 h-8 rounded border border-border bg-muted flex items-center justify-center text-foreground">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-foreground">Performance First</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">
                Every line of code matters. I build with optimal data structures, zero unnecessary dependencies, and fast initial load times.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-3">
              <div className="w-8 h-8 rounded border border-border bg-muted flex items-center justify-center text-foreground">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-foreground">Strict Type Safety</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">
                Catching bugs at compile time rather than runtime. Type safety provides confidence when refactoring and shipping features.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-3">
              <div className="w-8 h-8 rounded border border-border bg-muted flex items-center justify-center text-foreground">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-foreground">Maintainability</h3>
              <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">
                Code is read far more often than it is written. I prioritize clear variable names, clean folder structures, and concise documentation.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Education & Credentials */}
        <motion.section variants={itemVariants} className="space-y-6 font-tech">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight font-sans">Education & Credentials</h2>
            <p className="text-xs text-muted-foreground">Formal academic background and ongoing skill development</p>
          </div>

          <div className="p-6 rounded-xl border border-border bg-card space-y-4">
            {RESUME_CONFIG.education.map((edu, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border last:border-0 pb-4 last:pb-0">
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-foreground font-sans">{edu.degree}</h3>
                  <p className="text-xs text-muted-foreground">{edu.institution}</p>
                  <p className="text-xs text-muted-foreground font-sans font-light">{edu.details}</p>
                </div>
                <span className="text-xs font-bold text-foreground px-2.5 py-1 rounded border border-border bg-muted self-start sm:self-center">
                  {edu.year}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

      </motion.div>
    </div>
  );
}
