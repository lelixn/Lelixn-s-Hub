"use client";

import { useEffect, useRef } from "react";
import { AmbientField } from "./AmbientField";
import { DotGrid } from "./DotGrid";
import { CursorField } from "@/components/CursorField";

export function EngineeringCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleVisibility = () => {
      canvasRef.current?.setAttribute(
        "data-hidden",
        document.visibilityState === "hidden" ? "true" : "false",
      );
    };

    handleVisibility();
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
      <CursorField targetRef={canvasRef} />
    </div>
  );
}
