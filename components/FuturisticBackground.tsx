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
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#030012] pointer-events-none select-none">
      
      {/* SaaS Top-Center Glow Spotlight (Indigo/Purple) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 1200px 600px at 50% 0%, rgba(139, 92, 246, 0.16) 0%, rgba(99, 102, 241, 0.03) 60%, transparent 100%)"
        }}
      />

      {/* SaaS Center/Middle Glow Spotlight (Neon Cyan) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle 800px at 50% 45%, rgba(6, 182, 212, 0.08) 0%, rgba(6, 182, 212, 0.01) 50%, transparent 100%)"
        }}
      />

      {/* SaaS Bottom-Left Glow Spotlight (Deep Space Violet) */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle 600px at 15% 85%, rgba(139, 92, 246, 0.05) 0%, transparent 100%)"
        }}
      />

      {/* SaaS Fine Line Grid with Top-Center Radial Fade Mask */}
      <div 
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          WebkitMaskImage: "radial-gradient(ellipse 1000px 600px at 50% 25%, black 40%, transparent 95%)",
          maskImage: "radial-gradient(ellipse 1000px 600px at 50% 25%, black 40%, transparent 95%)",
        }}
      />

      {/* SaaS Dotted Grid Overlay with Center Fade Mask */}
      <div 
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(rgba(139, 92, 246, 0.1) 1.5px, transparent 1.5px)",
          backgroundSize: "30px 30px",
          WebkitMaskImage: "radial-gradient(circle 800px at 50% 40%, black 50%, transparent 100%)",
          maskImage: "radial-gradient(circle 800px at 50% 40%, black 50%, transparent 100%)",
        }}
      />

      {/* Mouse-Following Interactive Cursor Beam */}
      <div
        className="absolute inset-0 transition-opacity duration-300 opacity-80 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mouseCoords.x}px ${mouseCoords.y}px, rgba(139, 92, 246, 0.05), rgba(6, 182, 212, 0.02) 40%, transparent 80%)`,
        }}
      />

      {/* Ambient Drifting Glow Blobs (Subtle motion) */}
      <div className="absolute top-[10%] left-[20%] w-[450px] h-[450px] rounded-full bg-primary/4 blur-[120px] animate-float-slow pointer-events-none" />
      <div className="absolute top-[50%] right-[15%] w-[550px] h-[550px] rounded-full bg-accent/4 blur-[140px] animate-float-delayed pointer-events-none" />

      {/* Subtle bottom vignette to blend page bottom into deep dark */}
      <div className="absolute bottom-0 left-0 right-0 h-[25vh] bg-gradient-to-t from-[#030012] to-transparent pointer-events-none" />
    </div>
  );
}
