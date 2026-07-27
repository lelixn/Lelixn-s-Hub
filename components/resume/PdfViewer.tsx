"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Download,
  Printer,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  FileText,
  Sparkles,
  Search,
} from "lucide-react";

interface PdfViewerProps {
  pdfUrl: string;
  downloadFileName?: string;
}

export function PdfViewer({ pdfUrl, downloadFileName = "Lelin_Panda_Resume.pdf" }: PdfViewerProps) {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [fitMode, setFitMode] = useState<"custom" | "width" | "page">("custom");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isPdfLoading, setIsPdfLoading] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPdfLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  // Keyboard shortcut handlers for PDF controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["INPUT", "TEXTAREA"].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }
      if (e.key === "+" || (e.ctrlKey && e.key === "=")) {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === "-" || (e.ctrlKey && e.key === "-")) {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        handleNextPage();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        handlePrevPage();
      } else if (e.key === "p" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handlePrint();
      } else if (e.key === "d" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        handleDownload();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, totalPages, zoomLevel]);

  const handleZoomIn = () => {
    setFitMode("custom");
    setZoomLevel((prev) => Math.min(prev + 15, 200));
  };

  const handleZoomOut = () => {
    setFitMode("custom");
    setZoomLevel((prev) => Math.max(prev - 15, 60));
  };

  const handleFitWidth = () => {
    setFitMode("width");
    setZoomLevel(100);
  };

  const handleFitPage = () => {
    setFitMode("page");
    setZoomLevel(85);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.print();
      } catch {
        window.open(pdfUrl, "_blank")?.print();
      }
    } else {
      window.open(pdfUrl, "_blank")?.print();
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Generate iframe URL with zoom fragment
  const getPdfIframeUrl = () => {
    let zoomVal = zoomLevel;
    if (fitMode === "width") zoomVal = 100;
    if (fitMode === "page") zoomVal = 85;
    return `${pdfUrl}#page=${currentPage}&zoom=${zoomVal}`;
  };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col h-full rounded-2xl border border-white/[0.1] bg-[#070415] overflow-hidden ${
        isFullscreen ? "p-4 bg-[#030012]" : ""
      }`}
    >
      {/* PDF TOOLBAR CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 sm:p-3 bg-black/60 border-b border-white/[0.08] backdrop-blur-md select-none font-mono text-xs">
        
        {/* Left: Page Navigation */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevPage}
            disabled={currentPage <= 1}
            className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:bg-white/[0.04] transition-colors"
            title="Previous Page (Left Arrow)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="px-2 py-1 rounded-lg bg-white/[0.03] border border-white/[0.06] text-slate-300 text-[11px]">
            Page <span className="text-white font-bold">{currentPage}</span> of{" "}
            <span className="text-slate-400">{totalPages}</span>
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:bg-white/[0.04] transition-colors"
            title="Next Page (Right Arrow)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Zoom Controls & Fit Options */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 transition-colors"
            title="Zoom Out (-)"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="px-2 py-1 rounded-lg bg-white/[0.03] text-primary font-bold text-[11px] min-w-[50px] text-center">
            {zoomLevel}%
          </span>

          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 transition-colors"
            title="Zoom In (+)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-px bg-white/10 mx-1 hidden sm:block" />

          <button
            onClick={handleFitWidth}
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors hidden sm:block ${
              fitMode === "width"
                ? "bg-primary/20 text-white border-primary/40"
                : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:text-slate-200"
            }`}
          >
            Fit Width
          </button>

          <button
            onClick={handleFitPage}
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors hidden sm:block ${
              fitMode === "page"
                ? "bg-primary/20 text-white border-primary/40"
                : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:text-slate-200"
            }`}
          >
            Fit Page
          </button>
        </div>

        {/* Right: Actions (Print, Download, Fullscreen) */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrint}
            className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 transition-colors"
            title="Print Resume (Ctrl+P)"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleDownload}
            className="px-2.5 py-1.5 rounded-lg bg-primary/20 border border-primary/30 text-primary hover:bg-primary hover:text-white transition-all text-xs font-semibold flex items-center gap-1.5"
            title="Download PDF (Ctrl+D)"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white hover:border-primary/40 transition-colors hidden sm:block"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>

      </div>

      {/* PDF CANVAS / EMBED CONTAINER WITH SKELETON LOADING */}
      <div className="relative flex-1 w-full bg-[#050310] overflow-auto flex items-center justify-center p-2 sm:p-4">
        {isPdfLoading && (
          <div className="absolute inset-0 z-10 bg-[#070415] flex flex-col items-center justify-center gap-3 p-8">
            <div className="w-12 h-12 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
            <div className="space-y-2 text-center">
              <p className="text-sm font-semibold text-white animate-pulse">Loading Lelien Resume PDF...</p>
              <p className="text-xs text-slate-500 font-mono">Initializing embedded document viewer</p>
            </div>
            {/* Skeleton Card Preview */}
            <div className="w-full max-w-md h-64 rounded-xl bg-white/[0.02] border border-white/[0.05] animate-pulse mt-4 p-4 space-y-3">
              <div className="h-6 bg-white/10 rounded w-2/3" />
              <div className="h-4 bg-white/5 rounded w-1/2" />
              <div className="h-32 bg-white/[0.03] rounded w-full" />
            </div>
          </div>
        )}

        {/* Embedded PDF iframe / object */}
        <div
          className="w-full h-full flex justify-center transition-all duration-300 overflow-auto"
          style={{
            transform: fitMode === "custom" ? `scale(${zoomLevel / 100})` : "scale(1)",
            transformOrigin: "top center",
          }}
        >
          <iframe
            ref={iframeRef}
            src={getPdfIframeUrl()}
            title="Lelien Panda Resume PDF"
            className="w-full h-full min-h-[550px] rounded-xl border border-white/[0.08] shadow-2xl bg-white"
            onLoad={() => setIsPdfLoading(false)}
          />
        </div>
      </div>
    </div>
  );
}
