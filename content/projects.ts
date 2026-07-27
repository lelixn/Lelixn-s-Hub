export interface Project {
  id: string;
  slug: string;
  title: string;
  elevatorPitch: string;
  description: string;
  coverImage: string;
  category: string;
  status: "Completed" | "In Progress" | "On Hold";
  year: number;
  technologies: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert";
  role: string;
  duration: string;
  metrics?: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  githubStars?: number;
  lastUpdated: string;
}

export const PROJECTS: Project[] = [
  {
    id: "system-pulse",
    slug: "system-pulse",
    title: "System Pulse",
    elevatorPitch: "Real-time system resource monitoring and performance tracking dashboard",
    description: "A lightweight desktop/server resource monitoring tool that analyzes CPU, memory, and disk usage in real time, serving analytics through a clean web console.",
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    category: "Systems Tool",
    status: "Completed",
    year: 2026,
    technologies: ["Go", "React", "TypeScript", "Tailwind CSS", "WebSockets"],
    difficulty: "Advanced",
    role: "Core Developer",
    duration: "2 months",
    metrics: [
      { label: "Memory Footprint", value: "< 15MB" },
      { label: "Update Latency", value: "100ms" },
    ],
    githubUrl: "https://github.com/lelienpanda/System-pulse",
    lastUpdated: "Recently",
  },
  {
    id: "rideos",
    slug: "rideos",
    title: "RideOS",
    elevatorPitch: "A ride-sharing optimization platform and route orchestrator",
    description: "An optimization engine for ridesharing systems that matches drivers and riders efficiently using graph routing algorithms.",
    coverImage: "https://images.unsplash.com/photo-1619468129361-605ebea04b44?q=80&w=800&auto=format&fit=crop",
    category: "Web Application",
    status: "Completed",
    year: 2025,
    technologies: ["TypeScript", "Node.js", "Redis", "Leaflet", "GeoJSON"],
    difficulty: "Expert",
    role: "System Architect",
    duration: "3 months",
    metrics: [
      { label: "Route Match Time", value: "< 50ms" },
      { label: "Scale Capacity", value: "5k matching/s" },
    ],
    githubUrl: "https://github.com/lelienpanda/RideOS",
    lastUpdated: "Recently",
  },
  {
    id: "novatab",
    slug: "novatab",
    title: "novatab",
    elevatorPitch: "A clean, productive browser extension dashboard for developer efficiency",
    description: "A customized new tab extension that streamlines developer bookmarks, lists system tasks, displays API health checks, and lists daily dev headlines.",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    category: "Browser Extension",
    status: "Completed",
    year: 2026,
    technologies: ["JavaScript", "HTML5", "CSS Grid", "Chrome Extension API"],
    difficulty: "Intermediate",
    role: "Extension Developer",
    duration: "1 month",
    githubUrl: "https://github.com/lelienpanda/novatab",
    lastUpdated: "Recently",
  },
  {
    id: "tinyvault",
    slug: "tinyvault",
    title: "tinyVault",
    elevatorPitch: "Lightweight secure local-first password and credential manager",
    description: "A highly secure, zero-knowledge, local password locker implementing AES-GCM 256-bit encryption in the browser to safeguard master credentials.",
    coverImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    category: "Security Tool",
    status: "In Progress",
    year: 2026,
    technologies: ["React", "Web Crypto API", "TypeScript", "IndexedDB"],
    difficulty: "Advanced",
    role: "Security Engineer",
    duration: "2 months",
    githubUrl: "https://github.com/lelienpanda/tinyVault",
    lastUpdated: "Recently",
  },
];

// Helper to dynamically fetch GitHub repo stats for a project
export async function getLiveProjectStats(slug: string): Promise<{ stars: number; updated: string } | null> {
  const repoMap: Record<string, string> = {
    "system-pulse": "System-pulse",
    "rideos": "RideOS",
    "novatab": "novatab",
    "tinyvault": "tinyVault"
  };

  const repoName = repoMap[slug];
  if (!repoName) return null;

  try {
    const res = await fetch(`https://api.github.com/repos/lelienpanda/${repoName}`, {
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      stars: data.stargazers_count,
      updated: new Date(data.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      })
    };
  } catch (err) {
    console.error(`Failed to fetch stats for ${repoName}:`, err);
    return null;
  }
}
