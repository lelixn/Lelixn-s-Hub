"use client";

import React from "react";
import { motion } from "framer-motion";
import { DEVELOPER_CONFIG } from "@/config/developer";
import {
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  Calendar,
  GraduationCap,
  Briefcase,
  Code2,
  Sparkles,
} from "lucide-react";

interface ResumeCardPreviewProps {
  onOpenResume: () => void;
}

export function ResumeCardPreview({ onOpenResume }: ResumeCardPreviewProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Lelien Resume.pdf";
    link.download = "Lelien_Panda_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-slate-300 text-xs font-mono font-medium">
          <FileText className="w-3.5 h-3.5 text-primary" />
          <span>CURRICULUM VITAE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Official Resume Preview
        </h2>
        <p className="text-slate-400 font-light text-base max-w-2xl">
          An overview of my education, technical background, and project experience verified for Applicant Tracking Systems (ATS).
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="rounded-3xl border border-white/10 bg-[#09061a]/80 backdrop-blur-xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden"
      >
        {/* Subtle Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-purple-400 to-accent" />

        {/* Top Meta Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-primary/20 border border-primary/30 text-primary">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                {DEVELOPER_CONFIG.name} — Resume
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Lelien_Panda_Resume.pdf • Updated July 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-mono">
              <CheckCircle2 className="w-3.5 h-3.5" />
              ATS Optimized
            </span>
          </div>
        </div>

        {/* Resume Miniature Body Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Resume Thumbnail / Visual Box */}
          <div
            onClick={onOpenResume}
            className="md:col-span-4 relative group cursor-pointer rounded-2xl border border-white/10 bg-black/40 p-4 space-y-3 shadow-lg hover:border-primary/40 transition-all duration-300 overflow-hidden"
          >
            <div className="w-full h-56 rounded-xl bg-[#060312] border border-white/[0.06] p-4 flex flex-col justify-between text-[10px] text-slate-400 font-mono space-y-2 select-none relative">
              <div className="border-b border-white/10 pb-2 flex justify-between items-center">
                <span className="font-bold text-white text-xs">LELIN PANDA</span>
                <span className="text-primary text-[9px]">FULL STACK DEV</span>
              </div>
              <div className="space-y-1.5 opacity-75">
                <div className="h-1.5 bg-slate-700 rounded w-3/4" />
                <div className="h-1.5 bg-slate-800 rounded w-full" />
                <div className="h-1.5 bg-slate-800 rounded w-5/6" />
                <div className="h-1.5 bg-slate-800 rounded w-2/3" />
              </div>
              <div className="space-y-1 opacity-60">
                <div className="h-1 bg-slate-700 rounded w-1/2" />
                <div className="h-1 bg-slate-800 rounded w-4/5" />
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[8px] text-slate-500">
                <span>Page 1 of 1</span>
                <span>ATS Verified</span>
              </div>

              {/* Hover overlay with button */}
              <div className="absolute inset-0 bg-primary/20 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold text-xs shadow-lg flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  Preview Document
                </span>
              </div>
            </div>

            <p className="text-center text-xs text-slate-400 group-hover:text-primary transition-colors font-medium">
              Click thumbnail to view full interactive PDF
            </p>
          </div>

          {/* Resume Summary Columns */}
          <div className="md:col-span-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Experience Highlights */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                  <Briefcase className="w-4 h-4 text-purple-400" />
                  <span>Experience Highlights</span>
                </div>
                <ul className="text-xs text-slate-400 space-y-1 font-light leading-relaxed">
                  <li>• Built full-stack web applications using React, Next.js & Node</li>
                  <li>• Developed microservices & REST APIs with Spring Boot</li>
                  <li>• Designed real-time monitoring system (System Pulse)</li>
                </ul>
              </div>

              {/* Education & Credentials */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">
                  <GraduationCap className="w-4 h-4 text-sky-400" />
                  <span>Education & Stats</span>
                </div>
                <ul className="text-xs text-slate-400 space-y-1 font-light leading-relaxed">
                  <li>• B.Tech in Computer Science & Engineering</li>
                  <li>• 8+ Certifications in Full Stack & Cloud</li>
                  <li>• 3+ Hackathons & 20+ Completed Projects</li>
                </ul>
              </div>

            </div>

            {/* Core Skills Chips */}
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono block">
                Featured Core Skills
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DEVELOPER_CONFIG.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs text-slate-300 font-mono font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08]">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Ready for Immediate Software Engineering Roles</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenResume}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary via-purple-600 to-accent text-white font-semibold text-xs hover:opacity-95 transition-all shadow-lg shadow-primary/20 flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Open Resume</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-semibold text-xs transition-all flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-slate-400" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
