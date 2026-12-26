"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { RESUME_DATA } from "@/config/resumeData";
import { PROJECTS } from "@/content/projects";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";

import { MagneticButton } from "@/components/reactbits/MagneticButton";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";

import { GithubWidget } from "@/components/GithubWidget";
import { ContactSection } from "@/components/ContactSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { AchievementTicker } from "@/components/AchievementTicker";
import { TerminalInteraction } from "@/components/TerminalInteraction";
import { HeroMotion } from "@/components/HeroMotion";
import { MuseCompanion } from "@/components/muse/MuseCompanion";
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

const AI_PROJECTS = [
  {
    icon: Brain,
    name: "GraphMind",
    subtitle: "Knowledge graph reasoning engine connecting code, docs and workflows",
    status: "Active Development",
  },
  {
    icon: Cpu,
    name: "DevMind AI",
    subtitle: "AI-powered developer assistant with contextual code intelligence",
    status: "In Progress",
  },
  {
    icon: Compass,
    name: "Navigate AI",
    subtitle: "Autonomous navigation and decision planning framework",
    status: "Exploring",
  },
];

const FLAGSHIP_PROJECTS = PROJECTS.slice(0, 3);

export default function Home() {
  const { personal, experience, education } = RESUME_DATA;

  return (
    <div className="py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 sm:space-y-16">
      {/* HERO */}
      <HeroMotion>
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start lg:items-stretch pt-2">
        {/* Left */}
        <div className="lg:col-span-6 flex flex-col lg:justify-between gap-6 relative z-10">
          <div className="space-y-6">
          <ScrollReveal direction="up" delay={0.05}>
            <div data-hero-gsap="eyebrow" className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary text-xs font-mono text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>AVAILABLE FOR FULL STACK &amp; SOFTWARE ROLES</span>
            </div>
          </ScrollReveal>

          <div className="space-y-2 font-mono">
            <ScrollReveal direction="up" delay={0.08}>
              <p className="text-xs text-muted-foreground">
                <span className="text-primary">lelien@developer</span>
                <span className="text-muted-foreground">:~$</span> whoami
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.12}>
              <h1 data-hero-gsap="identity" className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-none">
                LELIEN PANDA
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.16}>
              <h2 className="text-lg sm:text-xl font-bold text-muted-foreground">
                Full Stack Developer
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2}>
              <p className="text-sm text-muted-foreground font-sans leading-relaxed font-light">
                Building software, developer tools
                <br />
                and intelligent systems.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="up" delay={0.24}>
            <p className="text-sm text-foreground/90 font-sans leading-relaxed max-w-xl">
              Full Stack Developer working across modern web applications, backend engineering, mobile development and applied AI.
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.3}>
            <div data-hero-gsap="actions" className="flex flex-wrap items-center gap-3">
              <MagneticButton>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-mono font-bold hover:bg-accent/90 transition-all shadow-md no-underline"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-mono font-medium transition-all no-underline"
                >
                  <FileText className="w-4 h-4" />
                  <span>View Resume</span>
                </Link>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-muted-foreground hover:text-primary text-xs font-mono font-medium transition-all no-underline"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact Me</span>
                </a>
              </MagneticButton>
            </div>
          </ScrollReveal>
          </div>

          {/* MUSE — miniature 3D developer companion */}
          <ScrollReveal direction="up" delay={0.34}>
            <div className="pt-2 lg:pt-4">
              <MuseCompanion />
            </div>
          </ScrollReveal>
        </div>

        {/* Right: profile panel */}
        <div data-hero-gsap="panel" className="lg:col-span-6 w-full relative z-10 space-y-4">
          <ScrollReveal direction="up" delay={0.2}>
            <div className="rounded-xl border border-border bg-card p-5 sm:p-6 font-mono text-xs space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-[10px] uppercase tracking-widest text-primary">PROFILE.SYS</span>
                <span className="inline-flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  online
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border border-border bg-secondary flex-shrink-0">
                  <Image
                    src={PROFILE_CONFIG.profilePicture}
                    alt={PROFILE_CONFIG.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="text-[10px] text-muted-foreground">NAME</div>
                  <div className="text-sm font-bold text-foreground truncate">{PROFILE_CONFIG.name.toUpperCase()}</div>
                  <div className="text-[10px] text-muted-foreground">ROLE</div>
                  <div className="text-xs text-foreground">FULL STACK DEVELOPER</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="space-y-0.5">
                  <div className="text-muted-foreground">LOCATION</div>
                  <div className="text-foreground">BHUBANESWAR, INDIA</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-muted-foreground">STATUS</div>
                  <div className="text-primary">AVAILABLE FOR OPPORTUNITIES</div>
                </div>
              </div>

              <div className="border-t border-border pt-3 space-y-1.5">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Current Focus</div>
                <ul className="space-y-1 text-foreground">
                  <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-primary" /> Full Stack Systems</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-primary" /> AI Engineering</li>
                  <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-primary" /> Developer Tooling</li>
                </ul>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.28}>
            <TerminalInteraction />
          </ScrollReveal>
        </div>
      </section>
      </HeroMotion>

      {/* ACHIEVEMENT TICKER */}
      <ScrollReveal direction="up" delay={0}>
        <AchievementTicker />
      </ScrollReveal>

      {/* ABOUT */}
      <section id="about" className="relative space-y-4 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <span className="text-xs font-mono text-muted-foreground">01</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-foreground uppercase tracking-tight">About</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <SpotlightCard className="p-5 sm:p-6 space-y-4">
            <p className="text-sm text-foreground leading-relaxed font-sans font-light">
              I am a <strong className="text-foreground font-semibold">Full Stack Developer</strong> experienced
              in building scalable web and mobile software solutions using{" "}
              <strong className="text-foreground font-semibold">
                React, React Native, Angular, Spring Boot, Node.js
              </strong>
              , and <strong className="text-foreground font-semibold">MySQL</strong>.
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed font-sans">
              Currently pursuing my B.Tech in Computer Science and Engineering at Centurion University
              (CGPA 8.83). Focused on production-ready systems, RESTful API microservices, local-first
              mobile applications, and AI research.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border text-xs font-mono">
              <div>
                <span className="text-muted-foreground block">PRIMARY STACK</span>
                <span className="text-foreground font-semibold">React / Spring Boot</span>
              </div>
              <div>
                <span className="text-muted-foreground block">EDUCATION</span>
                <span className="text-foreground font-semibold">B.Tech CSE (8.83)</span>
              </div>
              <div>
                <span className="text-muted-foreground block">LOCATION</span>
                <span className="text-foreground font-semibold">India</span>
              </div>
              <div>
                <span className="text-muted-foreground block">SPECIALIZATION</span>
                <span className="text-foreground font-semibold">Full Stack &amp; AI</span>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className="relative space-y-4 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground">02</span>
              <h2 className="text-xl sm:text-2xl font-bold font-mono text-foreground uppercase tracking-tight">Featured Projects</h2>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors no-underline">
              <span>All Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {FLAGSHIP_PROJECTS.map((project, idx) => (
            <ScrollReveal key={project.id} direction="up" delay={0.08 * idx}>
              <SpotlightCard className="engineering-card h-full flex flex-col justify-between p-5 space-y-4 group border border-border bg-card hover:border-primary/40 transition-colors">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground px-2 py-0.5 rounded border border-border bg-secondary">
                      {project.category}
                    </span>
                    <FolderGit2 className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground font-mono tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">
                    {project.elevatorPitch}
                  </p>
                </div>
                <div className="space-y-3 pt-3 border-t border-border">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 text-[10px] font-mono rounded border border-border bg-secondary text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-secondary hover:border-primary/40 text-foreground transition-colors no-underline">
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-secondary hover:border-primary/40 text-foreground transition-colors no-underline">
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Details</span>
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* GITHUB ACTIVITY */}
      <section id="github" className="space-y-4 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <span className="text-xs font-mono text-muted-foreground">03</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-foreground uppercase tracking-tight">GitHub Activity</h2>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05}>
          <GithubWidget />
        </ScrollReveal>
      </section>

      {/* AI / ENGINEERING FOCUS */}
      <section id="focus" className="relative space-y-4 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <span className="text-xs font-mono text-muted-foreground">04</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-foreground uppercase tracking-tight">AI / Engineering Focus</h2>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {AI_PROJECTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.name} direction="up" delay={0.07 * idx}>
                <SpotlightCard className="engineering-card h-full p-5 space-y-3 border border-border bg-card hover:border-primary/40 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg border border-border bg-secondary">
                      <Icon className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <p className="text-sm font-bold text-foreground font-mono">{item.name}</p>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-sans leading-snug">{item.subtitle}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-primary">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      {item.status}
                    </span>
                  </div>
                </SpotlightCard>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* EXPERIENCE & ACHIEVEMENTS */}
      <section id="experience" className="space-y-4 scroll-mt-20">
        <ScrollReveal direction="up">
          <div className="flex items-center gap-3 border-b border-border pb-3">
            <span className="text-xs font-mono text-muted-foreground">05</span>
            <h2 className="text-xl sm:text-2xl font-bold font-mono text-foreground uppercase tracking-tight">Experience &amp; Achievements</h2>
          </div>
        </ScrollReveal>
        <div className="space-y-4">
          {experience.map((exp, idx) => (
            <ScrollReveal key={idx} direction="up" delay={0.08 * idx}>
              <SpotlightCard className="p-5 sm:p-6 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-3">
                  <div>
                    <h3 className="text-base font-bold text-foreground font-mono">
                      {exp.role} <span className="text-muted-foreground font-normal">@ {exp.company}</span>
                    </h3>
                    <span className="text-xs text-muted-foreground font-mono">{exp.location}</span>
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary text-xs font-mono text-foreground w-fit">
                    <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
                    <span>{exp.period}</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-foreground font-sans">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <span className="leading-relaxed text-xs">{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
        {/* Achievements ticker already above; education compact */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="space-y-3">
            {education.map((edu, idx) => (
              <SpotlightCard key={idx} className="p-5 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-foreground font-mono">{edu.degree}</h3>
                    <p className="text-xs text-muted-foreground font-mono">{edu.institution}</p>
                  </div>
                  <span className="text-xs font-bold text-foreground px-2.5 py-1 rounded border border-border bg-secondary w-fit">
                    CGPA: {edu.cgpa}
                  </span>
                </div>
                {edu.details && <p className="text-xs text-muted-foreground leading-relaxed font-sans">{edu.details}</p>}
              </SpotlightCard>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* CERTIFICATIONS */}
      <ScrollReveal direction="up" delay={0.05}>
        <CertificationsSection />
      </ScrollReveal>

      {/* CONTACT */}
      <ScrollReveal direction="up" delay={0.1}>
        <ContactSection />
      </ScrollReveal>
    </div>
  );
}
