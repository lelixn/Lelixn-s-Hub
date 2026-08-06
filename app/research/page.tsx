import Link from "next/link";
import { ArrowUpRight, FlaskConical, Cpu, Brain, Workflow } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research — Lelien Panda",
  description: "AI research, engineering explorations, and technical investigations by Lelien Panda.",
};

const RESEARCH_AREAS = [
  {
    icon: Brain,
    title: "Large Language Models",
    subtitle: "Applied LLM research",
    description:
      "Investigating prompt engineering strategies, retrieval-augmented generation (RAG), and efficient fine-tuning techniques for domain-specific developer tools.",
    status: "Active",
  },
  {
    icon: Workflow,
    title: "GraphMind",
    subtitle: "Knowledge graph reasoning",
    description:
      "A knowledge graph reasoning engine that maps relationships between code entities, documentation, and developer workflows to surface intelligent suggestions.",
    status: "In Progress",
  },
  {
    icon: Cpu,
    title: "DevMind AI",
    subtitle: "Contextual code intelligence",
    description:
      "AI-powered developer assistant leveraging semantic code analysis and contextual memory to provide proactive, relevant suggestions during development.",
    status: "In Progress",
  },
  {
    icon: FlaskConical,
    title: "Navigate AI",
    subtitle: "Autonomous decision planning",
    description:
      "Framework for autonomous navigation and multi-step decision planning, exploring reinforcement learning in constrained real-world environments.",
    status: "Exploring",
  },
];

export default function ResearchPage() {
  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <header className="space-y-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            Research
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-mono uppercase">
            AI Research &amp; Engineering
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 font-sans font-light max-w-2xl leading-relaxed">
            Ongoing research into applied AI, knowledge graphs, and developer tooling. These are
            active explorations — not polished products. Published findings will appear here as
            they mature.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-mono font-bold transition-colors no-underline"
            >
              <span>View Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
            <a
              href="https://github.com/lelixn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-neutral-200 text-xs font-mono font-bold transition-colors no-underline"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
            </a>
          </div>
        </header>

        {/* Research Areas */}
        <section className="space-y-4">
          <div className="flex items-center gap-3 border-b border-neutral-800 pb-3">
            <span className="text-xs font-mono text-neutral-500">01</span>
            <h2 className="text-xl font-bold font-mono text-white uppercase tracking-tight">
              Active Research Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RESEARCH_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="p-5 rounded-xl border border-neutral-800 bg-neutral-950 space-y-3 hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg border border-neutral-800 bg-neutral-900">
                        <Icon className="w-4 h-4 text-neutral-300" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white font-mono">{area.title}</p>
                        <p className="text-[11px] text-neutral-500 font-mono">{area.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-400 whitespace-nowrap">
                      {area.status}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Coming Soon notice */}
        <section className="p-6 rounded-xl border border-dashed border-neutral-800 bg-neutral-950/40 text-center space-y-3">
          <FlaskConical className="w-6 h-6 text-neutral-600 mx-auto" />
          <p className="text-sm font-mono text-neutral-400">
            Research papers, findings, and technical write-ups are coming soon.
          </p>
          <p className="text-xs text-neutral-600 font-mono">
            Follow on{" "}
            <a
              href="https://github.com/lelixn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors no-underline underline"
            >
              GitHub @lelixn
            </a>{" "}
            for updates.
          </p>
        </section>

      </div>
    </div>
  );
}
