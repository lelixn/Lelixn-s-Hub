"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, BookOpen, Brain, Terminal } from "lucide-react";
import { PROFILE_CONFIG } from "@/config/profile";

export default function NowPage() {
  const focuses = [
    "Refining web architecture and optimizing Next.js static compilation & SSR performance",
    "Building type-safe design tokens and accessible component interfaces",
    "Exploring high-throughput microservices and Spring Boot backend API design",
    "Writing technical documentation and engineering case studies",
  ];

  const readings = [
    { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", progress: 75 },
    { title: "Staff Engineer", author: "Will Larson", progress: 40 },
  ];

  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    "[16:27:19] SYS: loading active focal points",
    "[16:27:22] SYS: initializing reading pipeline cache",
    "[16:27:25] SYS: status check optimal"
  ]);

  useEffect(() => {
    const actions = [
      "CORE: refreshing asset bundles",
      "SYS: memory cache revalidated",
      "CORE: parsing node metrics",
      "SYS: check CPU status - 42C",
      "LOG: workspace tree synchronized"
    ];
    const interval = setInterval(() => {
      setTelemetryLogs(prev => {
        const nextLog = actions[Math.floor(Math.random() * actions.length)];
        const timeStr = new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
        return [...prev.slice(-4), `[${timeStr}] ${nextLog}`];
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border bg-muted text-muted-foreground text-xs font-tech">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
                <span>CURRENT OPERATIONS</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
                Now
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground font-sans font-light">
                A live summary of what I am currently focusing on and reading.
              </p>
            </motion.div>

            {/* Focus List */}
            <section className="space-y-4 font-tech">
              <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2 font-sans">
                <Clock className="w-4 h-4 text-foreground" />
                Active Initiatives
              </h2>
              
              <div className="p-6 rounded-xl border border-border bg-card space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {focuses.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="p-1.5 rounded border border-border bg-muted text-foreground flex-shrink-0 mt-0.5">
                        <Terminal className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-xs text-muted-foreground font-sans font-light leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Reading List */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2 font-sans">
                <BookOpen className="w-4 h-4 text-foreground" />
                Reading Pipeline
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-tech">
                {readings.map((book, idx) => (
                  <div key={idx} className="p-5 rounded-xl border border-border bg-card space-y-3">
                    <div className="flex gap-3 items-start">
                      <div className="p-1.5 rounded border border-border bg-muted text-foreground flex-shrink-0 mt-0.5">
                        <Brain className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-foreground tracking-tight font-sans">{book.title}</h3>
                        <p className="text-xs text-muted-foreground">by {book.author}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>Progress</span>
                        <span>{book.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden border border-border">
                        <div
                          className="h-full bg-foreground rounded-full"
                          style={{ width: `${book.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Telemetry Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4 font-tech">
            <div className="p-5 rounded-xl border border-border bg-card space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-2 text-[10px]">
                <span className="font-bold text-foreground uppercase">now_telemetry.sh</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">ONLINE</span>
              </div>

              <div className="space-y-2 border-b border-border pb-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ENGINEER:</span>
                  <span className="text-foreground font-bold">{PROFILE_CONFIG.name.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">STATUS:</span>
                  <span className="text-foreground font-bold">{PROFILE_CONFIG.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">LOCATION:</span>
                  <span className="text-foreground font-bold">{PROFILE_CONFIG.location}</span>
                </div>
              </div>

              <div className="space-y-1 bg-muted/40 p-3 rounded-lg border border-border h-28 overflow-hidden flex flex-col justify-end text-[10px] leading-relaxed">
                {telemetryLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-1.5 items-center text-muted-foreground">
                    <span className="text-foreground font-bold">&gt;</span>
                    <span className="truncate">{log}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
