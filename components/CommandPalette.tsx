"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface Command {
  id: string;
  name: string;
  description: string;
  href: string;
  category: string;
}

const commands: Command[] = [
  {
    id: "home",
    name: "Go to Home",
    description: "View the homepage and introduction",
    href: "/",
    category: "Navigation",
  },
  {
    id: "projects",
    name: "Go to Projects",
    description: "View curated list of work and side projects",
    href: "/projects",
    category: "Navigation",
  },
  {
    id: "experience",
    name: "Go to Experience",
    description: "View professional history and timeline",
    href: "/experience",
    category: "Navigation",
  },
  {
    id: "blog",
    name: "Go to Blog",
    description: "Read technical writing and thoughts",
    href: "/blog",
    category: "Navigation",
  },
  {
    id: "contact",
    name: "Go to Contact",
    description: "Get in touch or connect on social media",
    href: "/contact",
    category: "Navigation",
  },
  {
    id: "now",
    name: "Go to Now Page",
    description: "See what I am focused on right now",
    href: "/now",
    category: "Navigation",
  },
  {
    id: "uses",
    name: "Go to Uses Page",
    description: "Check out my hardware and software setup",
    href: "/uses",
    category: "Navigation",
  },
  {
    id: "changelog",
    name: "Go to Changelog",
    description: "View portfolio revision history",
    href: "/changelog",
    category: "Navigation",
  },
];

export function CommandPalette({ isOpen, setIsOpen }: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = commands.filter((command) =>
    command.name.toLowerCase().includes(query.toLowerCase()) ||
    command.description.toLowerCase().includes(query.toLowerCase()) ||
    command.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen(!isOpen);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setIsOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setSelectedIndex(0);
      setQuery("");
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          Math.min(prev + 1, filteredCommands.length - 1)
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          // Soft redirect using window location or router
          window.location.href = filteredCommands[selectedIndex].href;
          setIsOpen(false);
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[1000] flex items-start justify-center pt-[15vh] bg-black/80 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-full max-w-[600px] border border-white/[0.08] rounded-xl bg-[#09071c]/85 shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{
              boxShadow: "0 0 40px rgba(139, 92, 246, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.05)",
            }}
          >
            {/* Spotlight Accent */}
            <div className="absolute -top-[100px] left-[20%] w-[300px] h-[150px] bg-primary/20 blur-[80px] pointer-events-none" />

            <div className="p-4 border-b border-white/[0.05] relative z-10">
              <div className="relative flex items-center">
                <svg
                  className="w-5 h-5 text-slate-400 absolute left-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search pages or type a command..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-white/[0.03] text-white text-base pl-11 pr-4 py-3 border border-white/[0.08] rounded-lg outline-none focus:border-primary/50 transition-colors"
                />
              </div>
            </div>

            <div className="max-h-[350px] overflow-y-auto relative z-10 p-2">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((command, index) => (
                  <div
                    key={command.id}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedIndex === index
                        ? "bg-white/[0.06] border border-white/[0.05]"
                        : "border border-transparent hover:bg-white/[0.02]"
                    }`}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => {
                      window.location.href = command.href;
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex flex-col">
                      <span
                        className={`font-medium mb-0.5 transition-colors ${
                          selectedIndex === index ? "text-primary" : "text-white"
                        }`}
                      >
                        {command.name}
                      </span>
                      <span className="text-slate-400 text-xs">
                        {command.description}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-slate-800 text-slate-400 border border-slate-700 px-2 py-0.5 rounded uppercase font-semibold tracking-wider">
                        {command.category}
                      </span>
                      {selectedIndex === index && (
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 5l7 7-7 7M5 5l7 7-7 7"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-slate-500">
                  No commands found matching "<span className="text-slate-300">{query}</span>"
                </div>
              )}
            </div>

            {/* Command Palette Footer */}
            <div className="px-4 py-2 bg-black/40 border-t border-white/[0.04] text-[10px] text-slate-400 flex items-center justify-between">
              <div className="flex gap-4">
                <span>
                  <kbd className="bg-slate-800 px-1 py-0.5 rounded font-mono">↑↓</kbd> to navigate
                </span>
                <span>
                  <kbd className="bg-slate-800 px-1 py-0.5 rounded font-mono">↵</kbd> to select
                </span>
              </div>
              <span>
                <kbd className="bg-slate-800 px-1 py-0.5 rounded font-mono">esc</kbd> to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
