"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, Mail, Briefcase, GraduationCap, Code2, FolderGit2, UserCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { RESUME_DATA } from "@/config/resumeData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  // Close on Escape key press & prevent body scrolling when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const { personal, skills, projects, experience, education } = RESUME_DATA;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Dimmed Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-background border border-border shadow-2xl overflow-hidden text-foreground"
          >
            {/* Modal Sticky Header Bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background/90 backdrop-blur-md sticky top-0 z-20">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                <h2 id="resume-modal-title" className="text-sm font-mono tracking-wider uppercase font-semibold text-foreground">
                  Curriculum Vitae — {personal.name}
                </h2>
              </div>

              <div className="flex items-center gap-3">
                {/* Download PDF Button */}
                <a
                  href={personal.resumePdfPath}
                  download="Lelien_Panda_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-secondary text-foreground hover:bg-white text-xs font-mono font-medium transition-colors no-underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Resume Document Content (Scrollable Paper Card) */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-background text-foreground font-sans">
              
              {/* Paper Layout Card */}
              <div className="p-6 sm:p-10 rounded-xl bg-white text-foreground shadow-inner border border-neutral-200 space-y-8 font-sans">
                
                {/* Resume Header */}
                <header className="border-b border-neutral-300 pb-6 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <div>
                      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground uppercase font-mono">
                        {personal.name}
                      </h1>
                      <p className="text-lg font-medium text-neutral-700 font-mono mt-1">
                        {personal.title}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-mono text-neutral-600">
                      <a href={`mailto:${personal.email}`} className="flex items-center gap-1 hover:text-foreground no-underline">
                        <Mail className="w-3.5 h-3.5 text-neutral-800" />
                        <span>{personal.email}</span>
                      </a>
                      <a href={personal.github.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-foreground no-underline">
                        <GithubIcon className="w-3.5 h-3.5 text-neutral-800" />
                        <span>github.com/{personal.github.username}</span>
                      </a>
                      <a href={personal.linkedin.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-foreground no-underline">
                        <LinkedinIcon className="w-3.5 h-3.5 text-neutral-800" />
                        <span>linkedin.com/in/{personal.linkedin.username}</span>
                      </a>
                    </div>
                  </div>
                </header>

                {/* Professional Summary */}
                <section className="space-y-2">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground border-b border-neutral-200 pb-1 flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-neutral-800" />
                    <span>Summary</span>
                  </h2>
                  <p className="text-sm text-neutral-800 leading-relaxed font-normal">
                    {personal.shortSummary}
                  </p>
                </section>

                {/* Skills Grid */}
                <section className="space-y-3">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground border-b border-neutral-200 pb-1 flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-neutral-800" />
                    <span>Technical & Soft Skills</span>
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    {skills.map((group) => (
                      <div key={group.category} className="space-y-1">
                        <span className="text-xs font-mono font-semibold text-foreground block">
                          {group.category}:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {group.items.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 text-[11px] font-mono rounded border border-neutral-300 bg-secondary text-neutral-800 font-medium"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Key Projects */}
                <section className="space-y-4">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground border-b border-neutral-200 pb-1 flex items-center gap-2">
                    <FolderGit2 className="w-3.5 h-3.5 text-neutral-800" />
                    <span>Key Projects</span>
                  </h2>

                  <div className="space-y-4">
                    {projects.map((project) => (
                      <div key={project.id} className="space-y-1.5">
                        <div className="flex items-baseline justify-between">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-foreground font-mono">
                              {project.title}
                            </h3>
                            <span className="text-xs text-muted-foreground italic">
                              — {project.subtitle}
                            </span>
                          </div>
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-mono text-neutral-600 hover:text-foreground flex items-center gap-1 no-underline"
                            >
                              <span>Link</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        <p className="text-xs text-neutral-700 leading-relaxed font-normal">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-1.5 py-0.2 text-[10px] font-mono rounded bg-neutral-200 text-neutral-800"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Experience */}
                <section className="space-y-4">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground border-b border-neutral-200 pb-1 flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-neutral-800" />
                    <span>Work Experience</span>
                  </h2>

                  <div className="space-y-3">
                    {experience.map((exp, idx) => (
                      <div key={idx} className="space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                          <div>
                            <span className="text-sm font-bold text-foreground font-mono">
                              {exp.role}
                            </span>
                            <span className="text-sm text-neutral-600 font-mono ml-1.5">
                              @ {exp.company} ({exp.location})
                            </span>
                          </div>
                          <span className="text-xs font-mono text-muted-foreground">
                            {exp.period}
                          </span>
                        </div>

                        <ul className="list-disc list-inside text-xs text-neutral-700 space-y-1 pl-1 leading-relaxed">
                          {exp.highlights.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Education */}
                <section className="space-y-3">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground border-b border-neutral-200 pb-1 flex items-center gap-2">
                    <GraduationCap className="w-3.5 h-3.5 text-neutral-800" />
                    <span>Education</span>
                  </h2>

                  <div className="space-y-2">
                    {education.map((edu, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                          <div>
                            <h3 className="text-sm font-bold text-foreground font-mono">
                              {edu.degree}
                            </h3>
                            <p className="text-xs text-neutral-600 font-mono">
                              {edu.institution}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="text-xs font-mono text-muted-foreground block">
                              {edu.period}
                            </span>
                            <span className="text-xs font-mono font-semibold text-foreground block">
                              CGPA: {edu.cgpa}
                            </span>
                          </div>
                        </div>
                        {edu.details && (
                          <p className="text-xs text-neutral-600 leading-relaxed">
                            {edu.details}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
