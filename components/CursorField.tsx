"use client";

import { RefObject, useEffect, useRef } from "react";

interface CursorFieldProps {
  targetRef: RefObject<HTMLDivElement>;
}

interface Palette {
  dotR: number;
  dotG: number;
  dotB: number;
  dotBaseAlpha: number;
  accentR: number;
  accentG: number;
  accentB: number;
  dotActiveAlpha: number;
  coreAlpha: number;
  midAlpha: number;
  outerAlpha: number;
  wakeAlpha: number;
  rippleAlpha: number;
  rippleGlowAlpha: number;
}

interface ClickRipple {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  startRadius: number;
  maxRadius: number;
}

interface ActiveDot {
  gx: number;
  gy: number;
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
  radius: number;
}

const DARK_PALETTE: Palette = {
  dotR: 218,
  dotG: 228,
  dotB: 214,
  dotBaseAlpha: 0.2,
  accentR: 183,
  accentG: 243,
  accentB: 74,
  dotActiveAlpha: 0.88,
  coreAlpha: 0.115,
  midAlpha: 0.052,
  outerAlpha: 0.02,
  wakeAlpha: 0.065,
  rippleAlpha: 0.26,
  rippleGlowAlpha: 0.045,
};

const LIGHT_PALETTE: Palette = {
  dotR: 38,
  dotG: 50,
  dotB: 35,
  dotBaseAlpha: 0.24,
  accentR: 92,
  accentG: 138,
  accentB: 18,
  dotActiveAlpha: 0.78,
  coreAlpha: 0.105,
  midAlpha: 0.046,
  outerAlpha: 0.018,
  wakeAlpha: 0.055,
  rippleAlpha: 0.22,
  rippleGlowAlpha: 0.038,
};

const MAX_RIPPLES = 2;
const BUBBLE_BASE_RADIUS = 136;
const DOT_INFLUENCE_RADIUS = 152;
const MAX_DOT_DISPLACEMENT = 5.2;
const IDLE_FADE_DELAY_MS = 950;
const BASE_DOT_RADIUS = 1.05;
const RIPPLE_BAND_WIDTH = 26;

function readPalette(): Palette {
  return document.documentElement.classList.contains("light")
    ? LIGHT_PALETTE
    : DARK_PALETTE;
}

function getGridSpacing(width: number): number {
  return width <= 700 ? 24 : 28;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function CursorField({ targetRef }: CursorFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = targetRef.current;
    if (!canvas || !container) return;

    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const noHoverQuery = window.matchMedia("(hover: none)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const baseCanvas = document.createElement("canvas");
    const baseCtx = baseCanvas.getContext("2d", { alpha: true });
    if (!baseCtx) return;

    let active = false;
    let isHidden = document.visibilityState === "hidden";
    let palette: Palette = readPalette();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 28;
    let origin = 14;
    let cols = 0;
    let rows = 0;

    let rafId = 0;
    let lastFrameTime = 0;
    let lastMoveTime = 0;
    let phase = 0;

    let hasPointer = false;
    let targetX = 0;
    let targetY = 0;
    let posX = 0;
    let posY = 0;
    let lagX = 0;
    let lagY = 0;
    let vx = 0;
    let vy = 0;
    let intensity = 0;
    let targetIntensity = 0;

    const ripples: ClickRipple[] = [];
    const activeDots: ActiveDot[] = [];
    const seenDotIndices = new Set<number>();

    const buildBaseGrid = () => {
      if (width <= 0 || height <= 0) return;

      spacing = getGridSpacing(width);
      origin = spacing / 2;
      cols = Math.ceil((width - origin) / spacing) + 1;
      rows = Math.ceil((height - origin) / spacing) + 1;

      baseCanvas.width = Math.max(1, Math.round(width * dpr));
      baseCanvas.height = Math.max(1, Math.round(height * dpr));

      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.clearRect(0, 0, width, height);
      baseCtx.fillStyle = `rgba(${palette.dotR}, ${palette.dotG}, ${palette.dotB}, ${palette.dotBaseAlpha})`;
      baseCtx.beginPath();

      for (let r = 0; r < rows; r++) {
        const y = origin + r * spacing;
        if (y > height + spacing) break;
        for (let c = 0; c < cols; c++) {
          const x = origin + c * spacing;
          if (x > width + spacing) break;
          baseCtx.moveTo(x + BASE_DOT_RADIUS, y);
          baseCtx.arc(x, y, BASE_DOT_RADIUS, 0, Math.PI * 2);
        }
      }

      baseCtx.fill();
    };

    const drawStatic = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      if (baseCanvas.width > 0 && baseCanvas.height > 0) {
        ctx.drawImage(baseCanvas, 0, 0, width, height);
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      buildBaseGrid();
      drawStatic();
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
    };

    const evaluateDot = (
      col: number,
      row: number,
      now: number,
      useBubble: boolean,
    ) => {
      if (col < 0 || row < 0 || col >= cols || row >= rows) return;
      const key = row * cols + col;
      if (seenDotIndices.has(key)) return;
      seenDotIndices.add(key);

      const gx = origin + col * spacing;
      const gy = origin + row * spacing;

      let totalGlow = 0;
      let dispX = 0;
      let dispY = 0;

      if (useBubble) {
        const dx = gx - posX;
        const dy = gy - posY;
        const dist = Math.hypot(dx, dy);
        if (dist < DOT_INFLUENCE_RADIUS) {
          const norm = dist / DOT_INFLUENCE_RADIUS;
          const falloff = Math.pow(1 - norm, 1.65);
          totalGlow += falloff * intensity;

          const invDist = dist > 0.001 ? 1 / dist : 0;
          const nx = dx * invDist;
          const ny = dy * invDist;

          // Smooth surface-tension lens shift: 0 at center, subtle peak mid-bubble, 0 at edge.
          const meniscus = Math.sin(norm * Math.PI) * 3.6 * intensity;
          const wake = falloff * 0.2 * intensity;

          dispX += nx * meniscus + vx * wake;
          dispY += ny * meniscus + vy * wake;
        }
      }

      for (let i = 0; i < ripples.length; i++) {
        const ripple = ripples[i];
        const p = (now - ripple.startTime) / ripple.duration;
        if (p < 0 || p >= 1) continue;

        const ease = 1 - Math.pow(1 - p, 3);
        const radius = ripple.startRadius + (ripple.maxRadius - ripple.startRadius) * ease;
        const rdx = gx - ripple.x;
        const rdy = gy - ripple.y;
        const rDist = Math.hypot(rdx, rdy);
        const delta = Math.abs(rDist - radius);

        if (delta < RIPPLE_BAND_WIDTH) {
          const band = 1 - delta / RIPPLE_BAND_WIDTH;
          const wave = band * band * (1 - p) * (1 - p);
          totalGlow += wave * 0.85;

          if (rDist > 0.001) {
            const push = wave * 3.1;
            dispX += (rdx / rDist) * push;
            dispY += (rdy / rDist) * push;
          }
        }
      }

      const dispMag = Math.hypot(dispX, dispY);
      if (totalGlow <= 0.015 && dispMag <= 0.08) return;

      if (dispMag > MAX_DOT_DISPLACEMENT) {
        const scale = MAX_DOT_DISPLACEMENT / dispMag;
        dispX *= scale;
        dispY *= scale;
      }

      const glowClamped = clamp01(totalGlow);
      const colorMix = clamp01(totalGlow * 1.15);

      activeDots.push({
        gx,
        gy,
        x: gx + dispX,
        y: gy + dispY,
        r: Math.round(lerp(palette.dotR, palette.accentR, colorMix)),
        g: Math.round(lerp(palette.dotG, palette.accentG, colorMix)),
        b: Math.round(lerp(palette.dotB, palette.accentB, colorMix)),
        alpha: lerp(palette.dotBaseAlpha, palette.dotActiveAlpha, glowClamped),
        radius: BASE_DOT_RADIUS + glowClamped * 0.92,
      });
    };

    const renderFrame = (now: number) => {
      rafId = 0;

      if (!active || isHidden) {
        lastFrameTime = 0;
        return;
      }

      const dt = lastFrameTime
        ? Math.min((now - lastFrameTime) / 16.667, 3)
        : 1;
      lastFrameTime = now;
      phase += dt * 0.016;

      if (now - lastMoveTime > IDLE_FADE_DELAY_MS) {
        targetIntensity = 0;
      }

      if (hasPointer) {
        const prevX = posX;
        const prevY = posY;
        const followFactor = 1 - Math.pow(1 - 0.17, dt);
        const lagFactor = 1 - Math.pow(1 - 0.085, dt);

        posX += (targetX - posX) * followFactor;
        posY += (targetY - posY) * followFactor;
        lagX += (posX - lagX) * lagFactor;
        lagY += (posY - lagY) * lagFactor;

        const dx = posX - prevX;
        const dy = posY - prevY;
        const velBlend = 1 - Math.pow(1 - 0.28, dt);
        vx = lerp(vx, dx, velBlend);
        vy = lerp(vy, dy, velBlend);
      }

      const speed = Math.hypot(vx, vy);
      const intensityRate = targetIntensity > intensity ? 0.15 : 0.042;
      const intensityStep = 1 - Math.pow(1 - intensityRate, dt);
      intensity = lerp(intensity, targetIntensity, intensityStep);

      // Prune completed ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].startTime >= ripples[i].duration) {
          ripples.splice(i, 1);
        }
      }

      const shouldSleep =
        intensity < 0.004 && targetIntensity === 0 && ripples.length === 0;

      if (shouldSleep) {
        intensity = 0;
        vx = 0;
        vy = 0;
        drawStatic();
        return;
      }

      const useBubble = hasPointer && intensity > 0.004;

      // 1. Collect affected dots before painting gradients so clearRect never cuts a glow.
      activeDots.length = 0;
      seenDotIndices.clear();

      if (useBubble) {
        const minCol = Math.floor((posX - DOT_INFLUENCE_RADIUS - origin) / spacing);
        const maxCol = Math.ceil((posX + DOT_INFLUENCE_RADIUS - origin) / spacing);
        const minRow = Math.floor((posY - DOT_INFLUENCE_RADIUS - origin) / spacing);
        const maxRow = Math.ceil((posY + DOT_INFLUENCE_RADIUS - origin) / spacing);

        for (let r = minRow; r <= maxRow; r++) {
          for (let c = minCol; c <= maxCol; c++) {
            evaluateDot(c, r, now, true);
          }
        }
      }

      for (let i = 0; i < ripples.length; i++) {
        const ripple = ripples[i];
        const p = (now - ripple.startTime) / ripple.duration;
        if (p < 0 || p >= 1) continue;
        const ease = 1 - Math.pow(1 - p, 3);
        const radius = ripple.startRadius + (ripple.maxRadius - ripple.startRadius) * ease;
        const reach = radius + RIPPLE_BAND_WIDTH;

        const minCol = Math.floor((ripple.x - reach - origin) / spacing);
        const maxCol = Math.ceil((ripple.x + reach - origin) / spacing);
        const minRow = Math.floor((ripple.y - reach - origin) / spacing);
        const maxRow = Math.ceil((ripple.y + reach - origin) / spacing);

        for (let r = minRow; r <= maxRow; r++) {
          for (let c = minCol; c <= maxCol; c++) {
            evaluateDot(c, r, now, useBubble);
          }
        }
      }

      // 2. Blit static dots & clear original positions of displaced/lit dots.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(baseCanvas, 0, 0, width, height);

      for (let i = 0; i < activeDots.length; i++) {
        const dot = activeDots[i];
        ctx.clearRect(dot.gx - 2.2, dot.gy - 2.2, 4.4, 4.4);
      }

      // 3. Draw soft organic liquid lime bubble.
      if (useBubble) {
        const bubbleRadius =
          BUBBLE_BASE_RADIUS +
          Math.min(speed * 1.15, 18) +
          Math.sin(phase * 1.8) * 3.5;
        const stretch =
          Math.min(speed * 0.011, 0.13) + Math.sin(phase * 1.3) * 0.018;
        const angle = speed > 0.25 ? Math.atan2(vy, vx) : phase * 0.25;

        ctx.save();
        ctx.translate(posX, posY);
        ctx.rotate(angle);
        ctx.scale(1 + stretch, 1 - stretch * 0.62);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, bubbleRadius);
        gradient.addColorStop(
          0,
          `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, ${palette.coreAlpha * intensity})`,
        );
        gradient.addColorStop(
          0.34,
          `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, ${palette.midAlpha * intensity})`,
        );
        gradient.addColorStop(
          0.66,
          `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, ${palette.outerAlpha * intensity})`,
        );
        gradient.addColorStop(
          1,
          `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, 0)`,
        );

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, bubbleRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Subtle organic wake ripple following lagged cursor position
        const lagDist = Math.hypot(posX - lagX, posY - lagY);
        if (lagDist > 1.5) {
          const wakeStrength = clamp01(lagDist / 24) * intensity;
          const wakeRadius = 46 + Math.min(lagDist * 1.9, 54);
          ctx.save();
          ctx.strokeStyle = `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, ${palette.wakeAlpha * wakeStrength})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(lagX, lagY, wakeRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      // 4. Draw subtle expanding click ripples.
      for (let i = 0; i < ripples.length; i++) {
        const ripple = ripples[i];
        const p = (now - ripple.startTime) / ripple.duration;
        if (p < 0 || p >= 1) continue;

        const ease = 1 - Math.pow(1 - p, 3);
        const radius = ripple.startRadius + (ripple.maxRadius - ripple.startRadius) * ease;
        const fade = Math.pow(1 - p, 1.85);

        ctx.save();
        ctx.strokeStyle = `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, ${palette.rippleGlowAlpha * fade})`;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${palette.accentR}, ${palette.accentG}, ${palette.accentB}, ${palette.rippleAlpha * fade})`;
        ctx.lineWidth = Math.max(0.6, 1.25 - p * 0.55);
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Redraw illuminated & subtly displaced dots crisply above the glow.
      for (let i = 0; i < activeDots.length; i++) {
        const dot = activeDots[i];
        ctx.fillStyle = `rgba(${dot.r}, ${dot.g}, ${dot.b}, ${dot.alpha})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!active || isHidden || rafId) return;
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!active || event.pointerType === "touch") return;

      const now = performance.now();
      if (!hasPointer || intensity < 0.01) {
        posX = event.clientX;
        posY = event.clientY;
        lagX = event.clientX;
        lagY = event.clientY;
        vx = 0;
        vy = 0;
      }

      hasPointer = true;
      targetX = event.clientX;
      targetY = event.clientY;
      targetIntensity = 1;
      lastMoveTime = now;

      startLoop();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!active || event.pointerType === "touch" || event.button !== 0) return;

      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, option, [contenteditable="true"]')) {
        return;
      }

      ripples.push({
        x: event.clientX,
        y: event.clientY,
        startTime: performance.now(),
        duration: 680,
        startRadius: 10,
        maxRadius: 165,
      });

      if (ripples.length > MAX_RIPPLES) {
        ripples.shift();
      }

      startLoop();
    };

    const handlePointerExit = () => {
      targetIntensity = 0;
    };

    const handleDocumentMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        targetIntensity = 0;
      }
    };

    const handleVisibilityChange = () => {
      isHidden = document.visibilityState === "hidden";
      if (isHidden) {
        stopLoop();
        ripples.length = 0;
        intensity = 0;
        targetIntensity = 0;
        vx = 0;
        vy = 0;
      } else if (active) {
        drawStatic();
      }
    };

    const themeObserver = new MutationObserver(() => {
      palette = readPalette();
      if (!active) return;
      buildBaseGrid();
      if (!rafId) {
        drawStatic();
      }
    });

    const enable = () => {
      if (active) return;
      active = true;
      palette = readPalette();
      container.setAttribute("data-dots-canvas", "true");
      resize();

      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      window.addEventListener("pointerdown", handlePointerDown, { passive: true });
      window.addEventListener("pointercancel", handlePointerExit, { passive: true });
      window.addEventListener("blur", handlePointerExit);
      document.addEventListener("mouseout", handleDocumentMouseOut);
      window.addEventListener("resize", resize, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    };

    const disable = () => {
      if (!active) {
        container.removeAttribute("data-dots-canvas");
        return;
      }
      active = false;
      stopLoop();
      ripples.length = 0;
      intensity = 0;
      targetIntensity = 0;
      hasPointer = false;

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointercancel", handlePointerExit);
      window.removeEventListener("blur", handlePointerExit);
      document.removeEventListener("mouseout", handleDocumentMouseOut);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      themeObserver.disconnect();

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      container.removeAttribute("data-dots-canvas");
    };

    const syncCapability = () => {
      const canRun =
        !coarseQuery.matches &&
        !noHoverQuery.matches &&
        !reducedMotionQuery.matches;
      if (canRun) {
        enable();
      } else {
        disable();
      }
    };

    syncCapability();
    coarseQuery.addEventListener("change", syncCapability);
    noHoverQuery.addEventListener("change", syncCapability);
    reducedMotionQuery.addEventListener("change", syncCapability);

    return () => {
      coarseQuery.removeEventListener("change", syncCapability);
      noHoverQuery.removeEventListener("change", syncCapability);
      reducedMotionQuery.removeEventListener("change", syncCapability);
      disable();
    };
  }, [targetRef]);

  return (
    <canvas
      ref={canvasRef}
      className="engineering-cursor-canvas"
      aria-hidden="true"
    />
  );
}
