"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { DEVELOPER_CONFIG } from "@/config/developer";
import {
  Github,
  Linkedin,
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
  Phone,
  Code2,
  X,
} from "lucide-react";

// Lazy load PDF Viewer component for high performance & skeleton loading
const LazyPdfViewer = dynamic(
  () => import("./PdfViewer").then((mod) => mod.PdfViewer),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[480px] rounded-2xl border border-white/[0.08] bg-[#070415] flex flex-col items-center justify-center p-8 space-y-4 animate-pulse">
        <div className="w-10 h-10 rounded-full border-2 border-primary/40 border-t-primary animate-spin" />
        <div className="text-center space-y-1">
          <p className="text-sm font-bold text-white">Initializing PDF Reader...</p>
          <p className="text-xs text-slate-500 font-mono">Loading Lelien Resume.pdf</p>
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
        className="max-w-[96vw] lg:max-w-[1280px] w-full h-[92vh] max-h-[920px] p-0 bg-[#060314]/95 border border-white/15 rounded-3xl shadow-2xl shadow-purple-950/60 flex flex-col overflow-hidden text-white backdrop-blur-2xl"
      >
        {/* MODAL TOP HEADER */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-black/50 border-b border-white/[0.08] flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20 border border-primary/30 text-primary">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-base font-extrabold text-white flex items-center gap-2">
                <span>{DEVELOPER_CONFIG.name} — Developer Profile & Official Resume</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono uppercase font-bold">
                  ● Verified ATS PDF
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-400 font-light">
                Interactive embedded PDF viewer with full toolbar, developer stats, and direct contact options.
              </DialogDescription>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">Press ESC to close</span>
          </div>
        </div>

        {/* MAIN BODY: 2-COLUMN RESPONSIVE LAYOUT */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden min-h-0">
          
          {/* LEFT / MAIN COLUMN: EMBEDDED PDF VIEWER (8 COLS ON DESKTOP) */}
          <div className="lg:col-span-8 p-3 sm:p-4 bg-[#04020e] flex flex-col h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08]">
            <LazyPdfViewer pdfUrl="/Lelien Resume.pdf" downloadFileName="Lelien_Panda_Resume.pdf" />
          </div>

          {/* RIGHT SIDEBAR COLUMN: DEVELOPER PROFILE INFO & LINKS (4 COLS ON DESKTOP) */}
          <div className="lg:col-span-4 p-4 sm:p-5 bg-[#080518]/90 overflow-y-auto space-y-5 flex flex-col justify-between">
            <div className="space-y-5">
              
              {/* SIDEBAR HEADER PROFILE CARD */}
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-3 relative overflow-hidden">
                <div className="flex items-center gap-3.5">
                  {/* Next/Image Avatar with Glow & Hover Animation */}
                  <div className="relative group/avatar flex-shrink-0 cursor-pointer">
                    <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-primary to-accent opacity-75 blur group-hover/avatar:opacity-100 transition duration-300 animate-pulse" />
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white/20 shadow-md">
                      <Image
                        src={DEVELOPER_CONFIG.profilePicture}
                        alt={DEVELOPER_CONFIG.name}
                        fill
                        sizes="56px"
                        className="object-cover transition-transform duration-300 group-hover/avatar:scale-110"
                      />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#080518] animate-pulse" />
                  </div>

                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-base font-extrabold text-white truncate">{DEVELOPER_CONFIG.name}</h3>
                    <p className="text-xs font-semibold text-primary">{DEVELOPER_CONFIG.role}</p>
                    <p className="text-[11px] text-slate-400 font-mono truncate">{DEVELOPER_CONFIG.experienceLevel}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-300 font-light">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium text-[11px]">
                    <Sparkles className="w-3.5 h-3.5" /> {DEVELOPER_CONFIG.status}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono">{DEVELOPER_CONFIG.location}</span>
                </div>
              </div>

              {/* SKILLS SECTION */}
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

              {/* QUICK DEVELOPER LINKS */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  <User className="w-3.5 h-3.5 text-primary" />
                  <span>Quick Contact & Socials</span>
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
                      title="Copy Email to Clipboard"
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
                      <Github className="w-3.5 h-3.5 text-slate-400" />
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
                      <Linkedin className="w-3.5 h-3.5 text-sky-400" />
                      <span>LinkedIn Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                  </a>
                </div>
              </div>

            </div>

            {/* KEYBOARD SHORTCUTS HINT */}
            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-[11px] text-slate-400 font-mono space-y-1 pt-3">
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
        <div className="p-3 sm:p-4 bg-black/80 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 flex-shrink-0 z-10">
          <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Lelin Panda — Ready for Software Engineering Roles</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownload}
              className="px-3.5 py-2 rounded-xl bg-primary/20 border border-primary/40 text-primary hover:bg-primary hover:text-white transition-all text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-primary/10"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume PDF</span>
            </button>

            <a
              href={DEVELOPER_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20 transition-all text-xs font-semibold flex items-center gap-1.5 no-underline"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Open GitHub</span>
            </a>

            <button
              onClick={() => {
                onClose();
                router.push("/projects");
              }}
              className="px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20 transition-all text-xs font-semibold flex items-center gap-1.5"
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>View Projects</span>
            </button>

            <button
              onClick={() => {
                onClose();
                router.push("/contact");
              }}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white hover:opacity-95 transition-all text-xs font-semibold flex items-center gap-1.5 shadow-md"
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
