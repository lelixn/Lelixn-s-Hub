"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";
import { EXPERIENCE } from "@/content/experience";

export default function ExperiencePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress within the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Transform scroll progress to vertical line height
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Page Header */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Career Journey
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl font-light">
              My professional history as an engineer building user-focused scalable software.
            </p>
          </div>

          {/* Retro Status Strip */}
          <div className="flex flex-wrap items-center gap-6 text-[10px] text-slate-500 font-mono border border-white/[0.04] bg-white/[0.01] p-3.5 rounded-xl max-w-2xl">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Timeline: Initialized
            </span>
            <span>•</span>
            <span className="text-primary">Registry: Career Nodes</span>
            <span>•</span>
            <span className="text-accent">Visual Track: Active Scroll</span>
            <span>•</span>
            <span className="text-yellow-500/80">Releases: v2.0.4</span>
          </div>
        </div>

        {/* Scrollable Timeline Section */}
        <div ref={containerRef} className="relative pl-8 md:pl-0">
          {/* Static Background Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/[0.05] -translate-x-1/2" />

          {/* Active Scroll-Linked Glowing Timeline Line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-accent -translate-x-1/2 shadow-[0_0_10px_rgba(139,92,246,0.6)]"
          />

          {EXPERIENCE.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={exp.id}
                className={`relative mb-20 flex flex-col md:flex-row ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Pulsing Node */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full -translate-x-1/2 border-4 border-[#030014] z-20 flex items-center justify-center bg-slate-900 group">
                  {/* Outer breathing/pulsing animation ring */}
                  <div className="w-2.5 h-2.5 rounded-full bg-primary group-hover:scale-125 transition-transform duration-300 shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                </div>

                {/* Content Panel (Stretching across left/right halves) */}
                <div className="md:w-1/2 md:px-10 pl-6 md:pl-0">
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 100, damping: 18 }}
                  >
                    <SpotlightCard
                      spotlightColor={isEven ? "rgba(139, 92, 246, 0.2)" : "rgba(6, 182, 212, 0.2)"}
                      className="hover:scale-[1.01] transition-transform duration-300"
                    >
                      <div className="space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-white/[0.04] pb-3">
                          <div>
                            <h3 className="text-2xl font-bold text-white tracking-tight">{exp.role}</h3>
                            <p className="text-base text-primary font-semibold tracking-wide">{exp.company}</p>
                          </div>
                          <span className="text-xs bg-white/[0.03] border border-white/[0.08] text-slate-400 px-3 py-1.5 rounded-xl font-mono self-start md:self-center">
                            {exp.period}
                          </span>
                        </div>

                        <p className="text-slate-400 text-sm leading-relaxed font-light">{exp.description}</p>

                        <div className="space-y-2 pt-2">
                          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Key Achievements</span>
                          <ul className="space-y-2.5">
                            {exp.achievements.map((achievement, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                                <svg
                                  className="w-4 h-4 text-accent flex-shrink-0 mt-0.5"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                                <span className="font-light leading-snug">{achievement}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                </div>

                {/* Alternating empty spacer for desktop layouts */}
                <div className="md:w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
