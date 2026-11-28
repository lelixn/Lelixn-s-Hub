"use client";

import React from "react";

export function BlueprintCrosshair({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`select-none pointer-events-none text-muted-foreground font-mono text-[10px] flex items-center justify-center opacity-60 ${className}`}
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
      className={`select-none pointer-events-none font-mono text-[9px] uppercase tracking-widest text-muted-foreground border border-dashed border-border px-1.5 py-0.5 rounded ${className}`}
    >
      {text}
    </div>
  );
}

export function BlueprintMeasure({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`select-none pointer-events-none font-mono text-[9px] text-muted-foreground flex items-center gap-1 ${className}`}
    >
      <span>├── 100% SCALE ──┤</span>
    </div>
  );
}
