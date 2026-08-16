"use client";

import React from "react";
import { CursorRipple } from "@/components/CursorRipple";

export function NoiseBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Blueprint Technical Grid Pattern (Dark Mode) */}
      <div
        className="absolute inset-0 dark:block hidden opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px)
          `,
          backgroundSize: "36px 36px",
        }}
      />

      {/* Blueprint Technical Grid Pattern (Light Mode) */}
      <div
        className="absolute inset-0 dark:hidden block opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "36px 36px",
        }}
      />

      {/* Cursor Ripple Effect */}
      <CursorRipple />
    </div>
  );
}
