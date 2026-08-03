"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Terminal, Laptop, Wrench } from "lucide-react";

export default function UsesPage() {
  const hardware = [
    { name: "Development Laptop", desc: "High-performance multi-core machine optimized for compilation, Docker containers, and frontend hot-reloading" },
    { name: "UltraWide Monitor Setup", desc: "Dual monitor workspace for side-by-side code editing, API testing, and live terminal monitoring" },
    { name: "Mechanical Keyboard", desc: "Tactile key switches for tactile coding precision and long typing sessions" },
    { name: "Precision Wireless Mouse", desc: "Ergonomic design for fast navigation and layout inspect workflow" },
  ];

  const software = [
    { name: "VS Code & Neovim", desc: "Configured with strict TypeScript linters, minimal dark/light themes, and git integration extensions" },
    { name: "Warp / Terminal", desc: "Fast GPU-accelerated terminal client with shell auto-completion and Zsh keybindings" },
    { name: "Postman & Insomnia", desc: "API endpoint testing, header inspection, and REST payload validation" },
    { name: "Docker Desktop", desc: "Local containerized environments for PostgreSQL, Redis, and microservice testing" },
    { name: "Figma", desc: "UI component drafting, spacing calculation, and visual design token setup" },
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
              <span>DEVELOPER SETUP & INVENTORY</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Uses
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground font-sans font-light max-w-2xl">
              An overview of active hardware specifications, terminal setups, and software engineering tools.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 border border-border bg-card rounded-xl font-tech text-xs">
            <div>
              <span className="text-muted-foreground text-[10px] uppercase block">Platform</span>
              <span className="text-foreground font-bold">Linux / macOS</span>
            </div>
            <div>
              <span className="text-muted-foreground text-[10px] uppercase block">Terminal</span>
              <span className="text-foreground font-bold">Warp + Zsh</span>
            </div>
            <div>
              <span className="text-muted-foreground text-[10px] uppercase block">Editor</span>
              <span className="text-foreground font-bold">VS Code</span>
            </div>
            <div>
              <span className="text-muted-foreground text-[10px] uppercase block">Stack</span>
              <span className="text-foreground font-bold">TS / React / Go</span>
            </div>
          </div>
        </motion.div>

        {/* Hardware Section */}
        <section className="space-y-4 font-tech">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2 font-sans">
            <Laptop className="w-4 h-4 text-foreground" />
            Hardware & Gear
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hardware.map((item, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-border bg-card space-y-2">
                <h3 className="text-sm font-bold text-foreground font-sans">{item.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Software Section */}
        <section className="space-y-4 font-tech">
          <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2 font-sans">
            <Wrench className="w-4 h-4 text-foreground" />
            Software Utilities & Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {software.map((item, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-border bg-card space-y-2">
                <h3 className="text-sm font-bold text-foreground font-sans">{item.name}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
