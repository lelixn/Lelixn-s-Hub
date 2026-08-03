"use client";

import React, { useEffect, useState } from "react";

export function FuturisticBackground() {
  const [mouseCoords, setMouseCoords] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-background pointer-events-none select-none transition-colors duration-200">
      
      {/* Adaptive Blueprint Grid Lines (Visible in Light & Dark Mode) */}
      <div 
        className="absolute inset-0 opacity-70 dark:opacity-40 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(var(--blueprint-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--blueprint-line) 1px, transparent 1px)
          `,
          backgroundSize: "36px 36px",
          WebkitMaskImage: "radial-gradient(ellipse 1400px 900px at 50% 30%, black 50%, transparent 95%)",
          maskImage: "radial-gradient(ellipse 1400px 900px at 50% 30%, black 50%, transparent 95%)",
        }}
      />

      {/* Dotted Blueprint Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-50 dark:opacity-25 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--blueprint-accent) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          WebkitMaskImage: "radial-gradient(circle 900px at 50% 40%, black 40%, transparent 95%)",
          maskImage: "radial-gradient(circle 900px at 50% 40%, black 40%, transparent 95%)",
        }}
      />

      {/* Mouse Interactive Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-40 dark:opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mouseCoords.x}px ${mouseCoords.y}px, var(--blueprint-accent), transparent 70%)`,
        }}
      />
    </div>
  );
}
