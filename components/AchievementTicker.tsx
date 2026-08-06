"use client";

import React from "react";

const TICKER_ITEMS = [
  { icon: "🏆", text: "AI Internship" },
  { icon: "🚀", text: "25+ GitHub Repositories" },
  { icon: "💻", text: "Full Stack Developer" },
  { icon: "☁", text: "AWS Learning" },
  { icon: "🤖", text: "AI Research" },
  { icon: "📱", text: "Mobile Engineer" },
  { icon: "⚡", text: "Spring Boot & React" },
  { icon: "🎓", text: "B.Tech CSE — 8.83 CGPA" },
];

export function AchievementTicker() {
  // Duplicate items for seamless infinite scroll
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-neutral-800/60 py-2.5 bg-neutral-950/40">
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-black to-transparent" />

      <div className="animate-marquee flex items-center gap-0 whitespace-nowrap">
        {doubled.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="inline-flex items-center gap-1.5 px-4 text-xs font-mono text-neutral-300">
              <span className="text-sm">{item.icon}</span>
              <span className="tracking-wide">{item.text}</span>
            </span>
            <span className="text-neutral-700 text-xs select-none px-1">•</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
