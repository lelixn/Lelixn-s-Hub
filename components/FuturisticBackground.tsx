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
      
      {/* Blueprint Grid Lines Background */}
      <div 
        className="absolute inset-0 opacity-40 dark:opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(var(--border) 1px, transparent 1px),
            linear-gradient(90deg, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          WebkitMaskImage: "radial-gradient(ellipse 1200px 800px at 50% 30%, black 40%, transparent 90%)",
          maskImage: "radial-gradient(ellipse 1200px 800px at 50% 30%, black 40%, transparent 90%)",
        }}
      />

      {/* Dotted Grid Accent */}
      <div 
        className="absolute inset-0 opacity-30 dark:opacity-15 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(var(--muted-foreground) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          WebkitMaskImage: "radial-gradient(circle 800px at 50% 40%, black 30%, transparent 95%)",
          maskImage: "radial-gradient(circle 800px at 50% 40%, black 30%, transparent 95%)",
        }}
      />

      {/* Subtle Mouse Following Spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-60 pointer-events-none"
        style={{
          background: `radial-gradient(500px circle at ${mouseCoords.x}px ${mouseCoords.y}px, var(--border), transparent 70%)`,
        }}
      />
    </div>
  );
}
