"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { RESUME_DATA } from "@/config/resumeData";
import { useResumeModal } from "@/components/ResumeContext";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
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
} from "lucide-react";

export function DeveloperProfileCard() {
  const [activeTab, setActiveTab] = useState<
    "overview" | "stack" | "achievements"
  >("overview");
  const { openResumeModal } = useResumeModal();
  const { personal } = RESUME_DATA;

  const stats = [
    { label: "Featured Projects", value: "3 Systems", icon: Code2 },
    { label: "GitHub Account", value: "@lelixn", icon: FolderGit2 },
    { label: "Coding Level", value: "3+ Years", icon: Briefcase },
    { label: "Internship", value: "Codsoft", icon: Award },
    { label: "Degree", value: "B.Tech CSE", icon: GraduationCap },
    { label: "Academic CGPA", value: "8.83", icon: Rocket },
  ];

  return (
    <SpotlightCard className="w-full p-6 sm:p-8 space-y-6">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-border">
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-border bg-secondary">
              <Image
                src="/pfp.png"
                alt={personal.name}
                fill
                priority
                sizes="(max-width: 640px) 64px, 80px"
                className="object-cover"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-primary border-2 border-background animate-pulse" />
          </div>

          {/* Profile Info */}
          <div className="space-y-1 font-mono">
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-foreground uppercase tracking-tight">
                {personal.name}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded border border-border bg-secondary text-muted-foreground font-bold">
                v3.0
              </span>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-muted-foreground">
              {personal.title}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 font-medium text-[11px] text-foreground">
                <Sparkles className="w-3 h-3 text-muted-foreground" /> Available for
                Opportunities
              </span>
              <span className="inline-flex items-center gap-1 text-[11px]">
                <MapPin className="w-3 h-3 text-muted-foreground" /> Bhubaneswar, India
              </span>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-2 self-end sm:self-center font-mono">
          <a
            href={personal.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-border bg-secondary text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors no-underline"
            title="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-border bg-secondary text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors no-underline"
            title="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="p-2 rounded-lg border border-border bg-secondary text-muted-foreground hover:text-foreground hover:border-primary/60 transition-colors no-underline"
            title="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Bio & Current Focus */}
      <div className="space-y-3 font-sans">
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
          {personal.shortSummary}
        </p>

        <div className="p-3.5 rounded-lg border border-border bg-secondary/60 text-xs space-y-1 font-mono">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
            Current Focus
          </span>
          <p className="text-foreground text-xs">
            Full Stack Web Systems (React, Spring Boot) & Native Mobile App
            Development
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1.5 border-b border-border pb-2 text-xs font-mono">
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
                ? "bg-primary text-primary-foreground font-bold"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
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
            className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="p-3 rounded-lg border border-border bg-secondary/40 flex flex-col items-center justify-center gap-1 text-center"
                >
                  <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {stat.label}
                  </span>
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
            className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono"
          >
            {[
              { name: "React", category: "Frontend" },
              { name: "React Native", category: "Mobile" },
              { name: "Angular", category: "Frontend" },
              { name: "Spring Boot", category: "Backend" },
              { name: "Node.js", category: "Backend" },
              { name: "MySQL", category: "Database" },
            ].map((tech) => (
              <div
                key={tech.name}
                className="p-2.5 rounded-lg border border-border bg-secondary/40 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-white flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">
                    {tech.name}
                  </p>
                  <p className="text-[9px] text-muted-foreground truncate">
                    {tech.category}
                  </p>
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
            className="space-y-2 text-xs font-mono"
          >
            {[
              {
                title: "B.Tech CSE @ CUTM",
                subtitle: "Academic Grade Point Average 8.83",
                icon: GraduationCap,
              },
              {
                title: "Web Developer Intern",
                subtitle: "Codsoft Remote Software Internship",
                icon: Briefcase,
              },
              {
                title: "ResourceFlow Platform",
                subtitle: "Angular + Java + Spring Boot Enterprise System",
                icon: Code2,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg border border-border bg-secondary/40 flex items-center gap-3"
                >
                  <div className="p-1.5 rounded border border-border bg-secondary text-foreground flex-shrink-0">
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-foreground text-xs truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Actions */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-border font-mono">
        <a
          href={personal.resumePdfPath}
          download="Lelien_Panda_Resume.pdf"
          className="px-3.5 py-2 rounded-lg border border-border bg-secondary hover:bg-secondary text-foreground text-xs font-bold flex items-center gap-2 transition-colors no-underline"
        >
          <Download className="w-3.5 h-3.5 text-muted-foreground" />
          <span>Download PDF</span>
        </a>

        <button
          onClick={openResumeModal}
          className="px-3.5 py-2 rounded-lg border border-primary bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
        >
          <span>View Resume Modal</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>
    </SpotlightCard>
  );
}
