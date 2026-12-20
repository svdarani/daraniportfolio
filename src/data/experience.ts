export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship" | "Event Role" | "Venture" | "Education";
  period: string;
  location: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  featured?: boolean;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "aakam-shine",
    role: "UI/UX & Branding Intern",
    organization: "Aakam Shine Incubation Centre",
    type: "Internship",
    period: "Nov 2025 – Jan 2026",
    location: "Tamil Nadu",
    description:
      "Designed 20+ UI screens and digital assets, including website layouts, landing pages, registration forms, and dashboard interfaces.",
    responsibilities: [
      "Designed 20+ UI screens and digital assets, including website layouts, landing pages, registration forms, and dashboard interfaces.",
      "Created 100+ promotional designs and branding materials for startup events, incubation programs, and digital marketing campaigns.",
    ],
    skills: ["UI/UX Design", "Branding", "Landing Pages", "Dashboard Interfaces", "Promotional Design"],
    featured: true,
  },
  {
    id: "aakam360",
    role: "Venture Branding & Design Intern",
    organization: "Aakam360 Venture Studio",
    type: "Internship",
    period: "Sep 2025 – Oct 2025",
    location: "Tamil Nadu",
    description:
      "Created 30+ branding and marketing creatives for startup initiatives, venture programs, and promotional campaigns.",
    responsibilities: [
      "Created 30+ branding and marketing creatives for startup initiatives, venture programs, and promotional campaigns.",
      "Contributed to event branding, social media promotions, and visual communication materials for entrepreneurship-focused activities.",
    ],
    skills: ["Branding", "Marketing Creatives", "Event Branding", "Visual Communication"],
    featured: true,
  },
  {
    id: "startnet-ventures",
    role: "Graphic Designer Intern",
    organization: "StartNet Ventures Pvt. Ltd.",
    type: "Internship",
    period: "Jan 2025 – Apr 2025",
    location: "Tamil Nadu",
    description:
      "Designed 50+ creative assets, including promotional posters, social media graphics, and marketing materials for digital campaigns.",
    responsibilities: [
      "Designed 50+ creative assets, including promotional posters, social media graphics, and marketing materials for digital campaigns.",
      "Worked on brand identity, visual communication, and creative content development to improve audience engagement and maintain brand consistency.",
    ],
    skills: ["Graphic Design", "Promotional Posters", "Social Media Graphics", "Brand Identity"],
    featured: true,
  },
  {
    id: "artza-designs",
    role: "Design Strategist & Founder",
    organization: "Artza Designs",
    type: "Venture",
    period: "Apr 2025 – Present",
    location: "Tamil Nadu",
    description:
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
    responsibilities: [
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
      "Managed UI/UX design, website development, social media strategies, and creative team coordination across multiple projects.",
    ],
    skills: ["Creative Strategy", "Brand Identity", "UI/UX Design", "Website Development"],
    featured: true,
  },
  {
    id: "education-btech",
    role: "B.Tech., Artificial Intelligence and Data Science",
    organization: "Sri Shanmugha College of Engineering and Technology",
    type: "Education",
    period: "2024 – 2028 (Expected)",
    location: "Tamil Nadu",
    description: "CGPA: 7.9",
    responsibilities: ["CGPA: 7.9"],
    skills: ["Java", "Python", "HTML5", "CSS3", "React.js", "Node.js", "SQL", "Firebase"],
    featured: false,
  },
  {
    id: "education-hsc",
    role: "Higher Secondary Education",
    organization: "SPB Matriculation Higher Secondary School",
    type: "Education",
    period: "2024",
    location: "Tamil Nadu",
    description: "Percentage: 68%",
    responsibilities: ["Percentage: 68%"],
    skills: [],
    featured: false,
  },
  {
    id: "education-sslc",
    role: "Secondary Education",
    organization: "SPB Matriculation Higher Secondary School",
    type: "Education",
    period: "2022",
    location: "Tamil Nadu",
    description: "Percentage: 74.4%",
    responsibilities: ["Percentage: 74.4%"],
    skills: [],
    featured: false,
  },
];
