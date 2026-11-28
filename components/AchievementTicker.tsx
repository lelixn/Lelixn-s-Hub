"use client";

import React from "react";

const REAL_ACHIEVEMENTS = [
  { label: "B.Tech CSE (8.83 CGPA)", detail: "Centurion University" },
  { label: "Web Developer Intern", detail: "CodSoft" },
  { label: "GitHub Profile Active", detail: "@lelixn" },
  { label: "ResourceFlow Enterprise Platform", detail: "Angular + Spring Boot" },
  { label: "TinyVault Credentials App", detail: "React Native + TS" },
  { label: "Full Stack & Systems Stack", detail: "React, Spring Boot, Go" },
];

export function AchievementTicker() {
  // Triple items for continuous smooth infinite marquee across wide screens
  const tickerSequence = [...REAL_ACHIEVEMENTS, ...REAL_ACHIEVEMENTS, ...REAL_ACHIEVEMENTS];

  return (
    <div
      role="region"
      aria-label="Key Achievements Ticker"
      tabIndex={0}
      className="relative overflow-hidden border-y border-border py-2 bg-secondary/60 group focus:outline-none focus:ring-1 focus:ring-primary select-none"
    >
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-l from-background to-transparent" />

      <div className="animate-marquee group-hover:[animation-play-state:paused] group-focus:[animation-play-state:paused] flex items-center whitespace-nowrap">
        {tickerSequence.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="inline-flex items-center gap-2 px-3 text-[11px] font-mono text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <span className="font-semibold text-foreground">{item.label}</span>
              <span className="text-muted-foreground text-[10px]">({item.detail})</span>
            </span>
            <span className="text-muted-foreground text-[10px] select-none px-2.5">
              /
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
