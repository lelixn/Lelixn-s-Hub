"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal } from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Blog" },
  { href: "/research", label: "Research" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

        {/* Brand / Logo */}
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-white hover:opacity-80 transition-opacity flex items-center gap-2.5 no-underline group font-mono"
        >
          <div className="flex items-center justify-center w-7 h-7 rounded-lg border border-neutral-800 bg-neutral-900 text-white transition-colors group-hover:border-neutral-700">
            <Terminal className="w-3.5 h-3.5 text-neutral-200" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-tight uppercase">LELIEN PANDA</span>
            <span className="text-[9px] text-neutral-500 tracking-wider leading-tight">FULL STACK DEVELOPER</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 text-xs font-mono">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-lg transition-colors no-underline ${
                  isActive
                    ? "text-white bg-neutral-800 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden flex flex-col gap-1 p-2 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span className={`block w-4 h-0.5 bg-current transition-all ${mobileOpen ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block w-4 h-0.5 bg-current transition-all ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-4 h-0.5 bg-current transition-all ${mobileOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950 px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-lg text-xs font-mono no-underline transition-colors ${
                  isActive
                    ? "text-white bg-neutral-800 font-bold"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
