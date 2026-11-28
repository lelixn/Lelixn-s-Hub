"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  innerClassName?: string;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "var(--border)",
  innerClassName,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-card p-[1px] transition-all duration-300",
        className
      )}
      {...props}
    >
      {/* Background radial spotlight glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(250px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), var(--primary), transparent 80%)",
        }}
      />

      {/* Inner card content with semantic background */}
      <div
        className={cn(
          "relative h-full w-full rounded-[11px] bg-card text-card-foreground p-6 z-10 transition-colors duration-300 group-hover:bg-muted/40",
          innerClassName
        )}
      >
        <div className="relative z-20">
          {children}
        </div>
      </div>
    </div>
  );
}
