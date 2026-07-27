export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  achievements: string[];
}

export const EXPERIENCE: Experience[] = [
  {
    id: "1",
    company: "TechFlow Inc.",
    role: "Senior Frontend Engineer",
    period: "2023 - Present",
    description: "Leading frontend development for core products",
    achievements: [
      "Reduced app load time by 40%",
      "Implemented design system used by 10+ teams",
      "Mentored junior engineers",
    ],
  },
  {
    id: "2",
    company: "StartupX",
    role: "Full Stack Engineer",
    period: "2021 - 2023",
    description: "Built and scaled user-facing features",
    achievements: [
      "Launched MVP in 8 weeks",
      "Grew user base from 0 to 10k",
    ],
  },
];
