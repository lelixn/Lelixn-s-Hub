"use client";

import { motion } from "framer-motion";
import { CheckCircle2, GitBranch } from "lucide-react";

export default function ChangelogPage() {
  const changes = [
    {
      date: "August 2026",
      tag: "v3.0.0",
      items: [
        "Complete design system overhaul with semantic light & dark theme tokens",
        "Adaptive retro engineering blueprint grid active across light and dark modes",
        "Updated real GitHub profile integration for @lelixn with live statistics",
        "Fullscreen ATS PDF resume explorer modal with print and download capabilities",
        "Engineering article format for project detail case studies with blueprint architecture schematics",
        "Zero TypeScript, accessibility, or hydration warnings across all 12 static routes",
      ],
    },
    {
      date: "July 2026",
      tag: "v2.0.0",
      items: [
        "Initial Next.js 14 App Router full-stack portfolio release",
        "Projects library, career experience timeline, and contact form integration",
      ],
    },
  ];

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border bg-muted text-muted-foreground text-xs font-tech">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
              <span>REVISION HISTORY</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Changelog
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground font-sans font-light max-w-2xl">
              Tracking architecture updates, design milestones, and codebase revisions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground font-tech border border-border bg-muted/30 p-3 rounded-lg max-w-2xl">
            <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Repository HEAD: main
            </span>
            <span>•</span>
            <span>v3.0.0 Stable Release</span>
          </div>
        </motion.div>

        {/* Change List */}
        <div className="space-y-6">
          {changes.map((change, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-6 rounded-xl border border-border bg-card space-y-4"
            >
              <div className="flex items-center justify-between border-b border-border pb-3 font-tech">
                <h3 className="text-xl font-bold text-foreground font-sans">{change.date}</h3>
                <span className="text-xs bg-foreground text-background px-2.5 py-0.5 rounded font-bold">
                  {change.tag}
                </span>
              </div>

              <ul className="space-y-2 font-sans text-xs sm:text-sm text-muted-foreground font-light">
                {change.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-foreground flex-shrink-0 mt-0.5" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
