"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface HeroMotionProps {
  children: React.ReactNode;
}

export function HeroMotion({ children }: HeroMotionProps) {
  const scope = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set("[data-hero-gsap]", { clearProps: "all" });
        return;
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          "[data-hero-gsap='eyebrow']",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
        )
        .fromTo(
          "[data-hero-gsap='identity']",
          { autoAlpha: 0, y: 18, clipPath: "inset(0 0 100% 0)" },
          { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.8 },
          "-=0.25",
        )
        .fromTo(
          "[data-hero-gsap='actions']",
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55 },
          "-=0.25",
        )
        .fromTo(
          "[data-hero-gsap='panel']",
          { autoAlpha: 0, x: 22, y: 8 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.7 },
          "-=0.55",
        );
    }, scope);

    return () => context.revert();
  }, []);

  return (
    <div ref={scope} className="contents">
      {children}
    </div>
  );
}
