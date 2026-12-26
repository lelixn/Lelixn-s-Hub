"use client";

import React, { useState, useRef, useEffect } from "react";
import { RESUME_DATA } from "@/config/resumeData";
import { PROJECTS } from "@/content/projects";
import { PROFILE_CONFIG } from "@/config/profile";
import { SOCIAL_CONFIG } from "@/config/social";
import { GithubIcon } from "@/components/icons";
import { dispatchMuseEvent } from "@/components/muse/museEvents";
import { Send, Terminal as TerminalIcon } from "lucide-react";

interface Line {
  type: "input" | "output";
  text: string;
}

const COMMANDS = ["whoami", "projects", "stack", "github", "contact", "help", "clear"];

function runCommand(cmd: string): string[] {
  const c = cmd.trim().toLowerCase();
  if (c === "") return [];
  if (c === "clear") return ["__CLEAR__"];
  if (c === "hello muse") {
    dispatchMuseEvent({
      type: "hello",
      message: "At your service, developer.",
    });
    return ["At your service, developer."];
  }
  if (c === "muse") {
    dispatchMuseEvent({
      type: "ping",
      message: "MUSE Mark LXXXV standing by.",
    });
    return [
      "MUSE.exe — Mark LXXXV Developer Companion",
      "Type 'hello muse' or 'muse help' to interact.",
    ];
  }
  if (c === "muse status") {
    dispatchMuseEvent({
      type: "status",
      message: "Core stable. All modules online.",
    });
    return [
      "MODEL:   MARK LXXXV",
      "STATUS:  ONLINE",
      "CORE:    STABLE",
      "SYSTEMS: Cursor Tracking / Repulsor Module / Portfolio Assistant",
    ];
  }
  if (c === "muse help") {
    return [
      "MUSE commands:",
      "  hello muse   - greet MUSE & trigger repulsor",
      "  muse         - companion overview",
      "  muse status  - show illustrative unit status",
      "  muse help    - list MUSE commands",
    ];
  }
  if (c === "help") {
    return [
      "Available commands:",
      "  whoami     - identity and role",
      "  projects   - flagship projects",
      "  stack      - technical stack",
      "  github     - GitHub profile",
      "  contact    - contact details",
      "  muse help  - interact with MUSE.exe",
      "  clear      - clear terminal",
      "  help       - show this help",
    ];
  }
  if (c === "whoami") {
    return [
      `${PROFILE_CONFIG.name.toUpperCase()}`,
      PROFILE_CONFIG.role,
      "",
      "Full Stack Developer working across modern web applications,",
      "backend engineering, mobile development and applied AI.",
    ];
  }
  if (c === "projects") {
    const lines: string[] = ["Flagship projects:"];
    PROJECTS.slice(0, 5).forEach((p) => {
      lines.push(`  - ${p.title} [${p.status}] — ${p.elevatorPitch}`);
    });
    lines.push("");
    lines.push("AI / Engineering focus:");
    lines.push("  - GraphMind — knowledge graph reasoning for developer workflows");
    lines.push("  - DevMind AI — AI developer assistant with contextual code intelligence");
    lines.push("  - Navigate AI — autonomous navigation and decision planning framework");
    return lines;
  }
  if (c === "stack") {
    const lines: string[] = ["Technical stack:"];
    RESUME_DATA.skills.forEach((s) => {
      lines.push(`  ${s.category}: ${s.items.join(", ")}`);
    });
    return lines;
  }
  if (c === "github") {
    return [
      `Username: ${SOCIAL_CONFIG.github.username}`,
      `URL: ${SOCIAL_CONFIG.github.url}`,
      `Public repos: ${PROFILE_CONFIG.stats.githubRepositories}`,
      "Recent focus: Full Stack Systems, AI Engineering, Developer Tooling",
    ];
  }
  if (c === "contact") {
    return [
      `Email: ${SOCIAL_CONFIG.email}`,
      `LinkedIn: ${SOCIAL_CONFIG.linkedin.url}`,
      `GitHub: ${SOCIAL_CONFIG.github.url}`,
      `Hashnode: ${SOCIAL_CONFIG.hashnode.url}`,
      `Location: ${PROFILE_CONFIG.location}`,
    ];
  }
  return [`command not found: ${cmd}. Type 'help' for available commands.`];
}

export function TerminalInteraction() {
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: "Type a command. Try 'help'." },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input;
    const out = runCommand(cmd);
    if (out.length === 1 && out[0] === "__CLEAR__") {
      setLines([]);
      setInput("");
      return;
    }
    const next: Line[] = [...lines, { type: "input", text: `lelien@developer:~$ ${cmd}` }];
    out.forEach((t) => next.push({ type: "output", text: t }));
    setLines(next);
    setInput("");
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden font-mono text-xs">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-secondary/60">
        <TerminalIcon className="w-3.5 h-3.5 text-primary" />
        <span className="text-[10px] uppercase tracking-wider text-muted-foreground">terminal.interactive</span>
        <div className="ml-auto flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-border" />
          <span className="w-2.5 h-2.5 rounded-full bg-border" />
          <span className="w-2.5 h-2.5 rounded-full bg-primary/60" />
        </div>
      </div>
      <div
        ref={scrollRef}
        className="h-48 sm:h-56 overflow-y-auto p-3 space-y-1 bg-background/60"
        aria-live="polite"
      >
        {lines.map((l, i) => (
          <div
            key={i}
            className={l.type === "input" ? "text-primary" : "text-muted-foreground whitespace-pre-wrap"}
          >
            {l.text}
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 px-3 py-2 border-t border-border bg-secondary/40">
        <span className="text-primary shrink-0">lelien@developer:~$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          placeholder="type a command…"
          aria-label="Terminal command input"
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
          aria-label="Run command"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}