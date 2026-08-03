"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE } from "@/content/experience";
import { Briefcase, CheckCircle2 } from "lucide-react";

export default function ExperiencePage() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Career Journey
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl font-sans font-light">
              Professional engineering history, internships, and key project contributions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground font-tech border border-border bg-muted/30 p-3 rounded-lg max-w-2xl">
            <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Timeline Active
            </span>
            <span>•</span>
            <span>Software Engineering Focus</span>
          </div>
        </div>

        {/* Scrollable Timeline Section */}
        <div ref={containerRef} className="relative pl-6 md:pl-0">
          {/* Static Background Timeline Line */}
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />

          {/* Active Scroll-Linked Timeline Line */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-3 md:left-1/2 top-0 bottom-0 w-0.5 bg-foreground -translate-x-1/2"
          />

          {EXPERIENCE.map((exp, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={exp.id}
                className={`relative mb-14 flex flex-col md:flex-row ${
                  isEven ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-3 md:left-1/2 w-6 h-6 rounded-full -translate-x-1/2 border-2 border-background bg-card z-20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-foreground" />
                </div>

                {/* Content Panel */}
                <div className="md:w-1/2 md:px-8 pl-6 md:pl-0">
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.3 }}
                    className="p-5 rounded-xl border border-border bg-card space-y-4 shadow-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-border pb-3">
                      <div>
                        <h3 className="text-lg font-bold text-foreground font-sans">{exp.role}</h3>
                        <p className="text-xs font-semibold text-muted-foreground font-tech">{exp.company}</p>
                      </div>
                      <span className="text-[11px] bg-muted border border-border text-foreground px-2.5 py-1 rounded font-tech self-start sm:self-center font-bold">
                        {exp.period}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-sans font-light">{exp.description}</p>

                    <div className="space-y-2 pt-1 font-tech">
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block">Key Deliverables</span>
                      <ul className="space-y-2 text-xs">
                        {exp.achievements.map((achievement, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-foreground font-sans">
                            <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <span className="font-light leading-snug">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>

                <div className="md:w-1/2" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
