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
    id: "resourceflow",
    slug: "resourceflow",
    title: "ResourceFlow",
    elevatorPitch: "Enterprise Resource Management Platform",
    description: "A robust enterprise resource tracking system with role-based access control, resource allocation, and automated scheduling built with Angular, Spring Boot, Java, and MySQL.",
    coverImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    category: "Enterprise System",
    status: "Completed",
    year: 2025,
    technologies: ["Angular", "Spring Boot", "Java", "MySQL", "REST APIs"],
    difficulty: "Advanced",
    role: "Full Stack Lead",
    duration: "3 months",
    githubUrl: "https://github.com/lelixn/ResourceFlow",
    liveUrl: "https://github.com/lelixn/ResourceFlow",
    lastUpdated: "Recently",
  },
  {
    id: "tinyvault",
    slug: "tinyvault",
    title: "TinyVault",
    elevatorPitch: "Secure Cross-Platform Notes & Credentials App",
    description: "A lightweight local-first password locker and encrypted notes tool featuring mobile biometrics, client-side encryption, and cross-platform sync built with React Native and TypeScript.",
    coverImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    category: "Mobile Security",
    status: "Completed",
    year: 2025,
    technologies: ["React Native", "TypeScript", "AsyncStorage", "Mobile Crypto"],
    difficulty: "Advanced",
    role: "Mobile Engineer",
    duration: "2 months",
    githubUrl: "https://github.com/lelixn/TinyVault",
    liveUrl: "https://github.com/lelixn/TinyVault",
    lastUpdated: "Recently",
  },
  {
    id: "gitscope",
    slug: "gitscope",
    title: "GitScope",
    elevatorPitch: "GitHub Analytics & Developer Activity Monitor",
    description: "A developer analytics dashboard visualizing GitHub user activity, language breakdown, commit frequency, and repository metrics via the GitHub REST API.",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    category: "Web Application",
    status: "Completed",
    year: 2025,
    technologies: ["React", "GitHub REST API", "JavaScript", "Tailwind CSS"],
    difficulty: "Intermediate",
    role: "Frontend Developer",
    duration: "1 month",
    githubUrl: "https://github.com/lelixn/GitScope",
    liveUrl: "https://github.com/lelixn/GitScope",
    lastUpdated: "Recently",
  },
];

export async function getLiveProjectStats(slug: string): Promise<{ stars: number; updated: string } | null> {
  const repoMap: Record<string, string> = {
    "resourceflow": "ResourceFlow",
    "tinyvault": "TinyVault",
    "gitscope": "GitScope",
  };

  const repoName = repoMap[slug];
  if (!repoName) return null;

  try {
    const res = await fetch(`https://api.github.com/repos/lelixn/${repoName}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      stars: data.stargazers_count,
      updated: new Date(data.updated_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
  } catch (err) {
    console.error(`Failed to fetch stats for ${repoName}:`, err);
    return null;
  }
}
