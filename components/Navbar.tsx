"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/ThemeProvider";
import { SITE_CONFIG } from "@/config/site";
import { Sun, Moon, Search, Terminal } from "lucide-react";

export function Navbar({ onToggleCommandPalette }: {
  onToggleCommandPalette: () => void;
}) {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Brand/Logo */}
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity flex items-center gap-2.5 no-underline group"
        >
          <div className="flex items-center justify-center w-7 h-7 rounded-md border border-border bg-muted text-foreground font-tech text-xs transition-colors">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <span className="font-tech text-sm tracking-tight">{SITE_CONFIG.name}</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="flex gap-3 items-center">
          <nav className="hidden md:flex gap-1 items-center bg-muted/50 border border-border p-1 rounded-full text-xs font-medium">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "relative px-3.5 py-1.5 rounded-full transition-colors no-underline duration-200 font-sans",
                    isActive ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 bg-background border border-border rounded-full z-[-1] shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Navigation Links */}
          <div className="flex md:hidden gap-2 items-center">
            {SITE_CONFIG.navLinks.slice(0, 3).map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    "text-xs font-medium px-2 py-1 rounded no-underline",
                    isActive ? "text-foreground font-semibold underline" : "text-muted-foreground"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Search Trigger */}
          <button
            className="px-2.5 py-1.5 border border-border bg-muted/40 text-muted-foreground hover:text-foreground rounded-lg text-xs cursor-pointer flex gap-2 items-center hover:bg-muted transition-colors"
            onClick={onToggleCommandPalette}
            title="Search (Cmd+K)"
          >
            <Search className="w-3.5 h-3.5" />
            <kbd className="font-tech text-[10px] bg-background px-1.5 py-0.5 rounded border border-border text-foreground">
              ⌘K
            </kbd>
          </button>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-lg border border-border bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            title={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`}
            aria-label="Toggle Theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
