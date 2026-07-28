"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { DEVELOPER_CONFIG } from "@/config/developer";
import {
  MapPin,
  Sparkles,
  Download,
  Mail,
  ExternalLink,
  Code2,
  Briefcase,
  Award,
  Rocket,
  FolderGit2,
  GraduationCap,
  Calendar,
  Layers,
} from "lucide-react";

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

interface DeveloperProfileCardProps {
  onOpenResume?: () => void;
}

export function DeveloperProfileCard({ onOpenResume }: DeveloperProfileCardProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "stack" | "achievements">("overview");

  const stats = [
    { label: "Projects", value: DEVELOPER_CONFIG.stats.projectsBuilt, icon: Code2, color: "text-purple-400" },
    { label: "Repositories", value: DEVELOPER_CONFIG.stats.githubRepositories, icon: FolderGit2, color: "text-sky-400" },
    { label: "Experience", value: DEVELOPER_CONFIG.stats.yearsCoding, icon: Briefcase, color: "text-emerald-400" },
    { label: "Certificates", value: DEVELOPER_CONFIG.stats.certificates, icon: Award, color: "text-amber-400" },
    { label: "Internships", value: DEVELOPER_CONFIG.stats.internships, icon: Calendar, color: "text-indigo-400" },
    { label: "Hackathons", value: DEVELOPER_CONFIG.stats.hackathons, icon: Rocket, color: "text-rose-400" },
  ];

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Lelien Resume.pdf";
    link.download = "Lelien_Panda_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full relative group"
    >
      {/* Outer subtle glow */}
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-b from-primary/20 via-purple-500/10 to-accent/20 opacity-40 blur-xl group-hover:opacity-60 transition-opacity duration-500 pointer-events-none" />

      <div className="relative rounded-3xl border border-white/10 bg-[#090619]/90 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl space-y-6">
        
        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-4">
            {/* Profile Picture */}
            <div className="relative flex-shrink-0 group/avatar">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-white/15 shadow-xl transition-transform duration-300 group-hover/avatar:scale-105">
                <Image
                  src={DEVELOPER_CONFIG.profilePicture}
                  alt={DEVELOPER_CONFIG.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 64px, 80px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#090619] shadow-sm" />
            </div>

            {/* Profile Details */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{DEVELOPER_CONFIG.name}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono font-medium">
                  {DEVELOPER_CONFIG.portfolioVersion}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-slate-300">
                {DEVELOPER_CONFIG.role}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1 text-emerald-400 font-medium text-[11px]">
                  <Sparkles className="w-3.5 h-3.5" /> {DEVELOPER_CONFIG.status}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-400 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" /> {DEVELOPER_CONFIG.location}
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            <a
              href={DEVELOPER_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={DEVELOPER_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${DEVELOPER_CONFIG.email}`}
              className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Short Bio & Focus */}
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
            Software engineer specializing in building modern web applications, distributed backend services, and scalable digital products with strict type safety and high performance.
          </p>

          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs space-y-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Current Focus
            </span>
            <p className="text-slate-300 font-light">
              {DEVELOPER_CONFIG.currentFocus}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] pb-2 text-xs">
          {[
            { id: "overview", label: "Stats Overview" },
            { id: "stack", label: "Core Stack" },
            { id: "achievements", label: "Highlights" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-white/[0.08] text-white border border-white/15"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-3 gap-2.5"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col items-center justify-center gap-1 text-center"
                  >
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                    <span className="text-base font-bold text-white tracking-tight">{stat.value}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{stat.label}</span>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "stack" && (
            <motion.div
              key="stack"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
            >
              {DEVELOPER_CONFIG.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-2"
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: tech.color }}
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{tech.name}</p>
                    <p className="text-[9px] text-slate-500 font-mono truncate">{tech.category}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "achievements" && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-2 text-xs"
            >
              {[
                { title: "Software Engineering Education", subtitle: "B.Tech Computer Science & Engineering", icon: GraduationCap },
                { title: "System Pulse Monitor", subtitle: "Go + WebSockets Realtime Performance Dashboard", icon: Code2 },
                { title: "Open Source & Hackathons", subtitle: "3+ Hackathon Projects & Active GitHub Repositories", icon: Rocket },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white/[0.04] text-primary flex-shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-white truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-400 truncate">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card Footer Actions */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08]">
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadResume}
              className="px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Download className="w-3.5 h-3.5 text-slate-400" />
              <span>Download Resume</span>
            </button>
          </div>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="px-3.5 py-2 rounded-xl bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <span>View Resume</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>
    </motion.div>
  );
}
