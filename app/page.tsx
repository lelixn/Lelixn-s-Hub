"use client";

import React from "react";
import Link from "next/link";
import { RESUME_DATA } from "@/config/resumeData";
import { PROJECTS } from "@/content/projects";
import { SplitText } from "@/components/reactbits/SplitText";
import { MagneticButton } from "@/components/reactbits/MagneticButton";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { DeveloperProfileCard } from "@/components/DeveloperProfileCard";
import { GithubWidget } from "@/components/GithubWidget";
import { AchievementTicker } from "@/components/AchievementTicker";
import { EngineeringGraph } from "@/components/EngineeringGraph";
import { GithubIcon } from "@/components/icons";
import {
  FileText,
  Mail,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  FolderGit2,
  Brain,
  Cpu,
  Workflow,
  Compass,
} from "lucide-react";

// AI Research focus items with progress
const AI_FOCUS = [
  {
    icon: Brain,
    name: "AI Research",
    subtitle: "Exploring LLMs, RAG systems, and applied ML pipelines",
    progress: 80,
    badge: "Active",
  },
  {
    icon: Workflow,
    name: "GraphMind",
    subtitle: "Knowledge graph reasoning engine for developer workflows",
    progress: 60,
    badge: "In Progress",
  },
  {
    icon: Cpu,
    name: "DevMind AI",
    subtitle: "AI-powered developer assistant with contextual code intelligence",
    progress: 70,
    badge: "In Progress",
  },
  {
    icon: Compass,
    name: "Navigate AI",
    subtitle: "Autonomous navigation and decision planning framework",
    progress: 40,
    badge: "Exploring",
  },
];

// Show only flagship projects on home (max 4)
const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.id !== undefined).slice(0, 4);

export default function Home() {
  const { personal, experience, education } = RESUME_DATA;

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-16">

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2">

        {/* Left: Hero Introduction */}
        <div className="lg:col-span-6 space-y-7">
          <ScrollReveal direction="up" delay={0.05}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/80 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>AVAILABLE FOR FULL STACK &amp; SOFTWARE ROLES</span>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            <ScrollReveal direction="up" delay={0.1}>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 block font-semibold">
                Software Engineer / Developer Portfolio
              </span>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.15}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white font-mono uppercase leading-tight">
                <SplitText text={personal.name} delay={0.2} />
              </h1>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <h2 className="text-lg sm:text-xl font-bold text-neutral-300 font-mono">
                {personal.title}
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.25}>
              <p className="text-sm text-neutral-400 font-sans leading-relaxed font-light">
                {personal.shortSummary}
              </p>
            </ScrollReveal>
          </div>

          {/* Action Buttons */}
          <ScrollReveal direction="up" delay={0.35}>
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white text-black hover:bg-neutral-200 text-xs font-mono font-bold transition-all shadow-md no-underline"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 hover:border-neutral-700 text-white text-xs font-mono font-medium transition-all no-underline"
                >
                  <span>Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-neutral-400 hover:text-white text-xs font-mono font-medium transition-all no-underline"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact</span>
                </a>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>

        {/* Right: Developer Profile Card */}
        <div className="lg:col-span-6 w-full">
          <ScrollReveal direction="up" delay={0.2}>
            <DeveloperProfileCard />
          </ScrollReveal>
        </div>
      </section>

      {/* ── ACHIEVEMENT TICKER ───────────────────────────────────── */}
      <ScrollReveal direction="up" delay={0}>
        <AchievementTicker />
      </ScrollReveal>

      {/* ── CURRENT FOCUS / AI RESEARCH ──────────────────────────── */}
      <section id="focus" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">01</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase tracking-tight">
              Current Focus
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {AI_FOCUS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.name} direction="up" delay={0.07 * idx}>
                <SpotlightCard className="p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg border border-neutral-800 bg-neutral-900">
                        <Icon className="w-3.5 h-3.5 text-neutral-300" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white font-mono">{item.name}</p>
                        <p className="text-[11px] text-neutral-400 font-sans leading-snug mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-400 whitespace-nowrap">
                      {item.badge}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="space-y-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-neutral-500">
                      <span>Progress</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div className="w-full h-1 rounded-full bg-neutral-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-white transition-all duration-1000"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── FLAGSHIP PROJECTS ────────────────────────────────────── */}
      <section id="projects" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-neutral-500">02</span>
              <h2 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase tracking-tight">
                Flagship Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors no-underline"
            >
              <span>All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.id} direction="up" delay={0.08 * idx}>
              <SpotlightCard className="h-full flex flex-col justify-between p-5 space-y-4 group">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900">
                      {project.category}
                    </span>
                    <FolderGit2 className="w-4 h-4 text-neutral-600 group-hover:text-neutral-300 transition-colors" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-mono tracking-tight group-hover:underline">
                    <DecryptedText text={project.title} animateOnHover={true} />
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
                    {project.elevatorPitch}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-neutral-800">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-mono rounded border border-neutral-800 bg-neutral-900 text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 text-[10px] font-mono rounded border border-neutral-800 bg-neutral-900 text-neutral-500">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 transition-colors no-underline"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 transition-colors no-underline"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>

        {/* View All CTA */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex justify-center pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 hover:border-neutral-700 text-neutral-200 text-xs font-mono font-medium transition-all no-underline"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* ── GITHUB SECTION ───────────────────────────────────────── */}
      <section id="github" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">03</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase tracking-tight">
              Open Source &amp; GitHub
            </h2>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05}>
          <GithubWidget />
        </ScrollReveal>
      </section>

      {/* ── ENGINEERING ECOSYSTEM (Force Graph) ──────────────────── */}
      <section id="ecosystem" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up" delay={0.05}>
          <EngineeringGraph />
        </ScrollReveal>
      </section>

      {/* ── WORK EXPERIENCE ──────────────────────────────────────── */}
      <section id="experience" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">04</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase tracking-tight">
              Work Experience
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {experience.map((exp, idx) => (
            <ScrollReveal key={idx} direction="up" delay={0.08 * idx}>
              <SpotlightCard className="p-5 sm:p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white font-mono">
                      {exp.role}{" "}
                      <span className="text-neutral-400 font-normal">@ {exp.company}</span>
                    </h3>
                    <span className="text-xs text-neutral-500 font-mono">{exp.location}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900 text-xs font-mono text-neutral-300 w-fit">
                    <Briefcase className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-neutral-300 font-sans">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
                      <span className="leading-relaxed text-xs">{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── EDUCATION ────────────────────────────────────────────── */}
      <section id="education" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">05</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase tracking-tight">
              Education
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {education.map((edu, idx) => (
            <ScrollReveal key={idx} direction="up" delay={0.08 * idx}>
              <SpotlightCard className="p-5 sm:p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-neutral-800 pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white font-mono">{edu.degree}</h3>
                    <p className="text-xs text-neutral-400 font-mono">{edu.institution}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 font-mono">
                    <span className="text-xs text-neutral-500">{edu.period}</span>
                    <span className="text-xs font-bold text-white px-2.5 py-0.5 rounded border border-neutral-800 bg-neutral-900 w-fit">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>
                {edu.details && (
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans">{edu.details}</p>
                )}
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── ABOUT (brief, at the bottom) ─────────────────────────── */}
      <section id="about" className="space-y-5 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">06</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-white uppercase tracking-tight">
              About
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <SpotlightCard className="p-5 sm:p-6 space-y-4">
            <p className="text-sm text-neutral-200 leading-relaxed font-sans font-light">
              I am a <strong className="text-white font-semibold">Full Stack Developer</strong> experienced
              in building scalable web and mobile software solutions using{" "}
              <strong className="text-white font-semibold">
                React, React Native, Angular, Spring Boot, Node.js
              </strong>
              , and <strong className="text-white font-semibold">MySQL</strong>.
            </p>
            <p className="text-xs text-neutral-400 leading-relaxed font-sans">
              Currently pursuing my B.Tech in Computer Science and Engineering at Centurion University
              (CGPA 8.83). Focused on production-ready systems, RESTful API microservices, local-first
              mobile applications, and AI research.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-neutral-800 text-xs font-mono">
              <div>
                <span className="text-neutral-500 block">PRIMARY STACK</span>
                <span className="text-white font-semibold">React / Spring Boot</span>
              </div>
              <div>
                <span className="text-neutral-500 block">EDUCATION</span>
                <span className="text-white font-semibold">B.Tech CSE (8.83)</span>
              </div>
              <div>
                <span className="text-neutral-500 block">LOCATION</span>
                <span className="text-white font-semibold">India</span>
              </div>
              <div>
                <span className="text-neutral-500 block">SPECIALIZATION</span>
                <span className="text-white font-semibold">Full Stack &amp; AI</span>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </section>

    </div>
  );
}
