"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal } from "lucide-react";
import { useState } from "react";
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
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Blog" },
  { href: "/connect", label: "Connect" },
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
          "text-neutral-500 transition-colors duration-200 ease-out",
          "hover:opacity-100 opacity-90",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-sm",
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
                "bg-neutral-900 border border-neutral-800",
                "text-[10px] font-mono font-semibold uppercase tracking-wider text-neutral-200",
                "shadow-[0_1px_0_0_rgba(255,255,255,0.04)_inset,0_8px_20px_-8px_rgba(0,0,0,0.6)]",
              ].join(" ")}
            >
              {tooltip}
            </span>
            <span
              className={[
                "absolute left-1/2 -translate-x-1/2 -top-1",
                "w-2 h-2 rotate-45",
                "bg-neutral-900 border-l border-t border-neutral-800",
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

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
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
            <span className="text-[9px] text-neutral-500 tracking-wider leading-tight">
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
                      ? "text-white bg-neutral-800 font-bold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div
            className={[
              "flex items-center",
              "before:content-[''] before:block before:w-px before:h-4 before:bg-neutral-800 before:mr-5",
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
          className="md:hidden flex flex-col gap-1 p-2 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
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
          className="md:hidden border-t border-neutral-800 bg-neutral-950 px-4 py-3 space-y-4"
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
                      ? "text-white bg-neutral-800 font-bold"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-neutral-800 pt-3 space-y-2">
            <p className="px-3 text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-600">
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
                      "group inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-neutral-800 bg-neutral-900/60",
                      "text-neutral-400 transition-colors duration-200 ease-out no-underline",
                      "hover:bg-neutral-900 hover:border-neutral-700",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950",
                      brandColor,
                    ].join(" ")}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-mono font-semibold text-neutral-300 group-hover:text-white transition-colors">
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
