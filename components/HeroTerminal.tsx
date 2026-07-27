"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  DEVELOPER_CONFIG,
} from "@/config/developer";
import {
  GitHub,
  Linkedin,
  MapPin,
  Sparkles,
  ExternalLink,
  Code2,
  Rocket,
  CheckCircle2,
  Terminal,
  Activity,
  Layers,
  Award,
  BookOpen,
  Calendar,
  Flame,
  Zap,
} from "lucide-react";

export function HeroTerminal() {
  const [activeTab, setActiveTab] = useState<"overview" | "stack" | "activity">("overview");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const statsList = [
    { label: "Projects Built", value: DEVELOPER_CONFIG.stats.projectsBuilt, icon: Code2, color: "text-purple-400" },
    { label: "GitHub Repos", value: DEVELOPER_CONFIG.stats.githubRepositories, icon: Github, color: "text-cyan-400" },
    { label: "Technologies", value: DEVELOPER_CONFIG.stats.technologies, icon: Layers, color: "text-emerald-400" },
    { label: "Certificates", value: DEVELOPER_CONFIG.stats.certificates, icon: Award, color: "text-amber-400" },
    { label: "Open Source", value: DEVELOPER_CONFIG.stats.openSourceContributions, icon: Zap, color: "text-pink-400" },
    { label: "Internships", value: DEVELOPER_CONFIG.stats.internships, icon: Calendar, color: "text-blue-400" },
    { label: "Hackathons", value: DEVELOPER_CONFIG.stats.hackathons, icon: Rocket, color: "text-violet-400" },
    { label: "Years Coding", value: DEVELOPER_CONFIG.stats.yearsCoding, icon: BookOpen, color: "text-indigo-400" },
    { label: "Coding Streak", value: DEVELOPER_CONFIG.stats.codingStreak, icon: Flame, color: "text-rose-400" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, type: "spring", stiffness: 90, damping: 15 }}
      className="w-full relative group"
    >
      {/* Background neon ambient glow */}
      <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-primary via-purple-600 to-accent opacity-25 blur-xl group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />

      {/* Profile Card Container */}
      <div
        className="relative rounded-3xl border border-white/[0.12] bg-[#080518]/85 backdrop-blur-2xl overflow-hidden shadow-2xl shadow-purple-950/40"
        style={{
          boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.08), 0 25px 50px -12px rgba(0, 0, 0, 0.7)",
        }}
      >
        {/* Card Header Bar */}
        <div className="flex items-center justify-between px-5 py-3 bg-black/40 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/70 border border-red-400/30" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70 border border-yellow-400/30" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/70 border border-emerald-400/30" />
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            <span className="font-semibold text-slate-300">DEVELOPER IDENTITY</span>
            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 text-[9px] font-bold">
              {DEVELOPER_CONFIG.portfolioVersion}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="hidden sm:inline">LIVE</span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-5">
          
          {/* TOP SECTION: Professional Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-4 relative">
              {/* Profile Picture with Next/Image, Glow & Hover Animation */}
              <div className="relative group/avatar flex-shrink-0 cursor-pointer">
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-primary to-accent opacity-75 blur group-hover/avatar:opacity-100 transition duration-300 animate-pulse" />
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-white/20 shadow-xl group-hover/avatar:scale-105 transition-transform duration-300">
                  <Image
                    src={DEVELOPER_CONFIG.profilePicture}
                    alt={DEVELOPER_CONFIG.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 64px, 80px"
                    className="object-cover transition-transform duration-500 group-hover/avatar:scale-110"
                  />
                </div>
                {/* Status Dot */}
                <span
                  className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#080518] shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse"
                  title={DEVELOPER_CONFIG.status}
                />
              </div>

              {/* Developer Details */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {DEVELOPER_CONFIG.name}
                  </h2>
                  <span className="text-xs text-slate-500 font-mono">{DEVELOPER_CONFIG.githubUsername}</span>
                </div>

                <p className="text-xs sm:text-sm font-semibold bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-300 to-accent">
                  {DEVELOPER_CONFIG.role}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                    <Sparkles className="w-3 h-3" /> {DEVELOPER_CONFIG.status}
                  </span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-slate-300">
                    <MapPin className="w-3 h-3 text-primary" /> {DEVELOPER_CONFIG.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 border-white/[0.06] pt-3 sm:pt-0">
              <a
                href={DEVELOPER_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={DEVELOPER_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all duration-200"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2 text-xs">
            <div className="flex items-center gap-1 sm:gap-2">
              {[
                { id: "overview", label: "Overview & Stats", icon: Activity },
                { id: "stack", label: "Live Tech Stack", icon: Code2 },
                { id: "activity", label: "Recent Activity", icon: Rocket },
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-primary/20 text-white border border-primary/30 shadow-md shadow-primary/10"
                        : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB CONTENTS */}
          <AnimatePresence mode="wait">
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* MIDDLE SECTION: Developer Quick Stats Grid */}
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                  {statsList.map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div
                        key={stat.label}
                        className="group/stat flex flex-col items-center justify-center p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-primary/30 hover:bg-white/[0.05] transition-all duration-200"
                      >
                        <div className="flex items-center gap-1 mb-1">
                          <Icon className={`w-3.5 h-3.5 ${stat.color} group-hover/stat:scale-110 transition-transform`} />
                          <span className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                            {stat.value}
                          </span>
                        </div>
                        <span className="text-[10px] sm:text-[11px] text-slate-400 font-medium text-center truncate w-full">
                          {stat.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* CURRENT MISSION CARD */}
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 via-purple-950/20 to-accent/10 border border-primary/20 relative overflow-hidden">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-primary/20 border border-primary/30 text-primary flex-shrink-0 mt-0.5">
                      <Rocket className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-purple-300 font-mono">
                        {DEVELOPER_CONFIG.currentMission.title}
                      </span>
                      <p className="text-xs text-slate-300 font-light leading-relaxed">
                        {DEVELOPER_CONFIG.currentMission.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "stack" && (
              <motion.div
                key="stack"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* LIVE TECH STACK CHIPS */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold uppercase tracking-wider text-[10px] font-mono text-slate-500">
                      Core Technology Stack
                    </span>
                    <span className="text-[10px] text-primary font-mono font-medium">12 Primary Tools</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {DEVELOPER_CONFIG.techStack.map((tech) => (
                      <div
                        key={tech.name}
                        onMouseEnter={() => setHoveredTech(tech.name)}
                        onMouseLeave={() => setHoveredTech(null)}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                          hoveredTech === tech.name
                            ? "bg-primary/20 border-primary/50 shadow-lg shadow-primary/20 scale-[1.02]"
                            : "bg-white/[0.02] border-white/[0.06] hover:border-white/20"
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0 shadow-sm"
                          style={{ backgroundColor: tech.color }}
                        />
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-bold text-white truncate">{tech.name}</span>
                          <span className="text-[9px] text-slate-500 font-mono">{tech.category}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-[11px] text-slate-400 flex items-center justify-between">
                  <span className="font-mono">Most Used Stack:</span>
                  <span className="font-bold text-primary font-mono">{DEVELOPER_CONFIG.stats.mostUsedStack}</span>
                </div>
              </motion.div>
            )}

            {activeTab === "activity" && (
              <motion.div
                key="activity"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* RECENT ACTIVITY TIMELINE */}
                <div className="space-y-3 relative pl-4 border-l border-white/10 ml-2 py-1">
                  {[
                    { label: "Recently Completed", text: DEVELOPER_CONFIG.recentActivity.recentlyCompleted, color: "bg-emerald-400" },
                    { label: "Currently Building", text: DEVELOPER_CONFIG.recentActivity.currentlyBuilding, color: "bg-primary" },
                    { label: "Currently Learning", text: DEVELOPER_CONFIG.recentActivity.currentlyLearning, color: "bg-cyan-400" },
                    { label: "Upcoming", text: DEVELOPER_CONFIG.recentActivity.upcoming, color: "bg-amber-400" },
                  ].map((item, idx) => (
                    <div key={idx} className="relative group/timeline">
                      <span
                        className={`absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full ${item.color} shadow-md ring-4 ring-[#080518]`}
                      />
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                          {item.label}
                        </span>
                        <p className="text-xs text-slate-300 font-light leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* FEATURED PROJECT CARD PREVIEW */}
          <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-between gap-3 group/fp hover:border-primary/30 transition-all duration-300">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                <img
                  src={DEVELOPER_CONFIG.featuredProject.coverImage}
                  alt={DEVELOPER_CONFIG.featuredProject.title}
                  className="w-full h-full object-cover group-hover/fp:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold text-primary uppercase">FEATURED PROJECT</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono">
                    {DEVELOPER_CONFIG.featuredProject.status}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white truncate">{DEVELOPER_CONFIG.featuredProject.title}</h4>
                <p className="text-[11px] text-slate-400 truncate">{DEVELOPER_CONFIG.featuredProject.elevatorPitch}</p>
              </div>
            </div>

            <Link
              href={`/projects/${DEVELOPER_CONFIG.featuredProject.slug}`}
              className="px-3 py-1.5 rounded-xl bg-primary/20 border border-primary/30 text-primary hover:text-white hover:bg-primary text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition-all duration-200 no-underline"
            >
              <span>Open</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
