"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Navbar({ onToggleCommandPalette }: {
  onToggleCommandPalette: () => void;
}) {
  const pathname = usePathname();
  
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.05] bg-[#030014]/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-white hover:text-primary transition-colors flex items-center gap-2 group"
        >
          {/* Futuristic Programmatic Blinking Terminal Prompt Logo Icon */}
          <div className="flex items-center justify-center w-6 h-6 rounded-lg border border-white/[0.08] bg-black/40 font-mono text-xs text-primary group-hover:text-accent group-hover:border-primary/35 transition-all duration-300 relative shadow-[0_0_8px_rgba(139,92,246,0.15)] flex-shrink-0">
            <span className="text-[10px] font-extrabold text-glow-purple">&gt;</span>
            <span className="text-[10px] font-extrabold animate-pulse -ml-0.5 text-glow-purple">_</span>
            <div className="absolute inset-0 rounded-lg bg-primary/5 opacity-50 pointer-events-none" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 group-hover:from-primary group-hover:to-accent transition-all duration-300 font-mono">
            Lelin Panda
          </span>
        </Link>

        <div className="flex gap-4 items-center">
          <div className="hidden md:flex gap-1 items-center bg-white/[0.02] border border-white/[0.05] p-1 rounded-full">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors no-underline duration-300",
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 bg-primary/20 border border-primary/30 rounded-full z-[-1]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile indicator for navigation link */}
          <div className="flex md:hidden gap-3 items-center">
            {navLinks.slice(0, 3).map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-xs font-semibold px-2 py-1 rounded no-underline",
                    isActive ? "text-primary" : "text-slate-400"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <button
            className="px-3 py-1.5 border border-white/[0.08] bg-white/[0.02] text-slate-400 rounded-lg text-sm cursor-pointer flex gap-2 items-center hover:bg-primary/10 hover:text-white hover:border-primary/30 transition-all duration-300 shadow-sm"
            onClick={onToggleCommandPalette}
            title="Toggle Command Palette (Ctrl+K)"
          >
            <span className="text-xs uppercase font-semibold text-slate-500 tracking-wider">Search</span>
            <kbd className="font-mono text-[10px] bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-slate-300 select-none">
              ⌘K
            </kbd>
          </button>
        </div>
      </div>
    </nav>
  );
}
