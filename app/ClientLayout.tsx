"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { FuturisticBackground } from "@/components/FuturisticBackground";
import { JarvisLoader } from "@/components/JarvisLoader";
import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const pathname = usePathname();
  
  // Top scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 25,
    restDelta: 0.001
  });

  return (
    <>
      {/* Boot Loader Overlay */}
      <JarvisLoader />

      {/* Dynamic Background */}
      <FuturisticBackground />

      {/* Global Reading/Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary to-accent z-[100] origin-[0%]"
        style={{ scaleX }}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        setIsOpen={setIsCommandPaletteOpen}
      />
      
      <Navbar onToggleCommandPalette={() => setIsCommandPaletteOpen(!isCommandPaletteOpen)} />
      
      {/* Page Content Transitions */}
      <main className="flex-1 relative z-10">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
