"use client";

import React from "react";

const REAL_ACHIEVEMENTS = [
  { label: "B.Tech CSE (8.83 CGPA)", detail: "Centurion University" },
  { label: "Web Developer Intern", detail: "CodSoft" },
  { label: "25+ Public Repositories", detail: "GitHub @lelixn" },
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
      className="relative overflow-hidden border-y border-neutral-800/80 dark:border-neutral-800/80 border-neutral-200 py-2 bg-neutral-950/60 dark:bg-neutral-950/60 bg-neutral-100/80 group focus:outline-none focus:ring-1 focus:ring-neutral-400 select-none"
    >
      {/* Fade edges for dark mode */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-r dark:from-black dark:to-transparent from-neutral-100 to-transparent hidden dark:block" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-l dark:from-black dark:to-transparent from-neutral-100 to-transparent hidden dark:block" />

      {/* Fade edges for light mode */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-r from-[#fbfbf9] to-transparent dark:hidden block" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-l from-[#fbfbf9] to-transparent dark:hidden block" />

      <div className="animate-marquee group-hover:[animation-play-state:paused] group-focus:[animation-play-state:paused] flex items-center whitespace-nowrap">
        {tickerSequence.map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="inline-flex items-center gap-2 px-3 text-[11px] font-mono text-neutral-300 dark:text-neutral-300 text-neutral-700">
              <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-white bg-black shrink-0" />
              <span className="font-semibold text-white dark:text-white text-neutral-900">{item.label}</span>
              <span className="text-neutral-500 text-[10px]">({item.detail})</span>
            </span>
            <span className="text-neutral-700 dark:text-neutral-700 text-neutral-300 text-[10px] select-none px-2.5">
              /
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
