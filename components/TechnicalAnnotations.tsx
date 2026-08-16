"use client";

import React from "react";

export function BlueprintCrosshair({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`select-none pointer-events-none text-neutral-600 dark:text-neutral-600 text-neutral-400 font-mono text-[10px] flex items-center justify-center opacity-60 ${className}`}
    >
      +
    </div>
  );
}

export function BlueprintTag({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`select-none pointer-events-none font-mono text-[9px] uppercase tracking-widest text-neutral-500 dark:text-neutral-500 text-neutral-400 border border-dashed border-neutral-800 dark:border-neutral-800 border-neutral-300 px-1.5 py-0.5 rounded ${className}`}
    >
      {text}
    </div>
  );
}

export function BlueprintMeasure({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`select-none pointer-events-none font-mono text-[9px] text-neutral-600 dark:text-neutral-600 text-neutral-400 flex items-center gap-1 ${className}`}
    >
      <span>├── 100% SCALE ──┤</span>
    </div>
  );
}
