import { SOCIAL_CONFIG } from "./social";

export interface ProfileConfig {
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
  headline: string;
  shortSummary: string;
  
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

export const PROFILE_CONFIG: ProfileConfig = {
  name: "Lelien Panda",
  role: "Full Stack Developer",
  status: "Available for Opportunities",
  location: SOCIAL_CONFIG.location,
  experienceLevel: "Software Engineering Student",
  githubUsername: `@${SOCIAL_CONFIG.github.username}`,
  githubUrl: SOCIAL_CONFIG.github.url,
  linkedinUrl: SOCIAL_CONFIG.linkedin.url,
  email: SOCIAL_CONFIG.email,
  phone: SOCIAL_CONFIG.phone || "",
  portfolioVersion: "v3.0.0",
  currentFocus: "Full-Stack Web Systems & High-Performance Services",
  profilePicture: "/pfp.png",
  headline: "Building high-performance web applications and scalable backend systems.",
  shortSummary: "Software engineer focused on clean architecture, type safety, and responsive user interfaces. Experienced with React, TypeScript, Node.js, and Spring Boot.",

  stats: {
    projectsBuilt: "4 Real Systems",
    githubRepositories: "Live on GitHub",
    technologies: "15+ Techs",
    certificates: "Active Learner",
    openSourceContributions: "GitHub Active",
    internships: "Engineering Experience",
    hackathons: "Buildathon Participant",
    currentLearning: "Distributed Systems & Systems Architecture",
    yearsCoding: "3+ Years",
    codingStreak: "Active Contributor",
    mostUsedStack: "TypeScript / React / Node",
  },

  techStack: [
    { name: "React", category: "Frontend", color: "#61DAFB" },
    { name: "Next.js", category: "Frontend", color: "#000000" },
    { name: "TypeScript", category: "Language", color: "#3178C6" },
    { name: "Node.js", category: "Backend", color: "#339933" },
    { name: "Spring Boot", category: "Backend", color: "#6DB33F" },
    { name: "Java", category: "Language", color: "#ED8B00" },
    { name: "Go", category: "Language & Systems", color: "#00ADD8" },
    { name: "Tailwind CSS", category: "Styling", color: "#06B6D4" },
    { name: "PostgreSQL", category: "Database", color: "#4169E1" },
    { name: "Docker", category: "DevOps", color: "#2496ED" },
    { name: "Git", category: "Tooling", color: "#F05032" },
  ],

  currentMission: {
    title: "Current Focus",
    description: "Building production-grade web applications, developer tooling, and scalable backend microservices while seeking software engineering opportunities.",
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
    currentlyBuilding: "Engineering Portfolio & Native PDF Resume Explorer",
    currentlyLearning: "Distributed Systems Architecture & Spring Microservices",
    upcoming: "High-Throughput Concurrent Systems in Go",
  },

  skills: [
    "React / Next.js",
    "TypeScript",
    "Node.js / Express",
    "Java / Spring Boot",
    "Go Systems Programming",
    "PostgreSQL & Database Design",
    "Tailwind CSS / UI Engineering",
    "Docker & Containerization",
  ],
};
