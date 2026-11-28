"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ResumeProvider } from "@/components/ResumeContext";
import { NoiseBackground } from "@/components/reactbits/NoiseBackground";
import { CadCrosshair } from "@/components/CadCrosshair";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  // Global reading/scroll progress indicator in pure monochrome
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <ResumeProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground relative">
        {/* Monochrome Noise & Grid Background */}
        <NoiseBackground />

        {/* Technical CAD Measurement Crosshair */}
        <CadCrosshair />

        {/* Scroll Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[100] origin-[0%]"
          style={{ scaleX }}
        />

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 relative z-10">{children}</main>

        {/* Footer */}
        <Footer />
      </div>
    </ResumeProvider>
  );
}
