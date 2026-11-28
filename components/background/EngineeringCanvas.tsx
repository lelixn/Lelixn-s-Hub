"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { AmbientField } from "./AmbientField";
import { DotGrid } from "./DotGrid";
import { FloatingPanels } from "./FloatingPanels";
import { CursorField } from "@/components/CursorField";

export function EngineeringCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleVisibility = () => {
      canvasRef.current?.setAttribute(
        "data-hidden",
        document.visibilityState === "hidden" ? "true" : "false",
      );
    };

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  return (
    <div
      ref={canvasRef}
      className="engineering-canvas"
      data-engineering-canvas
      aria-hidden="true"
    >
      <AmbientField />
      <DotGrid />
      {pathname === "/" && <FloatingPanels />}
      <CursorField targetRef={canvasRef} />
    </div>
  );
}
