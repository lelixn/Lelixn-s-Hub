"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Compass,
  Target,
  Terminal,
  ShieldCheck,
  Zap,
  Layers,
  Sparkles,
} from "lucide-react";

export function AboutSection() {
  const cards = [
    {
      title: "Who I Am",
      badge: "Background",
      icon: User,
      description: "Software developer with a strong focus on web architecture, full-stack systems, and user-centric design. Driven by curiosity and rigorous code craftsmanship.",
      color: "border-purple-500/20 bg-purple-500/5",
    },
    {
      title: "My Story",
      badge: "Journey",
      icon: Compass,
      description: "Started coding with core Java & web fundamentals. Expanded into full-stack ecosystems, building real-time dashboards, microservices, and AI-assisted workflows.",
      color: "border-sky-500/20 bg-sky-500/5",
    },
    {
      title: "Current Focus",
      badge: "R&D",
      icon: Target,
      description: "Exploring distributed backend services, high-performance web systems, and AI integration while sharpening technical architecture patterns.",
      color: "border-emerald-500/20 bg-emerald-500/5",
    },
    {
      title: "What I'm Looking For",
      badge: "Opportunity",
      icon: Sparkles,
      description: "Software engineering roles in high-growth engineering teams where I can contribute to scalable products, solve complex problems, and continue growing.",
      color: "border-amber-500/20 bg-amber-500/5",
    },
    {
      title: "Engineering Principles",
      badge: "Methodology",
      icon: ShieldCheck,
      description: "Prioritizing type safety, clean separation of concerns, defensive programming, comprehensive documentation, and predictable release pipelines.",
      color: "border-indigo-500/20 bg-indigo-500/5",
    },
    {
      title: "Core Values",
      badge: "Philosophy",
      icon: Zap,
      description: "Simplicity over complexity, empathy for users and teammates, continuous learning, and an unyielding standard for code quality and execution.",
      color: "border-rose-500/20 bg-rose-500/5",
    },
  ];

  return (
    <section className="space-y-12">
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-slate-300 text-xs font-mono font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>EDITORIAL PROFILE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Craftsmanship, architecture, and continuous iteration.
        </h2>

        <p className="text-base sm:text-lg text-slate-400 font-light leading-relaxed">
          A overview of my engineering background, operating principles, and what drives my work every day.
        </p>
      </div>

      {/* Grid of Elegant About Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`p-6 rounded-2xl border ${card.color} bg-white/[0.02] backdrop-blur-md hover:bg-white/[0.04] transition-all duration-300 space-y-4 flex flex-col justify-between group`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/[0.04] text-slate-400 border border-white/[0.06]">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight">{card.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                  {card.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
