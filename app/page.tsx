"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { motion } from "framer-motion";
import { PROJECTS } from "@/content/projects";
import { BLOG_POSTS } from "@/content/blog";
import { HeroTerminal } from "@/components/HeroTerminal";
import { ResumeExplorer } from "@/components/resume/ResumeExplorer";
import { FileText, User, Sparkles } from "lucide-react";

// Framer Motion variants for stagger load
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 18 },
  },
};

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const skillCategories = [
    {
      title: "Frontend Architecture",
      skills: [
        { name: "React / Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Framer Motion", level: 85 },
      ],
      color: "rgba(139, 92, 246, 0.15)", // purple
    },
    {
      title: "Backend & Systems",
      skills: [
        { name: "Node.js / Express", level: 85 },
        { name: "PostgreSQL / Prisma", level: 80 },
        { name: "REST / WebSockets", level: 90 },
        { name: "GraphQL", level: 75 },
      ],
      color: "rgba(6, 182, 212, 0.15)", // cyan
    },
    {
      title: "DevOps & Tooling",
      skills: [
        { name: "Git / GitHub Actions", level: 88 },
        { name: "Docker", level: 70 },
        { name: "Vercel / AWS", level: 85 },
        { name: "Linux / Shell", level: 75 },
      ],
      color: "rgba(99, 102, 241, 0.15)", // indigo
    },
  ];

  return (
    <div className="py-20 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto space-y-32"
      >
        {/* Hero Section */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column (Text Content) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wider uppercase backdrop-blur-md animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Available for New Initiatives
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-white">
              Crafting code
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-accent text-glow-purple">
                engineered to last.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
              I build scalable, high-performance web systems utilizing React, TypeScript, and modern node workflows with an emphasis on visual aesthetics, accessibility, and robust architectures.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => setIsResumeOpen(true)}
                className="rounded-xl shadow-lg shadow-primary/25 bg-gradient-to-r from-primary via-purple-600 to-accent text-white hover:opacity-95 transition-all duration-300 flex items-center gap-2 text-sm font-semibold neon-btn"
              >
                <User className="w-4 h-4" />
                <span>Open Developer Profile</span>
              </Button>

              <Button asChild size="lg" variant="outline" className="rounded-xl border-white/[0.08] hover:bg-white/[0.03]">
                <Link href="/projects">
                  Explore Work
                </Link>
              </Button>

              <Button variant="ghost" asChild size="lg" className="rounded-xl text-slate-400 hover:text-white">
                <Link href="/contact">
                  Initiate Project
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Column (Developer Gadget / Terminal) */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <HeroTerminal />
          </div>
        </motion.div>

        {/* Featured Projects Section */}
        <motion.section variants={itemVariants} className="space-y-10">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Featured Projects</h2>
              <p className="text-slate-400">A handpicked selection of my engineering work</p>
            </div>
            <Button variant="ghost" asChild className="hover:text-primary transition-colors">
              <Link href="/projects">All Projects &rarr;</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <SpotlightCard
                key={project.id}
                spotlightColor="rgba(139, 92, 246, 0.2)"
                className="hover:scale-[1.01] transition-transform duration-300"
                innerClassName="p-0"
              >
                <Link href={`/projects/${project.slug}`} className="block h-full group/card no-underline text-foreground">
                  <div className="relative overflow-hidden h-64 w-full">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a21] via-[#0d0a21]/50 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                      <span className="bg-primary/80 border border-primary/20 text-white text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                        {project.category}
                      </span>
                      <span className="bg-slate-900/80 border border-slate-700 text-slate-300 text-[10px] px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold group-hover/card:text-primary transition-colors">{project.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{project.elevatorPitch}</p>
                    
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="bg-white/[0.03] border border-white/[0.05] text-slate-400 text-[11px] px-2.5 py-1 rounded-md font-medium"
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

        {/* Interactive Skills Deck Section */}
        <motion.section variants={itemVariants} className="space-y-10">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Capabilities Dashboard</h2>
            <p className="text-slate-400">My technical specialties and production tools</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => (
              <SpotlightCard key={idx} spotlightColor={cat.color}>
                <div className="space-y-6">
                  <h3 className="text-xl font-bold tracking-tight border-b border-white/[0.05] pb-3 text-white">
                    {cat.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                          <span className="text-slate-500 font-mono">{skill.level}%</span>
                        </div>
                        {/* Futuristic glowing progress bar */}
                        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/[0.03]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: sIdx * 0.1, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            style={{
                              boxShadow: idx === 0 ? "0 0 8px rgba(139, 92, 246, 0.5)" : "0 0 8px rgba(6, 182, 212, 0.5)",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* Engineering Philosophy Section */}
        <motion.section variants={itemVariants} className="space-y-10">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Engineering Philosophy</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Optimized Architectures",
                description: "Creating performant systems from the baseline. Prioritizing bundle sizing, code-splitting, and query caching logic to maximize speed and responsiveness.",
                glowColor: "rgba(139, 92, 246, 0.15)",
                iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
              },
              {
                title: "Universal Design",
                description: "Ensuring products are usable by everyone. Building layouts adhering to WAI-ARIA guidelines, complete screen reader tags, and full keyboard navigation capabilities.",
                glowColor: "rgba(6, 182, 212, 0.15)",
                iconPath: "M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.5c0-.733.08-1.447.235-2.132m.49-1.206c.414-.182.86-.282 1.328-.282.5 0 .973.107 1.4.298m1.236 1.321A13.916 13.916 0 0115 11.5c0 2.22.616 4.3 1.698 6.07M2.25 18.003A13.997 13.997 0 0112 21.75c3.086 0 5.923-.998 8.23-2.695m-20.177-3.09C2.062 15.111 2 13.816 2 12.5C2 7.253 6.253 3 11.5 3c2.447 0 4.68.922 6.37 2.438m-.767 5.68a14.249 14.249 0 01.07 1.382c0 1.38-.2 2.7-.569 3.94m-1.536-1.536L19.5 19.5",
              },
              {
                title: "Adaptive Architecture",
                description: "Writing code structured for expansion. Creating clear separation of concerns, strict type safety, and clean documentation to ensure rapid team onboarding.",
                glowColor: "rgba(99, 102, 241, 0.15)",
                iconPath: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
              },
            ].map((item, index) => (
              <SpotlightCard key={index} spotlightColor={item.glowColor}>
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-primary">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.iconPath} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold tracking-tight text-white">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* Latest Writing Section */}
        <motion.section variants={itemVariants} className="space-y-10">
          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Technical Writing</h2>
              <p className="text-slate-400">Deep dives into frontend engineering and system designs</p>
            </div>
            <Button variant="ghost" asChild className="hover:text-primary transition-colors">
              <Link href="/blog">All Posts &rarr;</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <SpotlightCard key={post.id} spotlightColor="rgba(6, 182, 212, 0.15)">
                <Link href={`/blog/${post.slug}`} className="block group/blog no-underline text-foreground space-y-4 h-full flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="font-semibold text-primary">{post.category}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold group-hover/blog:text-primary transition-colors">{post.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{post.excerpt}</p>
                  </div>
                  
                  <div className="pt-4 flex items-center text-xs font-semibold text-primary group-hover/blog:translate-x-1.5 transition-transform duration-300">
                    Read Article &rarr;
                  </div>
                </Link>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* Bento Info Dashboard: About Mini + Focus + System Status */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* About Mini Bento Block */}
          <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.2)" className="md:col-span-1 row-span-2">
            <div className="flex flex-col h-full gap-5">
              {/* Avatar & Name */}
              <div className="flex items-center gap-3">
                <div className="relative flex-shrink-0 group/avatar">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden shadow-lg shadow-primary/30 ring-2 ring-primary/30 border border-white/10 transition-transform duration-300 group-hover/avatar:scale-105">
                    <Image
                      src="/pfp.png"
                      alt="Lelin Panda"
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-500 group-hover/avatar:scale-110"
                    />
                  </div>
                  {/* Online indicator */}
                  <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#0d0a21] animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-tight">Lelin Panda</p>
                  <p className="text-slate-500 text-xs font-mono tracking-wider">@lelienpanda</p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* Bio snippet */}
              <p className="text-slate-400 text-sm leading-relaxed font-light flex-1">
                Full-stack engineer who obsesses over <span className="text-primary font-medium">pixels and performance</span>. I craft interfaces that feel as good as they look — from design system tokens to database queries.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "3+", label: "Years" },
                  { value: "20+", label: "Projects" },
                  { value: "∞", label: "Coffee" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center justify-center rounded-lg bg-white/[0.03] border border-white/[0.05] py-2.5 px-1 gap-0.5"
                  >
                    <span className="text-white font-extrabold text-lg leading-none tracking-tight">{stat.value}</span>
                    <span className="text-slate-600 text-[10px] uppercase tracking-widest font-semibold">{stat.label}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {["React", "TypeScript", "Next.js", "Node.js", "Design Systems"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-2 py-0.5 rounded-full border border-primary/20 bg-primary/5 text-primary font-semibold tracking-wide"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* CTA */}
              <Link
                href="/about"
                className="group/about flex items-center justify-between text-xs font-semibold text-slate-400 hover:text-primary transition-colors duration-200 no-underline"
              >
                <span>Full story →</span>
                <span className="opacity-0 group-hover/about:opacity-100 translate-x-0 group-hover/about:translate-x-1 transition-all duration-200 text-primary">
                  About me
                </span>
              </Link>
            </div>
          </SpotlightCard>

          {/* Focus & R&D */}
          <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.15)" className="md:col-span-2">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <h3 className="text-lg font-bold tracking-tight text-white">Focus & R&D</h3>
              </div>
              <p className="text-slate-400 leading-relaxed font-light">
                Currently exploring compiler optimizations, high-performance canvas systems, and micro-frontend orchestrations. Testing advanced build workflows to bridge server render logic with rich local client-side interactivity.
              </p>
            </div>
          </SpotlightCard>

          {/* System Status */}
          <SpotlightCard spotlightColor="rgba(6, 182, 212, 0.15)" className="md:col-span-2">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-lg font-bold tracking-tight text-white">System Status</h3>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { label: "Framework", value: "NEXT.JS 14 / TS", color: "text-emerald-400" },
                  { label: "Animations", value: "FRAMER-MOTION 12", color: "text-cyan-400" },
                  { label: "Styling", value: "TAILWIND 3.4", color: "text-violet-400" },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3 space-y-1">
                    <p className="text-slate-600 text-[10px] uppercase tracking-widest font-semibold">{item.label}</p>
                    <p className={`${item.color} font-mono text-xs font-bold leading-tight`}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

        </motion.section>
      </motion.div>

      <ResumeExplorer isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
