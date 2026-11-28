"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Download,
  Printer,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface PdfViewerProps {
  pdfUrl: string;
  downloadFileName?: string;
}

export function PdfViewer({ pdfUrl, downloadFileName = "Lelien_Panda_Resume.pdf" }: PdfViewerProps) {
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

  const handleZoomIn = useCallback(() => {
    setFitMode("custom");
    setZoomLevel((prev) => Math.min(prev + 15, 200));
  }, []);

  const handleZoomOut = useCallback(() => {
    setFitMode("custom");
    setZoomLevel((prev) => Math.max(prev - 15, 60));
  }, []);

  const handleFitWidth = useCallback(() => {
    setFitMode("width");
    setZoomLevel(100);
  }, []);

  const handleFitPage = useCallback(() => {
    setFitMode("page");
    setZoomLevel(85);
  }, []);

  const handlePrevPage = useCallback(() => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  }, []);

  const handleNextPage = useCallback(() => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  }, [totalPages]);

  const handleDownload = useCallback(() => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = downloadFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [downloadFileName, pdfUrl]);

  const handlePrint = useCallback(() => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.print();
      } catch {
        window.open(pdfUrl, "_blank")?.print();
      }
    } else {
      window.open(pdfUrl, "_blank")?.print();
    }
  }, [pdfUrl]);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  }, []);

  const getPdfIframeUrl = useCallback(() => {
    let zoomVal = zoomLevel;
    if (fitMode === "width") zoomVal = 100;
    if (fitMode === "page") zoomVal = 85;
    return `${pdfUrl}#page=${currentPage}&zoom=${zoomVal}`;
  }, [currentPage, fitMode, pdfUrl, zoomLevel]);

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
  }, [
    handleDownload,
    handleNextPage,
    handlePrevPage,
    handlePrint,
    handleZoomIn,
    handleZoomOut,
  ]);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col h-full rounded-xl border border-border bg-card overflow-hidden text-foreground ${
        isFullscreen ? "p-4 bg-background" : ""
      }`}
    >
      {/* PDF TOOLBAR CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 sm:p-3 bg-muted/40 border-b border-border backdrop-blur-md select-none font-tech text-xs">
        
        {/* Left: Page Navigation */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevPage}
            disabled={currentPage <= 1}
            className="p-1.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted disabled:opacity-30 transition-colors cursor-pointer"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="px-2 py-1 rounded-lg border border-border bg-card text-muted-foreground text-[11px]">
            Page <span className="text-foreground font-bold">{currentPage}</span> of{" "}
            <span>{totalPages}</span>
          </div>

          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="p-1.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted disabled:opacity-30 transition-colors cursor-pointer"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Center: Zoom Controls & Fit Options */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleZoomOut}
            className="p-1.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors cursor-pointer"
            title="Zoom Out (-)"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>

          <span className="px-2 py-1 rounded-lg border border-border bg-card text-foreground font-bold text-[11px] min-w-[50px] text-center">
            {zoomLevel}%
          </span>

          <button
            onClick={handleZoomIn}
            className="p-1.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors cursor-pointer"
            title="Zoom In (+)"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>

          <div className="h-4 w-px bg-border mx-1 hidden sm:block" />

          <button
            onClick={handleFitWidth}
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors hidden sm:block cursor-pointer ${
              fitMode === "width"
                ? "bg-foreground text-background font-bold border-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            Fit Width
          </button>

          <button
            onClick={handleFitPage}
            className={`px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors hidden sm:block cursor-pointer ${
              fitMode === "page"
                ? "bg-foreground text-background font-bold border-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            Fit Page
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrint}
            className="p-1.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors cursor-pointer"
            title="Print (Ctrl+P)"
          >
            <Printer className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleDownload}
            className="px-2.5 py-1.5 rounded-lg border border-foreground bg-foreground text-background hover:opacity-90 transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            title="Download PDF"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted transition-colors hidden sm:block cursor-pointer"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>

      </div>

      {/* PDF CANVAS / EMBED CONTAINER */}
      <div className="relative flex-1 w-full bg-muted/30 overflow-auto flex items-center justify-center p-2 sm:p-4">
        {isPdfLoading && (
          <div className="absolute inset-0 z-10 bg-card flex flex-col items-center justify-center gap-3 p-8">
            <div className="w-10 h-10 rounded-full border-2 border-foreground border-t-transparent animate-spin" />
            <div className="space-y-1 text-center font-tech">
              <p className="text-sm font-bold text-foreground">Loading Resume PDF...</p>
              <p className="text-xs text-muted-foreground">Initializing embedded document viewer</p>
            </div>
          </div>
        )}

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
            title="Resume PDF"
            className="w-full h-full min-h-[550px] rounded-lg border border-border shadow-md bg-white"
            onLoad={() => setIsPdfLoading(false)}
          />
        </div>
      </div>
    </div>
  );
}
