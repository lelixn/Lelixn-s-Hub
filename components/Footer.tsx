"use client";

import React from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { RESUME_DATA } from "@/config/resumeData";

export function Footer() {
  const { personal } = RESUME_DATA;

  return (
    <footer id="contact" className="relative z-10 border-t border-border bg-card/45 backdrop-blur-[1px] py-16 px-4 sm:px-6 lg:px-8 text-muted-foreground">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-6 space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground font-mono uppercase">
              Let&apos;s Connect
            </h2>
            <p className="text-sm text-muted-foreground font-sans max-w-md leading-relaxed">
              Open to full stack engineering roles, technical projects, and software collaborations. Feel free to reach out directly via email or social links.
            </p>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2 text-base font-mono font-bold text-foreground hover:underline pt-2 no-underline"
            >
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>{personal.email}</span>
            </a>
          </div>

          <div className="md:col-span-6 flex flex-wrap md:justify-end gap-4 text-sm font-mono">
            <a
              href={personal.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-secondary/60 hover:bg-secondary hover:border-primary/40 text-foreground transition-all no-underline"
            >
              <GithubIcon className="w-4 h-4 text-muted-foreground" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </a>

            <a
              href={personal.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-secondary/60 hover:bg-secondary hover:border-primary/40 text-foreground transition-all no-underline"
            >
              <LinkedinIcon className="w-4 h-4 text-muted-foreground" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-secondary/60 hover:bg-secondary hover:border-primary/40 text-foreground transition-all no-underline"
            >
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span>Email Me</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground" />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} Lelien Panda. Minimalist Editorial Developer Portfolio.</p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & React Bits.</p>
        </div>
      </div>
    </footer>
  );
}
