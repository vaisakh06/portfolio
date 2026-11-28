export interface Skill {
  name: string;
  status?: "exploring";
}

export interface SkillGroup {
  name: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: "Programming",
    skills: [
      { name: "C" },
      { name: "C++" },
      { name: "Java" },
      { name: "Python" },
      { name: "JavaScript" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "React", status: "exploring" },
      { name: "TypeScript", status: "exploring" },
    ],
  },
  {
    name: "Backend",
    skills: [{ name: "PHP" }],
  },
  {
    name: "Database",
    skills: [{ name: "MySQL" }],
  },
  {
    name: "Development tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Android Studio" },
    ],
  },
];
