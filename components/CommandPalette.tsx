"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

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
    id: "about",
    name: "Go to About",
    description: "Learn about background, philosophy, and approach",
    href: "/about",
    category: "Navigation",
  },
  {
    id: "projects",
    name: "Go to Projects",
    description: "View curated list of software engineering projects",
    href: "/projects",
    category: "Navigation",
  },
  {
    id: "experience",
    name: "Go to Experience",
    description: "View professional history and career timeline",
    href: "/experience",
    category: "Navigation",
  },
  {
    id: "blog",
    name: "Go to Blog",
    description: "Read technical writing and engineering articles",
    href: "/blog",
    category: "Navigation",
  },
  {
    id: "contact",
    name: "Go to Contact",
    description: "Get in touch or connect via email",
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
    description: "Check out hardware and software developer setup",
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
          className="fixed inset-0 z-[1000] flex items-start justify-center pt-[15vh] bg-background/80 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-[600px] border border-border rounded-xl bg-card shadow-2xl relative overflow-hidden text-foreground"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3.5 border-b border-border relative z-10">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-muted-foreground absolute left-3.5" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search pages or type a command..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-muted/40 text-foreground text-sm pl-10 pr-4 py-2.5 border border-border rounded-lg outline-none focus:border-foreground/50 transition-colors font-tech"
                />
              </div>
            </div>

            <div className="max-h-[350px] overflow-y-auto relative z-10 p-2 font-tech">
              {filteredCommands.length > 0 ? (
                filteredCommands.map((command, index) => (
                  <div
                    key={command.id}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg cursor-pointer transition-colors ${
                      selectedIndex === index
                        ? "bg-foreground text-background font-bold"
                        : "hover:bg-muted text-foreground"
                    }`}
                    onMouseEnter={() => setSelectedIndex(index)}
                    onClick={() => {
                      window.location.href = command.href;
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex flex-col">
                      <span className="text-sm font-bold">
                        {command.name}
                      </span>
                      <span className={`text-xs font-sans font-light ${
                        selectedIndex === index ? "text-background/80" : "text-muted-foreground"
                      }`}>
                        {command.description}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded border text-xs font-mono uppercase font-semibold ${
                        selectedIndex === index ? "border-background/30 bg-background/20 text-background" : "border-border bg-muted text-muted-foreground"
                      }`}>
                        {command.category}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground text-sm font-sans">
                  No commands found matching &quot;<span className="text-foreground">{query}</span>&quot;
                </div>
              )}
            </div>

            {/* Command Palette Footer */}
            <div className="px-4 py-2 bg-muted/50 border-t border-border text-[10px] font-tech text-muted-foreground flex items-center justify-between">
              <div className="flex gap-3">
                <span>
                  <kbd className="bg-card border border-border px-1 py-0.5 rounded text-foreground font-bold">↑↓</kbd> navigate
                </span>
                <span>
                  <kbd className="bg-card border border-border px-1 py-0.5 rounded text-foreground font-bold">↵</kbd> select
                </span>
              </div>
              <span>
                <kbd className="bg-card border border-border px-1 py-0.5 rounded text-foreground font-bold">esc</kbd> close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
