"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROFILE_CONFIG } from "@/config/profile";
import { RESUME_CONFIG } from "@/config/resume";
import {
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  GraduationCap,
  Briefcase,
} from "lucide-react";

interface ResumeCardPreviewProps {
  onOpenResume: () => void;
}

export function ResumeCardPreview({ onOpenResume }: ResumeCardPreviewProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = RESUME_CONFIG.pdfPath;
    link.download = RESUME_CONFIG.downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border bg-muted text-muted-foreground text-xs font-tech">
          <FileText className="w-3.5 h-3.5" />
          <span>CURRICULUM VITAE</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
          Official Resume & Qualifications
        </h2>
        <p className="text-muted-foreground font-sans font-light text-sm max-w-2xl">
          Verified overview of technical competencies, education, and software development history.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="rounded-xl border border-border bg-card p-6 shadow-xs space-y-6"
      >
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-border font-tech">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg border border-border bg-muted text-foreground">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-foreground tracking-tight">
                {PROFILE_CONFIG.name} — Resume
              </h3>
              <p className="text-xs text-muted-foreground">
                {RESUME_CONFIG.downloadFileName} • Verified ATS PDF
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-border bg-muted text-emerald-600 dark:text-emerald-400 text-xs font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            ATS Verified
          </span>
        </div>

        {/* Resume Miniature Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          {/* Visual Thumbnail */}
          <div
            onClick={onOpenResume}
            className="md:col-span-4 relative group cursor-pointer rounded-lg border border-border bg-muted/20 p-3 space-y-2 hover:border-foreground/40 transition-all duration-200"
          >
            <div className="w-full h-48 rounded bg-background border border-border p-3 flex flex-col justify-between text-[10px] text-muted-foreground font-tech space-y-2 select-none relative">
              <div className="border-b border-border pb-1.5 flex justify-between items-center">
                <span className="font-bold text-foreground text-xs">{PROFILE_CONFIG.name.toUpperCase()}</span>
                <span className="text-muted-foreground text-[9px]">FULL STACK</span>
              </div>
              <div className="space-y-1.5 opacity-70">
                <div className="h-1.5 bg-muted-foreground/30 rounded w-3/4" />
                <div className="h-1.5 bg-muted-foreground/20 rounded w-full" />
                <div className="h-1.5 bg-muted-foreground/20 rounded w-5/6" />
                <div className="h-1.5 bg-muted-foreground/20 rounded w-2/3" />
              </div>
              <div className="space-y-1 opacity-50">
                <div className="h-1 bg-muted-foreground/30 rounded w-1/2" />
                <div className="h-1 bg-muted-foreground/20 rounded w-4/5" />
              </div>
              <div className="pt-1.5 border-t border-border flex justify-between items-center text-[8px]">
                <span>Page 1 of 1</span>
                <span>ATS PDF</span>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-background/80 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                <span className="px-3 py-1.5 rounded border border-border bg-card text-foreground font-bold text-xs shadow-xs flex items-center gap-1.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  Fullscreen View
                </span>
              </div>
            </div>

            <p className="text-center text-xs text-muted-foreground group-hover:text-foreground transition-colors font-tech">
              Click to view fullscreen PDF
            </p>
          </div>

          {/* Highlights */}
          <div className="md:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Highlights */}
              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground font-tech">
                  <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>Key Highlights</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 font-sans leading-relaxed">
                  <li>• React, Next.js, Node.js & TypeScript apps</li>
                  <li>• Spring Boot APIs & microservice design</li>
                  <li>• Real-time Go systems monitoring</li>
                </ul>
              </div>

              {/* Education */}
              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-foreground font-tech">
                  <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>Education & Stack</span>
                </div>
                <ul className="text-xs text-muted-foreground space-y-1 font-sans leading-relaxed">
                  <li>• B.Tech in Computer Science & Engineering</li>
                  <li>• 4 Production Systems Built</li>
                  <li>• Open Source GitHub Repositories</li>
                </ul>
              </div>

            </div>

            {/* Core Skills */}
            <div className="space-y-1.5 font-tech">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                Technical Core Skills
              </span>
              <div className="flex flex-wrap gap-1">
                {PROFILE_CONFIG.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded border border-border bg-muted/30 text-xs text-foreground font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-border font-tech">
          <span className="text-xs text-muted-foreground">
            {PROFILE_CONFIG.status}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onOpenResume}
              className="px-4 py-2 rounded-lg border border-foreground bg-foreground text-background hover:opacity-90 transition-all font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Resume Modal</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-lg border border-border bg-muted/40 hover:bg-muted text-foreground font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-muted-foreground" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
