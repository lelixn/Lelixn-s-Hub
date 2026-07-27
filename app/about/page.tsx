"use client";
import React from "react";
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";
import Link from "next/link";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 18 },
  },
};

// ----- DATA — update these freely -----

const CERTIFICATIONS = [
  {
    title: "Your Certification Title",
    issuer: "Issuing Organization",
    date: "Month Year",
    credentialId: "CERT-000000",
    color: "rgba(139, 92, 246, 0.2)",
  },
  {
    title: "Another Certification",
    issuer: "Issuing Organization",
    date: "Month Year",
    credentialId: "CERT-000001",
    color: "rgba(6, 182, 212, 0.2)",
  },
  {
    title: "Third Certification Here",
    issuer: "Issuing Organization",
    date: "Month Year",
    credentialId: "CERT-000002",
    color: "rgba(99, 102, 241, 0.2)",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Achievement One",
    description: "Describe what you accomplished, the impact it had, or why it matters. You can update this later.",
    metric: "— placeholder",
    color: "rgba(139, 92, 246, 0.15)",
  },
  {
    title: "Achievement Two",
    description: "Another accomplishment worth highlighting. Add numbers, results, or any context you would like to share.",
    metric: "— placeholder",
    color: "rgba(6, 182, 212, 0.15)",
  },
  {
    title: "Achievement Three",
    description: "Fill in your real achievements here. The more specific and quantified, the better impression it leaves.",
    metric: "— placeholder",
    color: "rgba(99, 102, 241, 0.15)",
  },
  {
    title: "Achievement Four",
    description: "Open-source contributions, hackathon wins, articles published — anything that showcases impact.",
    metric: "— placeholder",
    color: "rgba(245, 158, 11, 0.15)",
  },
];

const VALUES = [
  {
    title: "Performance First",
    description: "Every millisecond matters. I optimise for speed, bundle size, and Core Web Vitals from day one.",
    iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
    colorClass: "text-violet-400",
    bgClass: "bg-violet-400/10 border-violet-400/20",
  },
  {
    title: "Design Obsessed",
    description: "Great engineering is invisible. I care deeply about the pixels, the spacing, and the tiny details.",
    iconPath: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
    colorClass: "text-cyan-400",
    bgClass: "bg-cyan-400/10 border-cyan-400/20",
  },
  {
    title: "Ship, then Iterate",
    description: "Perfectionism is the enemy of done. I believe in shipping early, gathering signal, and improving fast.",
    iconPath: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12",
    colorClass: "text-emerald-400",
    bgClass: "bg-emerald-400/10 border-emerald-400/20",
  },
];

// ---------------------------------------

export default function AboutPage() {
  return (
    <div className="py-20 px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto space-y-28"
      >
        {/* Hero Header */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              The human behind the code
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none text-white">
              About{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-400 to-accent">
                me.
              </span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed font-light max-w-xl">
              I am a full-stack engineer who loves building products that sit at the intersection of{" "}
              <span className="text-white font-medium">beautiful design</span> and{" "}
              <span className="text-white font-medium">robust engineering</span>. When I am not pushing pixels, I am exploring new technologies, reading, or grinding on side projects.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all duration-200 no-underline"
              >
                Let us work together
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-300 text-sm font-semibold hover:bg-white/[0.05] hover:text-white transition-all duration-200 no-underline"
              >
                View experience
              </Link>
            </div>
          </div>

          {/* Right: Avatar card */}
          <div className="lg:col-span-5 flex justify-center">
            <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.25)" className="w-full max-w-sm">
              <div className="flex flex-col items-center gap-6 py-4">
                {/* Avatar */}
                <div className="relative group/avatar cursor-pointer">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-75 blur group-hover/avatar:opacity-100 transition duration-300 animate-pulse" />
                  <div className="relative w-28 h-28 rounded-full overflow-hidden shadow-2xl shadow-primary/40 ring-4 ring-primary/30 border border-white/10">
                    <Image
                      src="/pfp.png"
                      alt="Lelin Panda"
                      fill
                      priority
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover/avatar:scale-110"
                    />
                  </div>
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-400 border-[3px] border-[#0d0a21] animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                </div>

                <div className="text-center space-y-1">
                  <h2 className="text-xl font-bold text-white tracking-tight">Lelin Panda</h2>
                  <p className="text-sm text-slate-400 font-mono">Full-Stack Engineer</p>
                  <p className="text-xs text-slate-500 font-mono">@lelienpanda</p>
                </div>

                
                <div className="w-full grid grid-cols-3 gap-2">
                  {[
                    { value: "2", label: "Years" },
                    { value: "20+", label: "Projects" },
                    { value: "∞", label: "Cups of Coffee" },
                  ].map((s) => (
                    <div key={s.label} className="flex flex-col items-center justify-center rounded-lg bg-white/[0.03] border border-white/[0.05] py-3 gap-1">
                      <span className="text-white font-extrabold text-xl leading-none">{s.value}</span>
                      <span className="text-slate-600 text-[9px] uppercase tracking-widest font-semibold">{s.label}</span>
                    </div>
                  ))}
                </div>

                {/* Status */}
                <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for new projects
                </div>
              </div>
            </SpotlightCard>
          </div>
        </motion.div>

        {/* Personal Story */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">My Story</h2>
            <p className="text-slate-500 text-sm font-mono">// the longer version</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.15)">
              <div className="space-y-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white">The Beginning</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Update this with your origin story — how you got into tech, what sparked your interest in coding, your first project, or what drew you to engineering.
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(6, 182, 212, 0.15)">
              <div className="space-y-4">
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white">Where I Am Now</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Share what you are currently working on, what technologies excite you most, and what kind of problems you want to solve next.
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.15)">
              <div className="space-y-4">
                <div className="w-9 h-9 rounded-lg bg-indigo-400/10 border border-indigo-400/20 flex items-center justify-center text-indigo-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white">What I Love</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Beyond code — what are your hobbies, interests, and passions outside of work? This section humanises you and helps people connect with you personally.
                </p>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.15)">
              <div className="space-y-4">
                <div className="w-9 h-9 rounded-lg bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-white">Goals and Vision</h3>
                <p className="text-slate-400 text-sm leading-relaxed font-light">
                  Where do you want to be in 3 to 5 years? What kind of teams, products, or missions do you want to be part of? Share your ambitions.
                </p>
              </div>
            </SpotlightCard>
          </div>
        </motion.section>

        {/* Engineering Values */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Engineering Values</h2>
            <p className="text-slate-400 text-base font-light">Principles I bring to every project I touch.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((v, i) => (
              <SpotlightCard key={i} spotlightColor="rgba(139, 92, 246, 0.12)">
                <div className="space-y-4">
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0 ${v.bgClass} ${v.colorClass}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={v.iconPath} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-white">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">{v.description}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* Certifications */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Certifications</h2>
              <p className="text-slate-400 text-base font-light">Formal credentials and verified skills.</p>
            </div>
            <span className="text-[10px] font-mono text-slate-600 border border-white/[0.04] px-3 py-1.5 rounded-lg bg-white/[0.01]">
              {CERTIFICATIONS.length} credentials listed
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTIFICATIONS.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <SpotlightCard spotlightColor={cert.color} className="h-full">
                  <div className="flex flex-col gap-4 h-full">
                    {/* Icon + title */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary flex-shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-bold text-white leading-tight">{cert.title}</h3>
                        <p className="text-xs text-primary font-semibold mt-0.5">{cert.issuer}</p>
                      </div>
                    </div>

                    <div className="h-px w-full bg-white/[0.05]" />

                    <div className="space-y-1.5 flex-1">
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-slate-600 font-medium">Issued</span>
                        <span className="text-slate-400 font-mono">{cert.date}</span>
                      </div>
                      <div className="flex justify-between items-center text-[11px]">
                        <span className="text-slate-600 font-medium">Credential ID</span>
                        <span className="text-slate-400 font-mono truncate ml-2">{cert.credentialId}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-semibold">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Verified
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Achievements */}
        <motion.section variants={itemVariants} className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Achievements</h2>
            <p className="text-slate-400 text-base font-light">Milestones, recognitions, and moments that defined the journey.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ACHIEVEMENTS.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
              >
                <SpotlightCard spotlightColor={a.color} className="h-full">
                  <div className="flex gap-4 items-start h-full">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.03] border border-white/[0.06] flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-extrabold text-slate-500 font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="space-y-2 flex-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-base font-bold text-white">{a.title}</h3>
                        <span className="text-[10px] font-mono text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                          {a.metric}
                        </span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed font-light">{a.description}</p>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Banner */}
        <motion.section variants={itemVariants}>
          <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.25)">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 py-2">
              <div className="space-y-2 text-center md:text-left">
                <h2 className="text-2xl font-extrabold text-white tracking-tight">
                  Interested in working together?
                </h2>
                <p className="text-slate-400 font-light text-sm">
                  I am open to freelance projects, full-time roles, and interesting collaborations.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all duration-200 no-underline"
                >
                  Get in touch
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-slate-300 text-sm font-semibold hover:bg-white/[0.05] hover:text-white transition-all duration-200 no-underline"
                >
                  See my work
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </motion.section>

      </motion.div>
    </div>
  );
}
