"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function JarvisLoader() {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  const bootLogs = [
    "INITIALIZING LELIN PANDA PORTFOLIO v2.4.0...",
    "MAPPING PORTFOLIO NEURAL INTERFACE...",
    "CONNECTING GITHUB ENDPOINTS [lelienpanda]... OK",
    "RESOLVING DEVELOPER PROFILE DATA... OK",
    "ESTABLISHING SECURE GATEWAY... OK",
    "BOOTING CANVAS GRAPHICS INTERFACE... OK",
    "CALIBRATING SPOTLIGHT GLOW CHANNELS... OK",
    "AUTHENTICATING HOST PROTOCOL... SECURE",
    "SYSTEM STATUS: ONLINE / READY",
  ];

  useEffect(() => {
    // Check if user has already visited in this session
    const hasVisited = sessionStorage.getItem("visited_lelien_portfolio");
    if (hasVisited) {
      setIsVisible(false);
      return;
    }

    let progressTimer: NodeJS.Timeout;
    let logIndex = 0;

    // Simulate logs output matching progress speed (steady over ~3.5 seconds)
    const logInterval = setInterval(() => {
      if (logIndex < bootLogs.length) {
        setLogs((prev) => [...prev, bootLogs[logIndex]]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 360);

    // Simulate progress timer (takes roughly 3.2 to 3.6 seconds to reach 100)
    const runProgress = () => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          clearInterval(logInterval);
          // Fades out and stores session flag
          setTimeout(() => {
            setIsVisible(false);
            sessionStorage.setItem("visited_lelien_portfolio", "true");
          }, 500);
          return 100;
        }
        // Smaller incremental steps (average ~4% per step)
        const increment = Math.floor(Math.random() * 5) + 2;
        return Math.min(prev + increment, 100);
      });
    };

    progressTimer = setInterval(runProgress, 130);

    return () => {
      clearInterval(progressTimer);
      clearInterval(logInterval);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, y: typeof window !== "undefined" ? -window.innerHeight : -800 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 bg-[#030012] z-[99999] flex flex-col items-center justify-between p-8 overflow-hidden select-none font-mono"
        style={{
          boxShadow: "inset 0 0 100px rgba(139, 92, 246, 0.15)",
        }}
      >
        {/* Load Google Pixel Font */}
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />

        {/* CSS Keyframes for Robot Leg Swinging & Radar Rings */}
        <style dangerouslySetInnerHTML={{ __html: `
          .pixel-font {
            font-family: 'Press Start 2P', monospace;
          }
          @keyframes leg-swing-left {
            0%, 100% { transform: rotate(-28deg) translateY(0); }
            50% { transform: rotate(28deg) translateY(-2px); }
          }
          @keyframes leg-swing-right {
            0%, 100% { transform: rotate(28deg) translateY(-2px); }
            50% { transform: rotate(-28deg) translateY(0); }
          }
          @keyframes bot-bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
          }
          @keyframes pulse-beam {
            0%, 100% { opacity: 0.15; }
            50% { opacity: 0.35; }
          }
          .animate-leg-left {
            animation: leg-swing-left 0.4s infinite ease-in-out;
            transform-origin: 10px 17px;
          }
          .animate-leg-right {
            animation: leg-swing-right 0.4s infinite ease-in-out;
            transform-origin: 14px 17px;
          }
          .animate-bot-body {
            animation: bot-bounce 0.4s infinite ease-in-out;
          }
        `}} />

        {/* Ambient Grid overlay */}
        <div className="absolute inset-0 bg-dot-grid opacity-30 pointer-events-none" />

        {/* Header Bar */}
        <div className="w-full max-w-4xl flex items-center justify-between border-b border-white/[0.05] pb-4 z-10">
          <div className="flex gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Lelixn Neural Terminal</span>
        </div>

        {/* Center: Running Bot & Concentric Scanner Loops */}
        <div className="relative flex flex-col items-center justify-center flex-1 w-full max-w-md z-10">
          
          {/* Outer concentric radar scanner loops */}
          <div className="absolute w-64 h-64 border border-dashed border-primary/20 rounded-full animate-[spin_12s_linear_infinite]" />
          <div className="absolute w-56 h-56 border border-dashed border-accent/25 rounded-full animate-[spin_8s_linear_infinite_reverse]" />
          <div className="absolute w-44 h-44 border border-dashed border-primary/10 rounded-full animate-pulse" />

          {/* Glowing background spotlight sphere */}
          <div className="absolute w-40 h-40 rounded-full bg-primary/10 blur-3xl pointer-events-none animate-pulse" />

          {/* Running Vector Robot Bot */}
          <div className="relative w-24 h-24 flex items-center justify-center">
            <svg
              className="w-full h-full text-primary animate-bot-body"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {/* Robot Head & Body */}
              <rect x="6" y="6" width="12" height="11" rx="2" fill="#0d0a21" stroke="#8b5cf6" />
              {/* Antenna */}
              <line x1="12" y1="6" x2="12" y2="3" stroke="#8b5cf6" />
              <circle cx="12" cy="2.5" r="1" fill="#06b6d4" stroke="#06b6d4" />
              {/* Glowing Visor Eye */}
              <line x1="8" y1="10" x2="16" y2="10" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" className="animate-pulse" />
              {/* Ear/Bolts */}
              <rect x="4.5" y="9" width="1.5" height="3" rx="0.5" fill="#8b5cf6" />
              <rect x="18" y="9" width="1.5" height="3" rx="0.5" fill="#8b5cf6" />
              {/* Dynamic Left Leg */}
              <path d="M9 17v4h-2" stroke="#8b5cf6" strokeLinecap="round" className="animate-leg-left" />
              {/* Dynamic Right Leg */}
              <path d="M15 17v4h2" stroke="#8b5cf6" strokeLinecap="round" className="animate-leg-right" />
            </svg>
          </div>
          
          <span className="text-glow-purple font-bold tracking-widest text-white uppercase mt-6 text-sm">
            Booting System...
          </span>
        </div>

        {/* Bottom: Diagnostics Output & Loading Ticker */}
        <div className="w-full max-w-4xl space-y-6 z-10">
          
          {/* Diagnostic Boot Logs Container */}
          <div className="h-28 overflow-y-auto border border-white/[0.04] bg-black/40 p-4 rounded-xl font-mono text-[9px] text-slate-400 space-y-1.5 scrollbar-thin">
            {logs.map((log, idx) => (
              <div key={idx} className="flex gap-2 items-center leading-tight">
                <span className="text-primary font-semibold font-mono">&gt;</span>
                <span>{log}</span>
              </div>
            ))}
          </div>

          {/* Loading status details */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/[0.05] pt-4">
            <div className="flex flex-col items-center md:items-start gap-1">
              <span className="pixel-font text-[14px] text-white tracking-widest leading-none">
                LELIXN
              </span>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest mt-1">
                SYSTEM INTERRUPT REGISTERED
              </span>
            </div>

            {/* Glowing progress percent value */}
            <div className="flex items-baseline gap-2">
              <span className="pixel-font text-[24px] text-primary text-glow-purple leading-none font-extrabold">
                {progress.toString().padStart(3, "0")}
              </span>
              <span className="pixel-font text-[10px] text-slate-500 leading-none">%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
