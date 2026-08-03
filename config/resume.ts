export interface ResumeConfig {
  pdfPath: string;
  downloadFileName: string;
  summary: string;
  skills: {
    category: string;
    items: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
    details: string;
  }[];
}

export const RESUME_CONFIG: ResumeConfig = {
  pdfPath: "/Lelien Resume.pdf",
  downloadFileName: "Lelien_Panda_Resume.pdf",
  summary: "Software Engineer with hands-on experience building full-stack web applications, high-throughput microservices, real-time monitoring tools, and modern browser utilities with TypeScript, React, Go, and Spring Boot.",
  skills: [
    {
      category: "Frontend Engineering",
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3", "State Management"],
    },
    {
      category: "Backend & Systems",
      items: ["Node.js", "Express", "Spring Boot", "Java", "Go", "RESTful APIs", "WebSockets"],
    },
    {
      category: "Databases & Storage",
      items: ["PostgreSQL", "Redis", "MongoDB", "SQL"],
    },
    {
      category: "Tools & DevOps",
      items: ["Git", "Docker", "AWS", "Linux", "CI/CD"],
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Software Engineering Program",
      year: "2022 - 2026",
      details: "Focus on Data Structures, Algorithms, Distributed Systems, Operating Systems, and Object-Oriented Software Engineering.",
    },
  ],
};
