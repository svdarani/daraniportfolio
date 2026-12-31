export interface Project {
  id: number;
  url: string;
  title: string;
  tags: string[];
  category: "Frontend" | "Full Stack";
  image: string;
  link: string;
  description: string;
  technologies: string[];
  sourceCode?: string;
  livePreview?: string;
  freelance: boolean;
  whyIBuiltThis: {
    description: string;
    cards: {
      title: string;
      description: string;
      bgColor: string;
      textColor: string;
    }[];
  };
  whatILearned: {
    title: string;
    description: string;
  }[];
  designPrinciples: {
    title: string;
    description: string;
    icon: string;
    iconColor: string;
  }[];
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    url: "artza-designs",
    title: "Artza Designs",
    tags: ["Brand Identity", "UI/UX Design"],
    category: "Frontend",
    image: "/images/project/artza-designs.jpg",
    link: "/projects/artza-designs",
    description:
      "Led creative strategy, developed brand identities, and delivered 100+ promotional designs for client projects and digital campaigns.",
    technologies: ["Figma", "Canva", "Adobe Photoshop", "Affinity"],
    freelance: true,
    whyIBuiltThis: {
      description:
        "Managed UI/UX design, website development, social media strategies, and creative team coordination across multiple projects.",
      cards: [],
    },
    whatILearned: [],
    designPrinciples: [],
  },
  {
    id: 2,
    url: "saas-connect-2025",
    title: "SaaS.Connect 2025",
    tags: ["Event Branding", "Graphic Design"],
    category: "Frontend",
    image: "/images/project/saas-connect-2025.jpg",
    link: "/projects/saas-connect-2025",
    description:
      "Designed event branding materials, promotional posters, social media creatives, and marketing assets to support event promotions and audience engagement.",
    technologies: ["Figma", "Canva", "Adobe Photoshop", "Affinity"],
    freelance: false,
    whyIBuiltThis: {
      description:
        "Contributed to visual communication and creative design activities, maintaining consistent branding across event-related materials.",
      cards: [],
    },
    whatILearned: [],
    designPrinciples: [],
  },
  {
    id: 3,
    url: "the-next-startup-summit-2026",
    title: "The NEXT Startup Summit 2026",
    tags: ["Event Branding", "Creative Design"],
    category: "Frontend",
    image: "/images/project/the-next-startup-summit-2026.jpg",
    link: "/projects/the-next-startup-summit-2026",
    description:
      "Contributed to website design and content presentation, helping create an engaging and user-friendly digital experience for the startup summit.",
    technologies: ["Figma", "Canva", "Adobe Photoshop", "Affinity"],
    freelance: false,
    whyIBuiltThis: {
      description:
        "Worked on sponsorship-related creative materials, event promotions, and visual content to maintain a consistent event identity.",
      cards: [],
    },
    whatILearned: [],
    designPrinciples: [],
  },
  {
    id: 4,
    url: "tamirabot",
    title: "Tamirabot",
    tags: ["Web Design", "B2B EV Products"],
    category: "Frontend",
    image: "/images/project/tamirabot.jpg",
    link: "/projects/tamirabot",
    livePreview: "https://www.tamirabot.com/",
    description:
      "Responsive B2B website for Tamirabot showcasing EV charging connectors, portable EV chargers, charging cables, adapters, and precision machining capabilities.",
    technologies: ["Figma", "HTML5", "CSS3", "React.js"],
    freelance: true,
    whyIBuiltThis: {
      description:
        "Clear B2B product discovery and quote workflows across desktop, tablet, and mobile for an IIT Madras Research Park incubated EV manufacturing startup.",
      cards: [],
    },
    whatILearned: [],
    designPrinciples: [],
  },
];
