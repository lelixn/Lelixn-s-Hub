export interface DeveloperConfig {
  name: string;
  role: string;
  status: string;
  location: string;
  experienceLevel: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  phone: string;
  portfolioVersion: string;
  currentFocus: string;
  profilePicture: string;
  
  stats: {
    projectsBuilt: string;
    githubRepositories: string;
    technologies: string;
    certificates: string;
    openSourceContributions: string;
    internships: string;
    hackathons: string;
    currentLearning: string;
    yearsCoding: string;
    codingStreak: string;
    mostUsedStack: string;
  };

  techStack: {
    name: string;
    category: string;
    icon?: string;
    color: string;
  }[];

  currentMission: {
    title: string;
    description: string;
  };

  featuredProject: {
    id: string;
    slug: string;
    title: string;
    status: string;
    technologies: string[];
    coverImage: string;
    elevatorPitch: string;
  };

  recentActivity: {
    recentlyCompleted: string;
    currentlyBuilding: string;
    currentlyLearning: string;
    upcoming: string;
  };

  skills: string[];
}

export const DEVELOPER_CONFIG: DeveloperConfig = {
  name: "Lelin Panda",
  role: "Full Stack Developer",
  status: "Available for Opportunities",
  location: "India",
  experienceLevel: "Software Engineering Student",
  githubUsername: "@lelienpanda",
  githubUrl: "https://github.com/lelienpanda",
  linkedinUrl: "https://linkedin.com/in/lelinpanda",
  email: "lelinpanda35@gmail.com",
  phone: "+91 7735975301",
  portfolioVersion: "v2.4.0",
  currentFocus: "Full-Stack AI Products & Scalable Systems",
  profilePicture: "/pfp.png",

  stats: {
    projectsBuilt: "20+",
    githubRepositories: "25+",
    technologies: "15+",
    certificates: "8+",
    openSourceContributions: "12+",
    internships: "1",
    hackathons: "3+",
    currentLearning: "Distributed Systems & AI Agents",
    yearsCoding: "3+",
    codingStreak: "142 Days",
    mostUsedStack: "React / Node / TS",
  },

  techStack: [
    { name: "React", category: "Frontend", color: "#61DAFB" },
    { name: "Next.js", category: "Frontend", color: "#FFFFFF" },
    { name: "TypeScript", category: "Language", color: "#3178C6" },
    { name: "Node.js", category: "Backend", color: "#339933" },
    { name: "Spring Boot", category: "Backend", color: "#6DB33F" },
    { name: "Java", category: "Language", color: "#ED8B00" },
    { name: "Python", category: "Language", color: "#3776AB" },
    { name: "Tailwind", category: "Styling", color: "#06B6D4" },
    { name: "PostgreSQL", category: "Database", color: "#4169E1" },
    { name: "Docker", category: "DevOps", color: "#2496ED" },
    { name: "Git", category: "Tooling", color: "#F05032" },
    { name: "AWS", category: "Cloud", color: "#FF9900" },
  ],

  currentMission: {
    title: "🚀 Current Mission",
    description: "Building production-grade web applications, AI-powered products, and scalable backend systems while preparing for software engineering roles.",
  },

  featuredProject: {
    id: "system-pulse",
    slug: "system-pulse",
    title: "System Pulse",
    status: "Completed",
    technologies: ["Go", "React", "TypeScript", "WebSockets"],
    coverImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    elevatorPitch: "Real-time system resource monitoring and performance tracking dashboard",
  },

  recentActivity: {
    recentlyCompleted: "System Pulse Resource Monitor (Go + WebSockets)",
    currentlyBuilding: "Interactive Developer Portfolio & Native PDF Resume Explorer",
    currentlyLearning: "Compiler Optimizations & LLM Agent Orchestration",
    upcoming: "Distributed Microservices in Spring Boot & Kubernetes",
  },

  skills: [
    "React / Next.js",
    "TypeScript",
    "Node.js / Express",
    "Java / Spring Boot",
    "PostgreSQL / SQL",
    "Tailwind CSS",
    "Docker & DevOps",
    "RESTful APIs & WebSockets",
  ],
};
