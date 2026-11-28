"use client";

import { RefObject, useEffect } from "react";

interface CursorFieldProps {
  targetRef: RefObject<HTMLDivElement>;
}

export function CursorField({ targetRef }: CursorFieldProps) {
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isTouch || reducedMotion) {
      return;
    }

    let frame = 0;
    let nextX = window.innerWidth / 2;
    let nextY = window.innerHeight / 2;

    const renderPointer = () => {
      frame = 0;
      const target = targetRef.current;
      if (!target) return;

      target.style.setProperty("--pointer-x", `${nextX}px`);
      target.style.setProperty("--pointer-y", `${nextY}px`);
      target.style.setProperty("--parallax-x", `${(nextX / window.innerWidth - 0.5) * 2}`);
      target.style.setProperty("--parallax-y", `${(nextY / window.innerHeight - 0.5) * 2}`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!frame) {
        frame = window.requestAnimationFrame(renderPointer);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [targetRef]);

  return null;
}
