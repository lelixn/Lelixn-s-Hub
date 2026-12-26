"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { MuseController } from "./museScene";
import { MuseFallback } from "./MuseFallback";
import { subscribeMuseEvent } from "./museEvents";

const MuseCanvas = dynamic(
  () => import("./MuseCanvas").then((mod) => mod.MuseCanvas),
  {
    ssr: false,
    loading: () => <MuseFallback />,
  },
);

const CLICK_RESPONSES = [
  "At your service, developer.",
  "Repulsor nominal.",
  "Try 'hello muse' in the terminal.",
  "All systems standing by.",
];

export function MuseCompanion() {
  const controllerRef = useRef<MuseController | null>(null);
  const msgTimerRef = useRef<number | null>(null);
  const brightTimerRef = useRef<number | null>(null);
  const lastIdxRef = useRef<number>(-1);

  const [repulsorHot, setRepulsorHot] = useState(false);
  const [holoBoost, setHoloBoost] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleControllerReady = useCallback((controller: MuseController | null) => {
    controllerRef.current = controller;
  }, []);

  const handleRepulsorState = useCallback((active: boolean) => {
    setRepulsorHot(active);
  }, []);

  const showMessage = useCallback((text: string, durationMs = 3600) => {
    setStatusMessage(text);
    setHoloBoost(true);

    if (msgTimerRef.current !== null) window.clearTimeout(msgTimerRef.current);
    if (brightTimerRef.current !== null) window.clearTimeout(brightTimerRef.current);

    brightTimerRef.current = window.setTimeout(() => {
      setHoloBoost(false);
      brightTimerRef.current = null;
    }, 2400);

    msgTimerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
      msgTimerRef.current = null;
    }, durationMs);
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeMuseEvent((detail) => {
      if (detail.type === "hello") {
        controllerRef.current?.triggerRepulsor({ focusViewer: true });
        showMessage(detail.message ?? "At your service, developer.", 4200);
      } else if (detail.type === "status") {
        showMessage(detail.message ?? "Core stable. All modules online.", 3400);
      } else if (detail.type === "ping") {
        controllerRef.current?.triggerRepulsor({ focusViewer: true });
        showMessage(detail.message ?? "MUSE Mark LXXXV ready.", 3200);
      }
    });

    return () => {
      unsubscribe();
      if (msgTimerRef.current !== null) window.clearTimeout(msgTimerRef.current);
      if (brightTimerRef.current !== null) window.clearTimeout(brightTimerRef.current);
    };
  }, [showMessage]);

  const handleInteract = () => {
    controllerRef.current?.triggerRepulsor({ focusViewer: true });

    let nextIdx = Math.floor(Math.random() * CLICK_RESPONSES.length);
    if (nextIdx === lastIdxRef.current && CLICK_RESPONSES.length > 1) {
      nextIdx = (nextIdx + 1) % CLICK_RESPONSES.length;
    }
    lastIdxRef.current = nextIdx;
    showMessage(CLICK_RESPONSES[nextIdx], 3200);
  };

  const holoActive = holoBoost || repulsorHot;

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center lg:justify-start gap-3 sm:gap-3.5 select-none">
      {/* Miniature 3D Voxel Iron Man Figurine */}
      <button
        type="button"
        onClick={handleInteract}
        aria-label="Interact with MUSE, miniature 3D pixel-art Iron Man companion. Click to activate repulsor."
        className="group relative w-[166px] h-[188px] sm:w-[196px] sm:h-[218px] shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer transition-transform duration-200 active:scale-[0.98]"
      >
        <MuseCanvas
          onControllerReady={handleControllerReady}
          onRepulsorState={handleRepulsorState}
        />
      </button>

      {/* Transparent Blue Holographic MUSE.exe Terminal Panel */}
      <aside
        aria-label="MUSE.exe holographic companion interface"
        data-active={holoActive ? "true" : "false"}
        className="muse-holo-panel relative w-[206px] sm:w-[214px] overflow-hidden rounded-lg border font-mono text-[10px] leading-snug p-3 sm:mb-3 transition-all duration-300"
      >
        {/* Subtle holographic scan sweep */}
        <div className="muse-holo-scan pointer-events-none" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-sky-400/25 pb-1.5 mb-2">
          <span className="text-[11px] font-bold tracking-[0.14em] text-sky-200">
            MUSE.exe
          </span>
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full transition-all duration-300 ${
              holoActive
                ? "bg-sky-200 shadow-[0_0_8px_rgba(125,211,252,0.95)]"
                : "bg-sky-400/90 shadow-[0_0_5px_rgba(56,189,248,0.65)]"
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Specs */}
        <dl className="space-y-0.5 text-[9.5px] tracking-wider">
          <div className="flex justify-between gap-2">
            <dt className="text-sky-400/70">MODEL</dt>
            <dd className="text-sky-100/95">MARK LXXXV</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-sky-400/70">STATUS</dt>
            <dd className="text-sky-200">ONLINE</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-sky-400/70">CORE</dt>
            <dd className="text-sky-100/90">STABLE</dd>
          </div>
        </dl>

        {/* Function */}
        <div className="mt-2 pt-1.5 border-t border-sky-400/20 space-y-0.5">
          <div className="text-[8.5px] tracking-[0.14em] text-sky-400/70 uppercase">
            Function
          </div>
          <div className="text-[9.5px] text-sky-100/90">Developer Companion</div>
        </div>

        {/* Systems */}
        <div className="mt-2 pt-1.5 border-t border-sky-400/20 space-y-0.5">
          <div className="text-[8.5px] tracking-[0.14em] text-sky-400/70 uppercase">
            Systems
          </div>
          <ul className="space-y-0.5 text-[9.5px] text-sky-200/85">
            <li className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-sky-400/80" aria-hidden="true" />
              Cursor Tracking
            </li>
            <li className="flex items-center gap-1.5">
              <span
                className={`w-1 h-1 rounded-full transition-colors ${
                  repulsorHot ? "bg-sky-100" : "bg-sky-400/80"
                }`}
                aria-hidden="true"
              />
              Repulsor Module
            </li>
            <li className="flex items-center gap-1.5">
              <span className="w-1 h-1 rounded-full bg-sky-400/80" aria-hidden="true" />
              Portfolio Assistant
            </li>
          </ul>
        </div>

        {/* Contextual response line (appears on click or terminal Easter egg) */}
        <AnimatePresence mode="wait">
          {statusMessage && (
            <motion.div
              key={statusMessage}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.18 }}
              className="mt-2 pt-1.5 border-t border-sky-300/35 text-[9.5px] text-sky-100 leading-tight"
            >
              <span className="text-sky-400 mr-1">&gt;</span>
              {statusMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </aside>
    </div>
  );
}
