"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import { SOCIAL_CONFIG } from "@/config/social";
import {
  GithubIcon,
  LinkedinIcon,
  HashnodeIcon,
} from "@/components/icons";
import { MagneticButton } from "@/components/reactbits/MagneticButton";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Journey" },
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

type BrandColorClass = string;

interface SocialNavItem {
  key: "github" | "linkedin" | "hashnode";
  label: string;
  tooltip: string;
  ariaLabel: string;
  url: string;
  Icon: React.ComponentType<{ className?: string }>;
  brandColor: BrandColorClass;
}

const SOCIAL_ITEMS: SocialNavItem[] = [
  {
    key: "github",
    label: "GitHub",
    tooltip: "GitHub",
    ariaLabel: "Open GitHub profile in new tab",
    url: SOCIAL_CONFIG.github.url,
    Icon: GithubIcon,
    brandColor: "group-hover:text-[#FAFAFA]",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    tooltip: "LinkedIn",
    ariaLabel: "Open LinkedIn profile in new tab",
    url: SOCIAL_CONFIG.linkedin.url,
    Icon: LinkedinIcon,
    brandColor: "group-hover:text-[#0A66C2]",
  },
  {
    key: "hashnode",
    label: "Hashnode",
    tooltip: "Technical Blog",
    ariaLabel: "Open Hashnode technical blog in new tab",
    url: SOCIAL_CONFIG.hashnode.url,
    Icon: HashnodeIcon,
    brandColor: "group-hover:text-[#2962FF]",
  },
];

function SocialIconLink({ item }: { item: SocialNavItem }) {
  const { Icon, url, ariaLabel, tooltip, brandColor, label, key } = item;
  return (
    <MagneticButton strength={0.18} key={key}>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={tooltip}
        className={[
          "group relative inline-flex items-center justify-center",
          "text-muted-foreground transition-colors duration-200 ease-out",
          "hover:opacity-100 opacity-90",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm",
          brandColor,
        ].join(" ")}
      >
        <span
          className={[
            "inline-flex transition-all duration-200 ease-out",
            "origin-center",
            "group-hover:scale-105 group-hover:-translate-y-px",
          ].join(" ")}
        >
          <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        </span>

        <span
          role="tooltip"
          className={[
            "pointer-events-none absolute left-1/2 -translate-x-1/2 top-full mt-2",
            "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
            "transition-all duration-150 ease-out",
            "translate-y-0 group-hover:translate-y-0.5 group-focus-within:translate-y-0.5",
            "z-50 whitespace-nowrap",
          ].join(" ")}
        >
          <span className="relative block">
            <span
              className={[
                "block px-2 py-1 rounded-md",
                "bg-secondary border border-border",
                "text-[10px] font-mono font-semibold uppercase tracking-wider text-foreground",
                "shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_8px_20px_-8px_rgba(0,0,0,0.6)]",
              ].join(" ")}
            >
              {tooltip}
            </span>
            <span
              className={[
                "absolute left-1/2 -translate-x-1/2 -top-1",
                "w-2 h-2 rotate-45",
                "bg-secondary border-l border-t border-border",
              ].join(" ")}
              aria-hidden="true"
            />
          </span>
        </span>

        <span className="sr-only">{label}</span>
      </a>
    </MagneticButton>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
    >
      {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity flex items-center gap-2.5 no-underline group font-mono"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-md border border-border bg-card text-primary font-bold text-xs transition-colors group-hover:border-primary/60">
            LP
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-bold tracking-tight uppercase">LELIEN PANDA</span>
            <span className="text-[9px] text-muted-foreground tracking-wider leading-tight">
              FULL STACK DEVELOPER
            </span>
          </div>
        </Link>

        {/* Desktop Cluster: Nav + Social */}
        <div className="hidden md:flex items-center gap-5 lg:gap-6">
          <nav className="flex items-center gap-1 text-xs font-mono">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "px-3 py-1.5 rounded-lg transition-colors no-underline",
                    isActive
                      ? "text-primary font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />

          <div
            className={[
              "flex items-center",
              "before:content-[''] before:block before:w-px before:h-4 before:bg-border before:mr-5",
              "gap-2.5 sm:gap-3",
            ].join(" ")}
            role="navigation"
            aria-label="Social links"
          >
            {SOCIAL_ITEMS.map((item) => (
              <SocialIconLink key={item.key} item={item} />
            ))}
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden flex flex-col gap-1 p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
        >
          <span
            className={`block w-4 h-0.5 bg-current transition-all ${
              mobileOpen ? "rotate-45 translate-y-1.5" : ""
            }`}
          />
          <span
            className={`block w-4 h-0.5 bg-current transition-all ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-4 h-0.5 bg-current transition-all ${
              mobileOpen ? "-rotate-45 -translate-y-1.5" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-border bg-background px-4 py-3 space-y-4"
        >
          <nav className="space-y-1" aria-label="Mobile navigation">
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
                  className={[
                    "block px-3 py-2 rounded-lg text-xs font-mono no-underline transition-colors",
                    isActive
                      ? "text-primary font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>

          <div className="border-t border-border pt-3 space-y-2">
            <p className="px-3 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
              Elsewhere
            </p>
            <div
              className="flex items-center flex-wrap gap-2.5 px-1"
              role="navigation"
              aria-label="Social links"
            >
              {SOCIAL_ITEMS.map((item) => {
                const { Icon, url, ariaLabel, label, brandColor } = item;
                return (
                  <a
                    key={item.key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={ariaLabel}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "group inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-border bg-secondary/60",
                      "text-muted-foreground transition-colors duration-200 ease-out no-underline",
                      "hover:bg-secondary hover:border-primary/40",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      brandColor,
                    ].join(" ")}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-mono font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                      {label}
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
