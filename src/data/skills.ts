import { SkillCategory } from "@/types";
import { projects } from "./projects";

export const skillCategories: SkillCategory[] = [
  {
    name: "Programming",
    skills: ["C++", "Python", "JavaScript", "SQL"],
  },
  {
    name: "Frontend",
    skills: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "TanStack Query",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "RBAC",
    ],
  },
  {
    name: "Databases",
    skills: ["MongoDB", "MySQL", "Firebase"],
  },
  {
    name: "AI / ML",
    skills: ["NLP", "LLM Integration", "Embeddings", "Generative AI"],
  },
  {
    name: "Tools / Platforms",
    skills: ["Git", "GitHub", "Postman", "Vercel", "Render", "Cloudinary"],
  },
  {
    name: "Core CS",
    skills: ["DSA", "OOP", "DBMS", "OS", "Computer Networks", "SDLC"],
  },
];

export function getAllSkills(): string[] {
  return skillCategories.flatMap((c) => c.skills);
}

export function searchSkills(query: string) {
  const q = query.trim().toLowerCase();
  const matchedSkills: { category: string; skill: string }[] = [];

  for (const cat of skillCategories) {
    for (const skill of cat.skills) {
      if (skill.toLowerCase().includes(q) || cat.name.toLowerCase().includes(q)) {
        matchedSkills.push({ category: cat.name, skill });
      }
    }
  }

  // Find associated projects
  const relatedProjects = projects.filter((p) =>
    p.stack.some(
      (s) =>
        s.toLowerCase().includes(q) ||
        matchedSkills.some((m) => m.skill.toLowerCase() === s.toLowerCase())
    )
  );

  return {
    query,
    matchedSkills,
    relatedProjects,
  };
}
