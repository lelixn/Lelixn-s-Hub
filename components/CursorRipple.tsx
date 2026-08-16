"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CursorRipple() {
  const [enabled, setEnabled] = useState(false);

  // Smooth springs for cursor tracking
  const cursorX = useSpring(-200, { stiffness: 200, damping: 25 });
  const cursorY = useSpring(-200, { stiffness: 200, damping: 25 });

  useEffect(() => {
    // Check if device supports fine mouse pointer and reduced-motion is disabled
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {/* Dark Mode Subtle Radial Ripple Field */}
      <motion.div
        className="absolute w-[320px] h-[320px] -mt-[160px] -ml-[160px] rounded-full dark:block hidden"
        style={{
          x: cursorX,
          y: cursorY,
          background: `radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.015) 45%, transparent 70%)`,
          backdropFilter: "blur(0.5px)",
        }}
      />

      {/* Light Mode Subtle Radial Ripple Field */}
      <motion.div
        className="absolute w-[320px] h-[320px] -mt-[160px] -ml-[160px] rounded-full dark:hidden block"
        style={{
          x: cursorX,
          y: cursorY,
          background: `radial-gradient(circle, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.01) 45%, transparent 70%)`,
          backdropFilter: "blur(0.5px)",
        }}
      />
    </div>
  );
}
