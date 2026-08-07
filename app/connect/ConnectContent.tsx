"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";
import { RESUME_DATA } from "@/config/resumeData";
import {
  MapPin,
  Clock,
  Mail,
  FileText,
  Download,
  ArrowUpRight,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Code2,
  Zap,
  Trophy,
  Bike,
  Camera,
  Palette,
  BookOpen,
  Bot,
  Wrench,
  MessageCircle,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
};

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

const LeetCodeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15.5 4c-.6 0-1.2.3-1.6.8L7.4 12l6.5 7.2c.4.5 1 .8 1.6.8H20V4h-4.5z" />
    <path d="M5 12h6" />
  </svg>
);

const HackerRankIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="7" height="18" rx="1" />
    <rect x="14" y="3" width="7" height="18" rx="1" />
    <path d="M10 8h4" />
    <path d="M10 16h4" />
    <path d="M10 12h4" />
  </svg>
);

const CodeChefIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 12a6 6 0 0 1 6-6h3" />
    <path d="M18 12a6 6 0 0 1-6 6H9" />
    <circle cx="12" cy="12" r="2" />
    <path d="M15 6h3l-3 3" />
    <path d="M9 18H6l3-3" />
  </svg>
);

const DiscordIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

type IconComponent = React.ComponentType<{ className?: string }>;

interface DevPresenceItem {
  name: string;
  handle: string;
  description: string;
  url: string;
  action: string;
  icon: IconComponent;
  accent: string;
  download?: boolean;
}

const DEV_PRESENCE: DevPresenceItem[] = [
  {
    name: "GitHub",
    handle: `@${SOCIAL_CONFIG.github.username}`,
    description: "Open source projects, contributions, and engineering activity.",
    url: SOCIAL_CONFIG.github.url,
    action: "View Profile",
    icon: GithubIcon,
    accent: "border-neutral-700 hover:border-neutral-500",
  },
  {
    name: "LinkedIn",
    handle: SOCIAL_CONFIG.linkedin.username,
    description: "Professional network, experience history, and recommendations.",
    url: SOCIAL_CONFIG.linkedin.url,
    action: "Connect",
    icon: LinkedinIcon,
    accent: "border-neutral-700 hover:border-neutral-500",
  },
  {
    name: "Resume",
    handle: "PDF · Updated",
    description: "Full CV with education, experience, skills, and projects.",
    url: RESUME_DATA.personal.resumePdfPath,
    action: "Download",
    icon: FileText,
    accent: "border-neutral-700 hover:border-neutral-500",
    download: true,
  },
  {
    name: "Email",
    handle: SOCIAL_CONFIG.email,
    description: "Direct communication for opportunities and collaborations.",
    url: `mailto:${SOCIAL_CONFIG.email}`,
    action: "Send Email",
    icon: Mail,
    accent: "border-neutral-700 hover:border-neutral-500",
  },
  {
    name: "LeetCode",
    handle: "@lelixn",
    description: "Algorithmic problem solving and competitive coding practice.",
    url: "https://leetcode.com/lelixn",
    action: "View Profile",
    icon: LeetCodeIcon,
    accent: "border-neutral-700 hover:border-neutral-500",
  },
  {
    name: "HackerRank",
    handle: "@lelinpanda35",
    description: "Certifications and language proficiency assessments.",
    url: "https://hackerrank.com/profile/lelinpanda35",
    action: "View Profile",
    icon: HackerRankIcon,
    accent: "border-neutral-700 hover:border-neutral-500",
  },
  {
    name: "CodeChef",
    handle: "@lelixn",
    description: "Competitive programming contests and long challenges.",
    url: "https://www.codechef.com/users/lelixn",
    action: "View Profile",
    icon: CodeChefIcon,
    accent: "border-neutral-700 hover:border-neutral-500",
  },
];

interface AvailabilityItem {
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const AVAILABILITY: AvailabilityItem[] = [
  {
    label: "Full Time",
    description: "Permanent software engineering roles",
    icon: Briefcase,
  },
  {
    label: "Internship",
    description: "Summer or semester engineering internships",
    icon: GraduationCap,
  },
  {
    label: "Open Source",
    description: "Collaborations on developer tools and libraries",
    icon: Code2,
  },
  {
    label: "Freelance",
    description: "Contract work and product development",
    icon: Zap,
  },
  {
    label: "Hackathons",
    description: "Team-based rapid prototyping and building",
    icon: Trophy,
  },
];

interface BeyondItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const BEYOND_ENGINEERING: BeyondItem[] = [
  { label: "Motorcycling", icon: Bike },
  { label: "Photography", icon: Camera },
  { label: "Design", icon: Palette },
  { label: "Reading", icon: BookOpen },
  { label: "AI Research", icon: Bot },
  { label: "Developer Tooling", icon: Wrench },
];

export function ConnectContent() {
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat("en-US", options).format(new Date()));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-5xl mx-auto space-y-20 md:space-y-24"
      >
        <motion.section variants={itemVariants} className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-neutral-800 bg-neutral-900 text-neutral-400 text-[11px] font-mono uppercase tracking-[0.18em]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Connect</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
              Let&apos;s Build Something
              <br />
              <span className="text-neutral-400">Great Together.</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 font-sans font-light leading-relaxed max-w-2xl">
              Software engineer focused on clean architecture, type-safe systems, and high-performance
              web applications. Open to roles, projects, and meaningful collaborations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Availability</span>
              </div>
              <p className="text-sm font-bold text-white font-mono">Open for Opportunities</p>
            </div>

            <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                <MapPin className="w-3 h-3" />
                <span>Location</span>
              </div>
              <p className="text-sm font-bold text-white font-mono">India · Remote-Friendly</p>
            </div>

            <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 space-y-1.5">
              <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                <Clock className="w-3 h-3" />
                <span>Response Time</span>
              </div>
              <p className="text-sm font-bold text-white font-mono">
                {localTime ? `${localTime} · ` : ""}Within 24h
              </p>
            </div>
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">01</span>
            <h2 className="text-xl font-bold font-mono text-white uppercase tracking-tight">
              Developer Presence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DEV_PRESENCE.map((presence) => {
              const Icon = presence.icon;
              const linkProps = presence.download
                ? { download: "Lelien_Panda_Resume.pdf" }
                : { target: "_blank" as const, rel: "noopener noreferrer" as const };
              return (
                <a
                  key={presence.name}
                  href={presence.url}
                  {...linkProps}
                  className={`group p-5 rounded-xl border bg-neutral-950 space-y-4 transition-all duration-200 no-underline ${presence.accent}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="p-2 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400 transition-colors" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-sm font-bold text-white font-mono">{presence.name}</h3>
                      <span className="text-[10px] text-neutral-500 font-mono truncate">
                        {presence.handle}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
                      {presence.description}
                    </p>
                  </div>

                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-[11px] font-mono font-bold text-neutral-200 group-hover:bg-neutral-800 group-hover:text-white transition-colors">
                      {presence.action}
                      {presence.download ? <Download className="w-3 h-3" /> : null}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">02</span>
            <h2 className="text-xl font-bold font-mono text-white uppercase tracking-tight">
              Open To
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {AVAILABILITY.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 flex items-start gap-3 hover:border-neutral-700 transition-colors"
                >
                  <div className="p-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 flex-shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                      <p className="text-sm font-bold text-white font-mono">{item.label}</p>
                    </div>
                    <p className="text-[11px] text-neutral-500 leading-snug font-sans font-light">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">03</span>
            <h2 className="text-xl font-bold font-mono text-white uppercase tracking-tight">
              Developer Passport
            </h2>
          </div>

          <div className="relative p-6 sm:p-8 rounded-2xl border border-neutral-700 bg-gradient-to-br from-neutral-950 via-neutral-950 to-neutral-900 overflow-hidden">
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 flex lg:block justify-center">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-neutral-700 bg-neutral-900 flex-shrink-0">
                  <Image
                    src={PROFILE_CONFIG.profilePicture}
                    alt={PROFILE_CONFIG.name}
                    fill
                    priority
                    sizes="(max-width: 1024px) 128px, 128px"
                    className="object-cover"
                  />
                  <span className="absolute bottom-1.5 right-1.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-neutral-950 animate-pulse" />
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5 font-mono">
                <div className="space-y-1 text-center lg:text-left">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
                    {PROFILE_CONFIG.name}
                  </h3>
                  <p className="text-sm text-neutral-400 font-semibold">{PROFILE_CONFIG.role}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950/80 space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-neutral-500 block">
                      Country
                    </span>
                    <p className="text-xs font-bold text-white">🇮🇳 {SOCIAL_CONFIG.location}</p>
                  </div>
                  <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950/80 space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-neutral-500 block">
                      Primary Stack
                    </span>
                    <p className="text-xs font-bold text-white">TS · React · Node</p>
                  </div>
                  <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950/80 space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-neutral-500 block">
                      Years Learning
                    </span>
                    <p className="text-xs font-bold text-white">{PROFILE_CONFIG.stats.yearsCoding}</p>
                  </div>
                  <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-950/80 space-y-0.5">
                    <span className="text-[9px] uppercase tracking-wider text-neutral-500 block">
                      Status
                    </span>
                    <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Available
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-950/80 space-y-1.5">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
                    Current Mission
                  </span>
                  <p className="text-sm text-neutral-200 font-sans font-light leading-relaxed">
                    {PROFILE_CONFIG.currentMission.description}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-1">
                  <a
                    href={RESUME_DATA.personal.resumePdfPath}
                    download="Lelien_Panda_Resume.pdf"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors no-underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Resume</span>
                  </a>
                  <Link
                    href="/resume"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-100 text-xs font-bold hover:bg-neutral-800 transition-colors no-underline"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Full Resume</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="space-y-6">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">04</span>
            <h2 className="text-xl font-bold font-mono text-white uppercase tracking-tight">
              Beyond Engineering
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {BEYOND_ENGINEERING.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="p-4 rounded-xl border border-neutral-800 bg-neutral-950 flex flex-col items-center gap-2 text-center hover:border-neutral-700 hover:bg-neutral-900/40 transition-colors"
                >
                  <div className="p-2 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold text-neutral-300 font-mono">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section variants={itemVariants} className="pb-6">
          <div className="relative p-8 sm:p-12 rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden text-center">
            <div
              className="absolute inset-0 opacity-[0.035] pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
              aria-hidden="true"
            />

            <div className="relative space-y-5 max-w-2xl mx-auto">
              <MessageCircle className="w-8 h-8 text-neutral-500 mx-auto" />

              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Interested in working together?
                </h2>
                <p className="text-sm sm:text-base text-neutral-400 font-sans font-light">
                  Whether it&apos;s a role, a project, or an idea — let&apos;s connect and build
                  something worth building.
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-3 pt-3 font-mono">
                <a
                  href={`mailto:${SOCIAL_CONFIG.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors no-underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </a>
                <a
                  href={SOCIAL_CONFIG.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-100 text-xs font-bold hover:bg-neutral-800 transition-colors no-underline"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SOCIAL_CONFIG.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-100 text-xs font-bold hover:bg-neutral-800 transition-colors no-underline"
                >
                  <LinkedinIcon className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={RESUME_DATA.personal.resumePdfPath}
                  download="Lelien_Panda_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-700 bg-neutral-900 text-neutral-100 text-xs font-bold hover:bg-neutral-800 transition-colors no-underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}
