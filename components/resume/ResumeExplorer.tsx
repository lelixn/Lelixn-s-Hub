"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { DEVELOPER_CONFIG } from "@/config/developer";
import {
  Mail,
  Download,
  Copy,
  Check,
  ExternalLink,
  Briefcase,
  Sparkles,
  User,
  FileText,
  Keyboard,
  ArrowRight,
  Code2,
  X,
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

// Lazy load PDF Viewer
const LazyPdfViewer = dynamic(
  () => import("./PdfViewer").then((mod) => mod.PdfViewer),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[480px] rounded-2xl border border-white/[0.08] bg-[#070415] flex flex-col items-center justify-center p-8 space-y-4 animate-pulse">
        <div className="w-10 h-10 rounded-full border-2 border-primary/40 border-t-primary animate-spin" />
        <div className="text-center space-y-1">
          <p className="text-sm font-bold text-white">Initializing Resume Viewer...</p>
          <p className="text-xs text-slate-500 font-mono">Loading PDF Document</p>
        </div>
      </div>
    ),
  }
);

interface ResumeExplorerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeExplorer({ isOpen, onClose }: ResumeExplorerProps) {
  const router = useRouter();
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === "escape") {
        onClose();
      } else if (key === "p") {
        e.preventDefault();
        onClose();
        router.push("/projects");
      } else if (key === "c") {
        e.preventDefault();
        onClose();
        router.push("/contact");
      } else if (key === "g") {
        e.preventDefault();
        window.open(DEVELOPER_CONFIG.githubUrl, "_blank");
      } else if (key === "l") {
        e.preventDefault();
        window.open(DEVELOPER_CONFIG.linkedinUrl, "_blank");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, router]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DEVELOPER_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Lelien Resume.pdf";
    link.download = "Lelien_Panda_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent
        className="max-w-[96vw] lg:max-w-[1320px] w-full h-[94vh] max-h-[950px] p-0 bg-[#05030f]/95 border border-white/15 rounded-3xl shadow-2xl shadow-purple-950/60 flex flex-col overflow-hidden text-white backdrop-blur-2xl"
      >
        {/* MODAL TOP HEADER */}
        <div className="flex items-center justify-between px-6 py-4 bg-black/60 border-b border-white/[0.08] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20 border border-primary/30 text-primary">
              <FileText className="w-4.5 h-4.5" />
            </div>
            <div>
              <DialogTitle className="text-base font-extrabold text-white flex items-center gap-2">
                <span>{DEVELOPER_CONFIG.name} — Resume & Profile</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono uppercase font-bold">
                  ● ATS Optimized PDF
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 font-light">
                Fullscreen resume reader with embedded navigation, direct links, and download controls.
              </DialogDescription>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">Press ESC to close</span>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Close resume viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* MAIN BODY: 2-COLUMN LAYOUT */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden min-h-0">
          
          {/* LEFT COLUMN: EMBEDDED PDF VIEWER */}
          <div className="lg:col-span-8 p-3 sm:p-4 bg-[#03010a] flex flex-col h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <LazyPdfViewer pdfUrl="/Lelien Resume.pdf" downloadFileName="Lelien_Panda_Resume.pdf" />
          </div>

          {/* RIGHT SIDEBAR COLUMN: PROFILE INFO & LINKS */}
          <div className="lg:col-span-4 p-5 bg-[#070416]/95 overflow-y-auto space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* PROFILE CARD */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3 relative overflow-hidden">
                <div className="flex items-center gap-3.5">
                  <div className="relative group/avatar flex-shrink-0">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/20 shadow-md">
                      <Image
                        src={DEVELOPER_CONFIG.profilePicture}
                        alt={DEVELOPER_CONFIG.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#080518]" />
                  </div>

                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-base font-extrabold text-white truncate">{DEVELOPER_CONFIG.name}</h3>
                    <p className="text-xs font-semibold text-primary">{DEVELOPER_CONFIG.role}</p>
                    <p className="text-[11px] text-slate-400 font-mono truncate">{DEVELOPER_CONFIG.location}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-300 font-light">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium text-[11px]">
                    <Sparkles className="w-3.5 h-3.5" /> {DEVELOPER_CONFIG.status}
                  </span>
                </div>
              </div>

              {/* SKILLS */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  <Code2 className="w-3.5 h-3.5 text-primary" />
                  <span>Technical Specialties</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {DEVELOPER_CONFIG.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-slate-300 text-xs font-mono font-medium hover:border-primary/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* QUICK LINKS & CONTACT */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  <User className="w-3.5 h-3.5 text-primary" />
                  <span>Contact & Socials</span>
                </div>

                <div className="space-y-2 text-xs">
                  {/* Email */}
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                    <div className="flex items-center gap-2 text-slate-300 min-w-0">
                      <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                      <span className="truncate">{DEVELOPER_CONFIG.email}</span>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-white transition-colors flex items-center gap-1 text-[10px] font-mono font-semibold flex-shrink-0"
                      title="Copy Email"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* GitHub */}
                  <a
                    href={DEVELOPER_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-slate-300 hover:text-white hover:border-primary/30 hover:bg-white/[0.04] transition-all no-underline"
                  >
                    <div className="flex items-center gap-2">
                      <GithubIcon className="w-3.5 h-3.5 text-slate-400" />
                      <span>GitHub ({DEVELOPER_CONFIG.githubUsername})</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={DEVELOPER_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] text-slate-300 hover:text-white hover:border-primary/30 hover:bg-white/[0.04] transition-all no-underline"
                  >
                    <div className="flex items-center gap-2">
                      <LinkedinIcon className="w-3.5 h-3.5 text-sky-400" />
                      <span>LinkedIn Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </div>
              </div>

            </div>

            {/* KEYBOARD SHORTCUTS HINT */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[11px] text-slate-400 font-mono space-y-1">
              <div className="flex items-center gap-1.5 text-slate-300 font-bold">
                <Keyboard className="w-3.5 h-3.5 text-primary" />
                <span>Shortcuts</span>
              </div>
              <div className="grid grid-cols-2 gap-1 text-[10px] text-slate-400">
                <span><kbd className="px-1 py-0.5 rounded bg-white/10 text-white font-bold">P</kbd> Projects</span>
                <span><kbd className="px-1 py-0.5 rounded bg-white/10 text-white font-bold">C</kbd> Contact</span>
                <span><kbd className="px-1 py-0.5 rounded bg-white/10 text-white font-bold">G</kbd> GitHub</span>
                <span><kbd className="px-1 py-0.5 rounded bg-white/10 text-white font-bold">Esc</kbd> Close</span>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM ACTIONS BAR */}
        <div className="p-4 bg-black/90 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 flex-shrink-0 z-10">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Lelin Panda — Full Stack Developer</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-xl bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-white transition-all text-xs font-semibold flex items-center gap-1.5 shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <a
              href={DEVELOPER_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20 transition-all text-xs font-semibold flex items-center gap-1.5 no-underline"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <button
              onClick={() => {
                onClose();
                router.push("/contact");
              }}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white hover:opacity-95 transition-all text-xs font-semibold flex items-center gap-1.5 shadow-md"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
