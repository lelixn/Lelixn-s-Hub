"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function CadCrosshair() {
  const [enabled, setEnabled] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const crosshairX = useSpring(-100, { stiffness: 400, damping: 30 });
  const crosshairY = useSpring(-100, { stiffness: 400, damping: 30 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || reducedMotion) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      crosshairX.set(e.clientX);
      crosshairY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          'a, button, input, textarea, select, [role="button"], [data-bounce-card], label'
        );
        setIsHoveringInteractive(!!interactive);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [crosshairX, crosshairY]);

  if (!enabled || isHoveringInteractive) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 select-none text-muted-foreground opacity-60"
      style={{
        x: crosshairX,
        y: crosshairY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Horizontal Line */}
        <line x1="2" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        {/* Vertical Line */}
        <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
        {/* Center Dot */}
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    </motion.div>
  );
}
