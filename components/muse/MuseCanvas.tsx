"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";
import {
  isWebGLAvailable,
  mountMuseScene,
  type MuseController,
} from "./museScene";
import { MuseFallback } from "./MuseFallback";

interface MuseCanvasProps {
  onControllerReady?: (controller: MuseController | null) => void;
  onRepulsorState?: (active: boolean) => void;
}

export function MuseCanvas({ onControllerReady, onRepulsorState }: MuseCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<MuseController | null>(null);
  const onRepulsorStateRef = useRef(onRepulsorState);
  const { resolvedTheme } = useTheme();
  const [webglOk, setWebglOk] = useState(true);

  onRepulsorStateRef.current = onRepulsorState;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    if (!isWebGLAvailable()) {
      setWebglOk(false);
      onControllerReady?.(null);
      return;
    }

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const noHoverQuery = window.matchMedia("(hover: none)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let controller: MuseController | null = null;
    try {
      const activeTheme = document.documentElement.classList.contains("light")
        ? "light"
        : "dark";

      controller = mountMuseScene(host, activeTheme, {
        reducedMotion: reducedQuery.matches,
        pointerTracking: !coarseQuery.matches && !noHoverQuery.matches,
        onRepulsorState: (active) => onRepulsorStateRef.current?.(active),
      });
    } catch {
      setWebglOk(false);
      onControllerReady?.(null);
      return;
    }

    controllerRef.current = controller;
    onControllerReady?.(controller);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || !controller) return;
      controller.resize(entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(host);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !controller) return;
        controller.setVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    intersectionObserver.observe(host);

    const syncMotion = () => {
      controller?.setReducedMotion(reducedQuery.matches);
    };
    const syncPointer = () => {
      controller?.setPointerTracking(!coarseQuery.matches && !noHoverQuery.matches);
    };

    reducedQuery.addEventListener("change", syncMotion);
    coarseQuery.addEventListener("change", syncPointer);
    noHoverQuery.addEventListener("change", syncPointer);

    return () => {
      reducedQuery.removeEventListener("change", syncMotion);
      coarseQuery.removeEventListener("change", syncPointer);
      noHoverQuery.removeEventListener("change", syncPointer);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controller?.dispose();
      controllerRef.current = null;
      onControllerReady?.(null);
    };
  }, [onControllerReady]);

  useEffect(() => {
    controllerRef.current?.setTheme(resolvedTheme);
  }, [resolvedTheme]);

  if (!webglOk) {
    return <MuseFallback />;
  }

  return (
    <div
      ref={hostRef}
      className="w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
