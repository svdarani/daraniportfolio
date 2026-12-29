export interface ProjectLink {
  live?: string;
  github?: string;
  figma?: string;
}

export interface ProjectCardDetail {
  title: string;
  description: string;
  bgColor?: string;
  textColor?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: "DESIGN" | "EVENTS";
  filterCategory: "Events" | "Branding" | "Graphic Design";
  year: string;
  featured: boolean;
  description: string;
  longDescription?: string;
  role: string;
  tags: string[];
  technologies: string[];
  image: string;
  video?: string;
  links: ProjectLink;
  problem?: string;
  process?: string[];
  features?: string[];
  solution?: string;
  result?: string;
  status?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "artza-designs",
    slug: "artza-designs",
    title: "Artza Designs",
    subtitle: "Design Strategist & Founder",
    category: "DESIGN",
    filterCategory: "Branding",
    year: "2025 – Present",
    featured: true,
    description:
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
    longDescription:
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns. Managed UI/UX design, website development, social media strategies, and creative team coordination across multiple projects.",
    role: "Design Strategist & Founder",
    tags: ["Creative Strategy", "Brand Identity", "UI/UX Design", "Website Development"],
    technologies: ["Figma", "Canva", "Adobe Photoshop", "Affinity"],
    image: "/images/project/artza-designs.jpg",
    links: {},
    features: [
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
      "Managed UI/UX design, website development, social media strategies, and creative team coordination across multiple projects.",
    ],
    result:
      "Delivered 100+ promotional designs and managed UI/UX design, website development, social media strategies, and creative team coordination across multiple projects.",
    status: "Design Strategist & Founder",
  },
  {
    id: "saas-connect-2025",
    slug: "saas-connect-2025",
    title: "SaaS.Connect 2025",
    subtitle: "Event Branding & Graphic Design",
    category: "EVENTS",
    filterCategory: "Events",
    year: "2025",
    featured: true,
    description:
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement.",
    longDescription:
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement. Contributed to visual communication and creative design activities, maintaining consistent branding across event-related materials.",
    role: "Event Branding & Graphic Design",
    tags: ["Event Branding", "Graphic Design", "Promotional Posters", "Social Media Creatives"],
    technologies: ["Figma", "Canva", "Adobe Photoshop", "Affinity"],
    image: "/images/project/saas-connect-2025.jpg",
    links: {},
    features: [
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement.",
      "Contributed to visual communication and creative design activities, maintaining consistent branding across event-related materials.",
    ],
    result:
      "Contributed to visual communication and creative design activities, maintaining consistent branding across event-related materials.",
    status: "Event Branding & Graphic Design",
  },
  {
    id: "the-next-startup-summit-2026",
    slug: "the-next-startup-summit-2026",
    title: "The NEXT Startup Summit 2026",
    subtitle: "Event Branding & Creative Design",
    category: "EVENTS",
    filterCategory: "Events",
    year: "2026",
    featured: true,
    description:
      "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit.",
    longDescription:
      "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit. Worked on sponsorship-related creative materials, event promotions, and visual content to maintain a consistent event identity.",
    role: "Event Branding & Creative Design",
    tags: ["Event Branding", "Creative Design", "Website Design", "Event Promotions"],
    technologies: ["Figma", "Canva", "Adobe Photoshop", "Affinity"],
    image: "/images/project/the-next-startup-summit-2026.jpg",
    links: {},
    features: [
      "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit.",
      "Worked on sponsorship-related creative materials, event promotions, and visual content to maintain a consistent event identity.",
    ],
    result:
      "Worked on sponsorship-related creative materials, event promotions, and visual content to maintain a consistent event identity.",
    status: "Event Branding & Creative Design",
  },
];
