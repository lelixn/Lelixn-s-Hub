"use client";
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";
import { CheckCircle2 } from "lucide-react";

export default function ChangelogPage() {
  const changes = [
    {
      date: "July 2026",
      tag: "v1.1.0",
      items: [
        "Complete aesthetic redesign with glassmorphism and deep violet neon values",
        "Implemented interactive canvas-based floating connecting particle backgrounds",
        "Integrated mouse-following spotlight glow overlays for all grid elements",
        "Added dynamic client path fade-in and slide-up transition animations",
        "Built full search routing and category filters in the projects library",
        "Added live client-side India Timezone (IST) ticker and status metrics",
        "Created missing blog dynamic slug reader subpages with markdown-style layouts",
      ],
      glowColor: "rgba(139, 92, 246, 0.2)",
    },
    {
      date: "May 2026",
      tag: "v1.0.0",
      items: [
        "Initial project release utilizing Next.js App Router core structures",
        "Basic homepage, projects library, experience timeline frameworks",
      ],
      glowColor: "rgba(6, 182, 212, 0.15)",
    },
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Revision History
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Changelog
            </h1>
            <p className="text-xl text-slate-400 font-light">
              Tracking updates, design milestones, and codebase revisions.
            </p>
          </div>

          {/* Retro Status Strip */}
          <div className="flex flex-wrap items-center gap-6 text-[10px] text-slate-500 font-mono border border-white/[0.04] bg-white/[0.01] p-3.5 rounded-xl max-w-2xl">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Repository HEAD: main
            </span>
            <span>•</span>
            <span className="text-primary">Branch Hash: a8c2b7e</span>
            <span>•</span>
            <span className="text-accent">Commits: 47 Pushed</span>
            <span>•</span>
            <span className="text-yellow-500/80">Integrity: Verified</span>
          </div>
        </motion.div>

        {/* Change list */}
        <div className="space-y-8">
          {changes.map((change, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <SpotlightCard spotlightColor={change.glowColor}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.04] pb-3">
                    <h3 className="text-2xl font-bold text-white tracking-tight">{change.date}</h3>
                    <span className="text-xs bg-primary/10 border border-primary/20 text-primary px-3 py-1 rounded-full font-mono font-semibold">
                      {change.tag}
                    </span>
                  </div>

                  <ul className="space-y-2.5">
                    {change.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="font-light leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
