"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export function HeroLightRay() {
  const rayX = useSpring(0, { stiffness: 80, damping: 20 });
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || reducedMotion) {
      setEnabled(false);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const windowWidth = window.innerWidth;
      // Calculate normalized X from -15px to +15px
      const offsetX = ((e.clientX - windowWidth / 2) / (windowWidth / 2)) * 15;
      rayX.set(offsetX);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [rayX]);

  return (
    <div className="pointer-events-none absolute -top-12 left-0 right-0 h-[480px] overflow-hidden select-none z-0">
      <motion.div
        className="w-full h-full flex justify-center"
        style={{ x: enabled ? rayX : 0 }}
      >
        {/* Dark Mode Light Shaft */}
        <div
          className="w-64 sm:w-80 h-full opacity-70 dark:block hidden"
          style={{
            background: "linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 50%, rgba(255, 255, 255, 0) 100%)",
            clipPath: "polygon(42% 0%, 58% 0%, 95% 100%, 5% 100%)",
            filter: "blur(12px)",
          }}
        />

        {/* Light Mode Light Shaft */}
        <div
          className="w-64 sm:w-80 h-full opacity-40 dark:hidden block"
          style={{
            background: "linear-gradient(180deg, rgba(0, 0, 0, 0.08) 0%, rgba(0, 0, 0, 0.02) 50%, rgba(0, 0, 0, 0) 100%)",
            clipPath: "polygon(42% 0%, 58% 0%, 95% 100%, 5% 100%)",
            filter: "blur(12px)",
          }}
        />
      </motion.div>
    </div>
  );
}
