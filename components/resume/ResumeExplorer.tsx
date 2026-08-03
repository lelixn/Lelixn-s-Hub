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
import { PROFILE_CONFIG } from "@/config/profile";
import { RESUME_CONFIG } from "@/config/resume";
import { SOCIAL_CONFIG } from "@/config/social";
import {
  Mail,
  Download,
  Copy,
  Check,
  ExternalLink,
  User,
  FileText,
  Keyboard,
  ArrowRight,
  Code2,
  X,
  Printer,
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
      <div className="w-full h-full min-h-[480px] rounded-xl border border-border bg-card flex flex-col items-center justify-center p-8 space-y-4 animate-pulse">
        <div className="w-8 h-8 rounded-full border-2 border-foreground border-t-transparent animate-spin" />
        <div className="text-center space-y-1">
          <p className="text-sm font-bold text-foreground">Loading Resume Viewer...</p>
          <p className="text-xs text-muted-foreground font-tech">Reading {RESUME_CONFIG.pdfPath}</p>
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
        window.open(SOCIAL_CONFIG.github.url, "_blank");
      } else if (key === "l") {
        e.preventDefault();
        window.open(SOCIAL_CONFIG.linkedin.url, "_blank");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, router]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIAL_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = RESUME_CONFIG.pdfPath;
    link.download = RESUME_CONFIG.downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.open(RESUME_CONFIG.pdfPath, "_blank")?.print();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open: boolean) => !open && onClose()}>
      <DialogContent
        className="max-w-[96vw] lg:max-w-[1320px] w-full h-[94vh] max-h-[950px] p-0 bg-background border border-border rounded-xl shadow-2xl flex flex-col overflow-hidden text-foreground backdrop-blur-md"
      >
        {/* MODAL TOP HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg border border-border bg-muted text-foreground">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2 font-tech">
                <span>{PROFILE_CONFIG.name} — Resume & Engineering Profile</span>
                <span className="text-[10px] px-2 py-0.5 rounded border border-border bg-muted text-muted-foreground font-tech uppercase font-bold">
                  ● ATS PDF Document
                </span>
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground font-sans font-light">
                Fullscreen resume explorer with sidebar summary, skills breakdown, and direct download.
              </DialogDescription>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[11px] font-tech text-muted-foreground hidden sm:inline">Press ESC to close</span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              aria-label="Close resume viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* MAIN BODY: 2-COLUMN LAYOUT */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden min-h-0">
          
          {/* LEFT COLUMN: EMBEDDED PDF VIEWER */}
          <div className="lg:col-span-8 p-3 sm:p-4 bg-muted/20 flex flex-col h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-border">
            <LazyPdfViewer pdfUrl={RESUME_CONFIG.pdfPath} downloadFileName={RESUME_CONFIG.downloadFileName} />
          </div>

          {/* RIGHT SIDEBAR COLUMN: PROFILE INFO & LINKS */}
          <div className="lg:col-span-4 p-5 bg-card overflow-y-auto space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* PROFILE CARD */}
              <div className="p-4 rounded-lg border border-border bg-muted/30 space-y-3 relative overflow-hidden">
                <div className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-border">
                      <Image
                        src={PROFILE_CONFIG.profilePicture}
                        alt={PROFILE_CONFIG.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-card" />
                  </div>

                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-sm font-bold text-foreground truncate">{PROFILE_CONFIG.name}</h3>
                    <p className="text-xs font-semibold text-muted-foreground">{PROFILE_CONFIG.role}</p>
                    <p className="text-[10px] text-muted-foreground font-tech truncate">{SOCIAL_CONFIG.location}</p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground font-sans leading-relaxed border-t border-border pt-2">
                  {RESUME_CONFIG.summary}
                </p>
              </div>

              {/* SKILLS SPECIALTIES */}
              <div className="space-y-2 font-tech">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Code2 className="w-3.5 h-3.5 text-foreground" />
                  <span>Engineering Specialties</span>
                </div>
                <div className="space-y-2">
                  {RESUME_CONFIG.skills.map((group) => (
                    <div key={group.category} className="space-y-1">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold block">{group.category}</span>
                      <div className="flex flex-wrap gap-1">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="px-2 py-0.5 rounded border border-border bg-muted/40 text-foreground text-[11px] font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CONTACT & SOCIALS */}
              <div className="space-y-2 font-tech">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <User className="w-3.5 h-3.5 text-foreground" />
                  <span>Contact Links</span>
                </div>

                <div className="space-y-2 text-xs">
                  {/* Email */}
                  <div className="flex items-center justify-between p-2 rounded-lg border border-border bg-muted/30">
                    <div className="flex items-center gap-2 text-foreground min-w-0">
                      <Mail className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                      <span className="truncate">{SOCIAL_CONFIG.email}</span>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1 rounded bg-muted hover:bg-border text-foreground transition-colors flex items-center gap-1 text-[10px] font-tech font-bold flex-shrink-0 cursor-pointer"
                      title="Copy Email"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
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
                    href={SOCIAL_CONFIG.github.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2 rounded-lg border border-border bg-muted/30 text-foreground hover:bg-muted transition-colors no-underline"
                  >
                    <div className="flex items-center gap-2">
                      <GithubIcon className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>GitHub (@{SOCIAL_CONFIG.github.username})</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={SOCIAL_CONFIG.linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2 rounded-lg border border-border bg-muted/30 text-foreground hover:bg-muted transition-colors no-underline"
                  >
                    <div className="flex items-center gap-2">
                      <LinkedinIcon className="w-3.5 h-3.5 text-muted-foreground" />
                      <span>LinkedIn Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
                  </a>
                </div>
              </div>

            </div>

            {/* KEYBOARD SHORTCUTS HINT */}
            <div className="p-3 rounded-lg border border-border bg-muted/20 text-[10px] text-muted-foreground font-tech space-y-1">
              <div className="flex items-center gap-1 text-foreground font-bold">
                <Keyboard className="w-3.5 h-3.5" />
                <span>Shortcuts</span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <span><kbd className="px-1 py-0.5 rounded border border-border bg-card text-foreground font-bold">P</kbd> Projects</span>
                <span><kbd className="px-1 py-0.5 rounded border border-border bg-card text-foreground font-bold">C</kbd> Contact</span>
                <span><kbd className="px-1 py-0.5 rounded border border-border bg-card text-foreground font-bold">G</kbd> GitHub</span>
                <span><kbd className="px-1 py-0.5 rounded border border-border bg-card text-foreground font-bold">Esc</kbd> Close</span>
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM ACTIONS BAR */}
        <div className="p-4 bg-card border-t border-border flex flex-wrap items-center justify-between gap-3 flex-shrink-0 z-10 font-tech">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{PROFILE_CONFIG.name} — Full Stack Engineer</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg border border-border bg-muted/40 hover:bg-muted text-foreground transition-colors text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-muted-foreground" />
              <span>Print</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-lg border border-foreground bg-foreground text-background hover:opacity-90 transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={() => {
                onClose();
                router.push("/contact");
              }}
              className="px-3.5 py-1.5 rounded-lg border border-border bg-muted hover:bg-border text-foreground transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer"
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
