"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Clock, BookOpen, Brain, Terminal } from "lucide-react";

export default function NowPage() {
  const focuses = [
    "Refining frontend code architecture and optimizing Next.js bundle footprint",
    "Exploring advanced compilation tools and dynamic ESM loading patterns",
    "Experimenting with local GPU model endpoints and agent pipelines",
    "Composing detailed documentation for system designers",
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

  // Live ticking console logs
  useEffect(() => {
    const actions = [
      "CORE: refreshing asset bundles",
      "SYS: memory cache revalidated",
      "LOG: Lo-fi music stream connected",
      "CORE: parsing node metrics",
      "SYS: check CPU temp - 42C",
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
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Main Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                Current Operations
              </div>
              <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
                Now
              </h1>
              <p className="text-xl text-slate-400 font-light">
                This is a summary of what I am currently focusing on and reading.
              </p>
              <p className="text-xs text-slate-500 font-mono">Last Synchronized: July 2026</p>
            </motion.div>

            {/* Focus Grid */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
                <Clock className="w-5 h-5 text-primary" />
                Active Initiatives
              </h2>
              
              <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.15)">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {focuses.map((item, idx) => (
                      <div key={idx} className="flex gap-4 items-start">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary flex-shrink-0 mt-0.5">
                          <Terminal className="w-4 h-4" />
                        </div>
                        <p className="text-sm text-slate-300 font-light leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </section>

            {/* Reading List */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
                <BookOpen className="w-5 h-5 text-accent" />
                Reading Pipeline
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {readings.map((book, idx) => (
                  <SpotlightCard key={idx} spotlightColor="rgba(6, 182, 212, 0.15)">
                    <div className="space-y-4">
                      <div className="flex gap-3.5 items-start">
                        <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent flex-shrink-0 mt-0.5">
                          <Brain className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white tracking-tight leading-tight">{book.title}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">by {book.author}</p>
                        </div>
                      </div>
                      
                      {/* Reading progress metric */}
                      <div className="space-y-1.5 pt-2">
                        <div className="flex justify-between text-xs font-mono text-slate-500">
                          <span>Progress</span>
                          <span>{book.progress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-white/[0.03]">
                          <div
                            className="h-full bg-accent rounded-full shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                            style={{ width: `${book.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Retro Telemetry Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <SpotlightCard spotlightColor="rgba(6, 182, 212, 0.2)">
              <div className="space-y-4 font-mono text-[10px] text-slate-400">
                {/* Header bar */}
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-2">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/50" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/50" />
                  </div>
                  <span className="text-[8px] tracking-widest text-slate-500 uppercase font-bold">now_telemetry.sh</span>
                </div>

                {/* Status entries */}
                <div className="space-y-2 border-b border-white/[0.03] pb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">SESSION:</span>
                    <span className="text-white font-semibold">LELIN-PANDA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">IDE:</span>
                    <span className="text-primary font-semibold">NEOVIM / TERMINAL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">COFFEE_RESERVE:</span>
                    <span className="text-yellow-400/80 font-semibold">82% STABLE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">CURRENT_VIBE:</span>
                    <span className="text-accent font-semibold">LO-FI DUBSTEP</span>
                  </div>
                </div>

                {/* Ticking logs */}
                <div className="space-y-1 bg-black/30 p-3 rounded-lg border border-white/[0.03] h-28 overflow-hidden flex flex-col justify-end text-[8px] leading-relaxed">
                  {telemetryLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-1.5 items-center">
                      <span className="text-primary font-bold">&gt;</span>
                      <span className="truncate">{log}</span>
                    </div>
                  ))}
                </div>
                
                <div className="text-[8px] text-slate-600 flex justify-between">
                  <span>SYSTEM OVERCLOCK: INACTIVE</span>
                  <span className="text-emerald-500 animate-pulse font-bold">ONLINE</span>
                </div>
              </div>
            </SpotlightCard>
          </div>

        </div>
      </div>
    </div>
  );
}
