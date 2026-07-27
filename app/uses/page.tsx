"use client";
import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/SpotlightCard";

export default function UsesPage() {
  const hardware = [
    { name: "MacBook Pro 16\"", desc: "M3 Max (16-core CPU, 40-core GPU), 64GB RAM, 2TB SSD" },
    { name: "LG 32UN880-B UltraFine", desc: "32\" 4K monitor with Ergo stand for screen positioning" },
    { name: "Keychron Q1 Pro", desc: "Custom 75% mechanical layout with Gateron Brown tactile switches" },
    { name: "Logitech MX Master 3S", desc: "Wireless design featuring electromagnetic scroll wheels" },
  ];

  const software = [
    { name: "VS Code", desc: "Custom theme utilizing minimal UI, inline shell integration, and autocomplete extensions" },
    { name: "Warp Terminal", desc: "Modern terminal client with AI integration and history block commands" },
    { name: "Raycast", desc: "System search substitute with quick custom scripts and calculation dashboards" },
    { name: "Arc Browser", desc: "Focus space separation and custom sidebar bookmarks for quick routing" },
    { name: "Figma", desc: "Drafting user flows, component visual frameworks, and responsive grids" },
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto space-y-16">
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
              Workspace & Inventory
            </div>
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Uses
            </h1>
            <p className="text-xl text-slate-400 font-light">
              An overview of my active hardware components, terminal setups, and software utilities.
            </p>
          </div>

          {/* Retro Dashboard Spec Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 border border-white/[0.05] bg-white/[0.01] rounded-xl font-mono text-[9px] text-slate-400">
            <div className="space-y-1">
              <span className="text-slate-600 uppercase block">Host Platform</span>
              <span className="text-white font-semibold">MacBook Pro M3 Max</span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-600 uppercase block">Terminal Client</span>
              <span className="text-primary font-semibold">Warp + Shell</span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-600 uppercase block">Code Editor</span>
              <span className="text-accent font-semibold">VS Code (Minimal)</span>
            </div>
            <div className="space-y-1">
              <span className="text-slate-600 uppercase block">Design Pipeline</span>
              <span className="text-yellow-500/80 font-semibold">Figma Layouts</span>
            </div>
          </div>
        </motion.div>

        {/* Hardware Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Hardware Architecture
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {hardware.map((item, idx) => (
              <SpotlightCard key={idx} spotlightColor="rgba(139, 92, 246, 0.15)">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-tight">{item.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Software Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Software Setup
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {software.map((item, idx) => (
              <SpotlightCard key={idx} spotlightColor="rgba(6, 182, 212, 0.15)">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white tracking-tight">{item.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
