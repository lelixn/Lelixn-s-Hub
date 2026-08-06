export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  cgpa: string;
  details?: string;
}

export interface ResumeData {
  personal: {
    name: string;
    title: string;
    headline: string;
    shortSummary: string;
    email: string;
    github: {
      username: string;
      url: string;
    };
    linkedin: {
      username: string;
      url: string;
    };
    resumePdfPath: string;
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export const RESUME_DATA: ResumeData = {
  personal: {
    name: "Lelien Panda",
    title: "Full Stack Developer",
    headline: "Building high-performance web applications & scalable software systems.",
    shortSummary:
      "Full Stack Developer experienced in React, React Native, Angular, Spring Boot, Node.js, and MySQL. Driven by clean architecture, type safety, and intuitive user experiences.",
    email: "lelinpanda35@gmail.com",
    github: {
      username: "lelixn",
      url: "https://github.com/lelixn",
    },
    linkedin: {
      username: "lelien-panda",
      url: "https://www.linkedin.com/in/lelien-panda/",
    },
    resumePdfPath: "/Lelien Resume.pdf",
  },

  skills: [
    {
      category: "Languages",
      items: ["Java", "TypeScript", "JavaScript", "SQL", "HTML5", "CSS3"],
    },
    {
      category: "Frontend",
      items: ["React", "React Native", "Angular", "Next.js", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Spring Boot", "Node.js", "Express.js", "REST APIs"],
    },
    {
      category: "Database",
      items: ["MySQL", "PostgreSQL"],
    },
    {
      category: "DevOps & Tools",
      items: ["Git", "GitHub", "Docker", "Postman", "Linux", "Vite"],
    },
    {
      category: "Soft Skills",
      items: ["Problem Solving", "Team Collaboration", "Technical Communication", "Agile Methodologies", "Clean Code"],
    },
  ],

  projects: [
    {
      id: "resourceflow",
      title: "ResourceFlow",
      subtitle: "Enterprise Resource Management Platform",
      description:
        "Comprehensive enterprise management system for allocation, tracking, and role-based access. Architected with Angular frontend, Spring Boot microservices, Java, and MySQL backend database.",
      technologies: ["Angular", "Spring Boot", "Java", "MySQL", "REST APIs"],
      githubUrl: "https://github.com/lelixn/ResourceFlow",
      liveUrl: "https://github.com/lelixn/ResourceFlow",
      featured: true,
    },
    {
      id: "tinyvault",
      title: "TinyVault",
      subtitle: "Secure Cross-Platform Credentials App",
      description:
        "Lightweight, local-first mobile and desktop vault for managing private notes and credentials. Built with React Native, TypeScript, and end-to-end local encryption mechanisms.",
      technologies: ["React Native", "TypeScript", "Mobile Crypto", "AsyncStorage"],
      githubUrl: "https://github.com/lelixn/TinyVault",
      liveUrl: "https://github.com/lelixn/TinyVault",
      featured: true,
    },
    {
      id: "gitscope",
      title: "GitScope",
      subtitle: "GitHub Analytics & Activity Monitor",
      description:
        "Developer analytics dashboard that analyzes user repositories, commit trends, language distributions, and contribution activity via the GitHub REST API.",
      technologies: ["React", "GitHub REST API", "JavaScript", "Tailwind CSS"],
      githubUrl: "https://github.com/lelixn/GitScope",
      liveUrl: "https://github.com/lelixn/GitScope",
      featured: true,
    },
  ],

  experience: [
    {
      role: "Web Developer Intern",
      company: "Codsoft",
      location: "Remote",
      period: "Apr 2025 – June 2025",
      highlights: [
        "Architected responsive, mobile-first web applications utilizing React and modern CSS design systems.",
        "Integrated asynchronous REST APIs and implemented state management for optimal client performance.",
        "Collaborated with remote engineering teams, conducted code reviews, and reduced overall bundle load times.",
      ],
    },
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Centurion University of Technology and Management",
      period: "2023 – 2027",
      cgpa: "8.83",
      details: "Focusing on Data Structures & Algorithms, Object-Oriented Software Engineering, Database Systems, and Web Architecture.",
    },
  ],
};
