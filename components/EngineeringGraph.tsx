"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Node {
  id: string;
  label: string;
  group: "project" | "frontend" | "backend" | "database" | "devops" | "ai" | "mobile";
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Edge {
  source: string;
  target: string;
}

const GROUP_COLORS: Record<Node["group"], string> = {
  project:  "#ffffff",
  frontend: "#a3a3a3",
  backend:  "#737373",
  database: "#525252",
  devops:   "#404040",
  ai:       "#d4d4d4",
  mobile:   "#737373",
};

const GROUP_RADIUS: Record<Node["group"], number> = {
  project:  9,
  ai:       8,
  frontend: 6,
  backend:  6,
  mobile:   6,
  database: 5,
  devops:   5,
};

const INITIAL_NODES: Omit<Node, "vx" | "vy">[] = [
  // Projects
  { id: "resourceflow", label: "ResourceFlow", group: "project", x: 240, y: 160 },
  { id: "tinyvault",    label: "TinyVault",    group: "project", x: 400, y: 100 },
  { id: "gitscope",     label: "GitScope",     group: "project", x: 560, y: 160 },
  // AI / Research
  { id: "graphmind",    label: "GraphMind",    group: "ai",      x: 460, y: 260 },
  { id: "devmind",      label: "DevMind AI",   group: "ai",      x: 340, y: 290 },
  // Frontend
  { id: "react",        label: "React",        group: "frontend", x: 500, y: 200 },
  { id: "angular",      label: "Angular",      group: "frontend", x: 200, y: 220 },
  { id: "nextjs",       label: "Next.js",      group: "frontend", x: 580, y: 250 },
  // Mobile
  { id: "reactnative",  label: "React Native", group: "mobile",  x: 400, y: 60  },
  // Backend
  { id: "springboot",   label: "Spring Boot",  group: "backend", x: 160, y: 300 },
  { id: "nodejs",       label: "Node.js",      group: "backend", x: 560, y: 310 },
  // Database
  { id: "mysql",        label: "MySQL",        group: "database", x: 200, y: 360 },
  // DevOps
  { id: "git",          label: "Git/Docker",   group: "devops",  x: 480, y: 360 },
];

const EDGES: Edge[] = [
  // ResourceFlow
  { source: "resourceflow", target: "angular" },
  { source: "resourceflow", target: "springboot" },
  { source: "resourceflow", target: "mysql" },
  // TinyVault
  { source: "tinyvault",    target: "reactnative" },
  { source: "tinyvault",    target: "react" },
  // GitScope
  { source: "gitscope",     target: "react" },
  { source: "gitscope",     target: "nodejs" },
  // AI research
  { source: "graphmind",    target: "react" },
  { source: "graphmind",    target: "devmind" },
  { source: "devmind",      target: "springboot" },
  // Ecosystem links
  { source: "react",        target: "nextjs" },
  { source: "springboot",   target: "mysql" },
  { source: "nodejs",       target: "git" },
  { source: "nextjs",       target: "git" },
];

const WIDTH = 720;
const HEIGHT = 420;

function useForceSimulation(initialNodes: Omit<Node, "vx" | "vy">[], edges: Edge[]) {
  const [nodes, setNodes] = useState<Node[]>(() =>
    initialNodes.map((n) => ({ ...n, vx: 0, vy: 0 }))
  );
  const frameRef = useRef<number | null>(null);
  const nodesRef = useRef<Node[]>(nodes);
  nodesRef.current = nodes;

  useEffect(() => {
    const tick = () => {
      const ns = nodesRef.current.map((n) => ({ ...n }));
      const alpha = 0.035;

      // Repulsion
      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const dx = ns[i].x - ns[j].x;
          const dy = ns[i].y - ns[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const minDist = 80;
          if (dist < minDist) {
            const force = (minDist - dist) / dist * alpha * 3;
            ns[i].vx += dx * force;
            ns[i].vy += dy * force;
            ns[j].vx -= dx * force;
            ns[j].vy -= dy * force;
          }
        }
      }

      // Attraction along edges
      const nodeMap = Object.fromEntries(ns.map((n) => [n.id, n]));
      for (const edge of edges) {
        const s = nodeMap[edge.source];
        const t = nodeMap[edge.target];
        if (!s || !t) continue;
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const targetDist = 120;
        const force = (dist - targetDist) / dist * alpha;
        s.vx += dx * force;
        s.vy += dy * force;
        t.vx -= dx * force;
        t.vy -= dy * force;
      }

      // Center gravity
      const cx = WIDTH / 2;
      const cy = HEIGHT / 2;
      for (const n of ns) {
        n.vx += (cx - n.x) * alpha * 0.05;
        n.vy += (cy - n.y) * alpha * 0.05;
        // Damping
        n.vx *= 0.85;
        n.vy *= 0.85;
        // Apply
        n.x = Math.max(20, Math.min(WIDTH - 20, n.x + n.vx));
        n.y = Math.max(20, Math.min(HEIGHT - 20, n.y + n.vy));
      }

      setNodes(ns);
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [edges]);

  return nodes;
}

export function EngineeringGraph() {
  const nodes = useForceSimulation(INITIAL_NODES, EDGES);
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 border-b border-border pb-3">
        <span className="text-xs font-mono text-muted-foreground">∿</span>
        <h2 className="text-lg sm:text-xl font-bold font-mono text-foreground uppercase tracking-tight">
          Engineering Ecosystem
        </h2>
      </div>

      <div className="p-4 rounded-xl border border-border bg-secondary/60 overflow-hidden">
        <p className="text-[11px] font-mono text-muted-foreground mb-3">
          Interactive graph — relationships between projects, technologies, and research.
        </p>

        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full h-auto"
          style={{ maxHeight: 380 }}
        >
          {/* Edges */}
          {EDGES.map((edge, idx) => {
            const s = nodeMap[edge.source];
            const t = nodeMap[edge.target];
            if (!s || !t) return null;
            const isHighlighted =
              hovered === edge.source || hovered === edge.target;
            return (
              <line
                key={idx}
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
                stroke={isHighlighted ? "#525252" : "#262626"}
                strokeWidth={isHighlighted ? 1.5 : 1}
                strokeDasharray={isHighlighted ? "none" : "4 4"}
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const r = GROUP_RADIUS[node.group];
            const color = GROUP_COLORS[node.group];
            const isHov = hovered === node.id;
            const isConnected =
              hovered !== null &&
              EDGES.some(
                (e) =>
                  (e.source === hovered && e.target === node.id) ||
                  (e.target === hovered && e.source === node.id)
              );
            const dimmed =
              hovered !== null && !isHov && !isConnected;

            return (
              <g
                key={node.id}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: "pointer" }}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isHov ? r + 3 : r}
                  fill={color}
                  opacity={dimmed ? 0.2 : 1}
                  style={{ transition: "r 0.15s, opacity 0.15s" }}
                />
                <text
                  x={node.x}
                  y={node.y + r + 11}
                  textAnchor="middle"
                  fontSize={9}
                  fontFamily="monospace"
                  fill={isHov ? "#ffffff" : "#737373"}
                  opacity={dimmed ? 0.2 : 1}
                  style={{ transition: "opacity 0.15s, fill 0.15s", userSelect: "none" }}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 border-t border-border pt-3">
          {Object.entries(GROUP_COLORS).map(([group, color]) => (
            <span key={group} className="inline-flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
              {group.charAt(0).toUpperCase() + group.slice(1)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
