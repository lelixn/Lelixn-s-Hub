"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";
import { RESUME_CONFIG } from "@/config/resume";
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
    { label: "Projects", value: PROFILE_CONFIG.stats.projectsBuilt, icon: Code2 },
    { label: "Repositories", value: PROFILE_CONFIG.stats.githubRepositories, icon: FolderGit2 },
    { label: "Coding Time", value: PROFILE_CONFIG.stats.yearsCoding, icon: Briefcase },
    { label: "Certificates", value: PROFILE_CONFIG.stats.certificates, icon: Award },
    { label: "Education", value: "B.Tech CSE", icon: GraduationCap },
    { label: "Hackathons", value: PROFILE_CONFIG.stats.hackathons, icon: Rocket },
  ];

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = RESUME_CONFIG.pdfPath;
    link.download = RESUME_CONFIG.downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full relative"
    >
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-6">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-border">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-border">
                <Image
                  src={PROFILE_CONFIG.profilePicture}
                  alt={PROFILE_CONFIG.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 64px, 80px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-card" />
            </div>

            {/* Profile Info */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">{PROFILE_CONFIG.name}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded border border-border bg-muted text-muted-foreground font-tech">
                  {PROFILE_CONFIG.portfolioVersion}
                </span>
              </div>

              <p className="text-xs sm:text-sm font-semibold text-foreground/80">
                {PROFILE_CONFIG.role}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 font-medium text-[11px] text-emerald-600 dark:text-emerald-400 font-tech">
                  <Sparkles className="w-3 h-3" /> {PROFILE_CONFIG.status}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-tech">
                  <MapPin className="w-3 h-3 text-muted-foreground" /> {PROFILE_CONFIG.location}
                </span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2 self-end sm:self-center">
            <a
              href={SOCIAL_CONFIG.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border bg-muted/30 text-foreground hover:bg-muted transition-colors"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_CONFIG.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-border bg-muted/30 text-foreground hover:bg-muted transition-colors"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${SOCIAL_CONFIG.email}`}
              className="p-2 rounded-lg border border-border bg-muted/30 text-foreground hover:bg-muted transition-colors"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bio & Current Focus */}
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans">
            {PROFILE_CONFIG.shortSummary}
          </p>

          <div className="p-3 rounded-lg border border-border bg-muted/30 text-xs space-y-1">
            <span className="text-[10px] font-tech font-bold uppercase tracking-wider text-muted-foreground block">
              Current Focus
            </span>
            <p className="text-foreground font-tech text-xs">
              {PROFILE_CONFIG.currentFocus}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 border-b border-border pb-2 text-xs font-tech">
          {[
            { id: "overview", label: "Stats Overview" },
            { id: "stack", label: "Core Stack" },
            { id: "achievements", label: "Highlights" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? "bg-foreground text-background font-bold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-3 gap-2"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="p-3 rounded-lg border border-border bg-muted/20 flex flex-col items-center justify-center gap-1 text-center"
                  >
                    <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="text-xs font-bold font-tech text-foreground">{stat.value}</span>
                    <span className="text-[10px] text-muted-foreground">{stat.label}</span>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === "stack" && (
            <motion.div
              key="stack"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-tech"
            >
              {PROFILE_CONFIG.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="p-2 rounded-lg border border-border bg-muted/20 flex items-center gap-2"
                >
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0 bg-foreground/70"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-foreground truncate">{tech.name}</p>
                    <p className="text-[9px] text-muted-foreground truncate">{tech.category}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "achievements" && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="space-y-2 text-xs font-sans"
            >
              {[
                { title: "Software Engineering Education", subtitle: "B.Tech Computer Science & Engineering", icon: GraduationCap },
                { title: "System Pulse Monitor", subtitle: "Go + WebSockets Realtime Performance Dashboard", icon: Code2 },
                { title: "Open Source & Hackathons", subtitle: "3+ Hackathon Projects & Active GitHub Repositories", icon: Rocket },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="p-2.5 rounded-lg border border-border bg-muted/20 flex items-center gap-3">
                    <div className="p-1.5 rounded border border-border bg-card text-foreground flex-shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-foreground text-xs truncate">{item.title}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{item.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Actions */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border">
          <button
            onClick={handleDownloadResume}
            className="px-3 py-1.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-foreground text-xs font-tech font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-muted-foreground" />
            <span>Download PDF</span>
          </button>

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="px-3 py-1.5 rounded-lg border border-foreground bg-foreground text-background hover:opacity-90 text-xs font-tech font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span>View Resume Modal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

      </div>
    </motion.div>
  );
}
