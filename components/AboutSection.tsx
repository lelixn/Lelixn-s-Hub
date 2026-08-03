"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Compass,
  Target,
  ShieldCheck,
  Zap,
  Sparkles,
} from "lucide-react";

export function AboutSection() {
  const cards = [
    {
      title: "Who I Am",
      badge: "Background",
      icon: User,
      description: "Software engineer focused on web architecture, full-stack systems, and clean user-centric interfaces. Driven by curiosity and code craftsmanship.",
    },
    {
      title: "My Story",
      badge: "Journey",
      icon: Compass,
      description: "Began with Java & web fundamentals. Expanded into full-stack JavaScript/TypeScript ecosystems, building real-time dashboards, browser utilities, and backend microservices.",
    },
    {
      title: "Current Focus",
      badge: "R&D",
      icon: Target,
      description: "Building production-grade web systems, distributed backend services, and scalable web apps while refining system architecture patterns.",
    },
    {
      title: "What I'm Seeking",
      badge: "Opportunity",
      icon: Sparkles,
      description: "Software engineering roles in high-craft engineering teams where I can contribute to scalable products, solve complex problems, and ship quality software.",
    },
    {
      title: "Engineering Principles",
      badge: "Methodology",
      icon: ShieldCheck,
      description: "Prioritizing strict type safety, modular design, clean separation of concerns, defensive programming, and readable maintainable code.",
    },
    {
      title: "Core Values",
      badge: "Philosophy",
      icon: Zap,
      description: "Simplicity over unnecessary complexity, empathy for users, continuous learning, and an unyielding standard for execution quality.",
    },
  ];

  return (
    <section className="space-y-10">
      {/* Editorial Header */}
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-border bg-muted text-muted-foreground text-xs font-tech">
          <span className="w-1.5 h-1.5 rounded-full bg-foreground" />
          <span>EDITORIAL PROFILE</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight leading-tight">
          Craftsmanship, architecture, and continuous iteration.
        </h2>

        <p className="text-base text-muted-foreground font-sans font-light leading-relaxed">
          An overview of my engineering background, core operating principles, and technical goals.
        </p>
      </div>

      {/* Grid of Minimal About Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="p-5 rounded-xl border border-border bg-card hover:border-foreground/40 transition-all duration-200 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg border border-border bg-muted flex items-center justify-center text-foreground">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-tech font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-border bg-muted text-muted-foreground">
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground tracking-tight">{card.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed font-sans">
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
