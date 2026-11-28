"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function HeroNameScanLine({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeScan, setActiveScan] = useState(false);
  const [lastTriggerTime, setLastTriggerTime] = useState(0);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);

      // Trigger scan line when within 180px, throttled to max once per 2.5s
      const now = Date.now();
      if (dist < 180 && now - lastTriggerTime > 2500) {
        setLastTriggerTime(now);
        setActiveScan(true);
        setTimeout(() => setActiveScan(false), 900);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [lastTriggerTime]);

  return (
    <div ref={containerRef} className="relative inline-block overflow-hidden">
      {/* Hero Name Heading */}
      {children}

      {/* Technical Scanning Line */}
      <AnimatePresence>
        {activeScan && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 0.6, x: "100%" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-y-0 w-full flex items-center justify-center z-0 select-none"
          >
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/80 dark:via-white/80 via-black/60 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
