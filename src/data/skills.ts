export interface SkillItem {
  name: string;
  category: "Languages & Frameworks" | "Databases" | "Tools & Platforms" | "Soft Skills";
  description: string;
  iconName?: string;
  level?: string;
  relatedProjects?: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "01",
    title: "Languages & Frameworks",
    skills: [
      { name: "Java", category: "Languages & Frameworks", description: "Languages & Frameworks" },
      { name: "Python", category: "Languages & Frameworks", description: "Languages & Frameworks" },
      { name: "HTML5", category: "Languages & Frameworks", description: "Languages & Frameworks" },
      { name: "CSS3", category: "Languages & Frameworks", description: "Languages & Frameworks" },
      { name: "React.js", category: "Languages & Frameworks", description: "Languages & Frameworks" },
      { name: "Node.js", category: "Languages & Frameworks", description: "Languages & Frameworks" },
    ],
  },
  {
    id: "02",
    title: "Databases",
    skills: [
      { name: "SQL", category: "Databases", description: "Databases" },
      { name: "Firebase", category: "Databases", description: "Databases" },
    ],
  },
  {
    id: "03",
    title: "Tools & Platforms",
    skills: [
      { name: "Figma", category: "Tools & Platforms", description: "Tools & Platforms" },
      { name: "Canva", category: "Tools & Platforms", description: "Tools & Platforms" },
      { name: "Adobe Photoshop", category: "Tools & Platforms", description: "Tools & Platforms" },
      { name: "Affinity", category: "Tools & Platforms", description: "Tools & Platforms" },
      { name: "GitHub", category: "Tools & Platforms", description: "Tools & Platforms" },
      { name: "VS Code", category: "Tools & Platforms", description: "Tools & Platforms" },
    ],
  },
  {
    id: "04",
    title: "Soft Skills",
    skills: [
      { name: "Creativity", category: "Soft Skills", description: "Soft Skills" },
      { name: "Time Management", category: "Soft Skills", description: "Soft Skills" },
      { name: "Problem-Solving", category: "Soft Skills", description: "Soft Skills" },
      { name: "Communication", category: "Soft Skills", description: "Soft Skills" },
      { name: "Adaptability", category: "Soft Skills", description: "Soft Skills" },
      { name: "Team Collaboration", category: "Soft Skills", description: "Soft Skills" },
    ],
  },
];
