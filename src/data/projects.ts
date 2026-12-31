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
  filterCategory: "Events" | "Branding" | "Graphic Design" | "Web Design";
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
  {
    id: "tamirabot",
    slug: "tamirabot",
    title: "Tamirabot",
    subtitle: "Web Design & Front-end Development",
    category: "DESIGN",
    filterCategory: "Web Design",
    year: "2026",
    featured: true,
    description:
      "Responsive B2B website for Tamirabot showcasing EV charging connectors (CCS2, Type 2 AC, Type 6), portable EV chargers, charging cables, EV adapters, and precision machining capabilities.",
    longDescription:
      "Designed and structured a responsive B2B web experience for Tamirabot (incubated at IIT Madras Research Park), making its EV charging hardware portfolio—CCS2, Type 2 AC, and Type 6 connectors, portable chargers, cables, and adapters—along with custom CNC production capabilities clear and accessible across desktop, tablet, and mobile.",
    role: "UI/UX & Web Design",
    tags: ["Web Design", "UI/UX Design", "Responsive Design", "B2B Product Showcase"],
    technologies: ["Figma", "HTML5", "CSS3", "React.js"],
    image: "/images/project/tamirabot.jpg",
    links: {
      live: "https://www.tamirabot.com/",
    },
    problem:
      "B2B OEMs, charging station manufacturers, and fleet operators needed a clear digital catalog to explore technical EV charging components, production capabilities, and request custom quotes.",
    process: [
      "Structured clear top-level navigation covering Products, Production Capability, About Us, Contact Us, search, and language selection.",
      "Designed responsive hero and product portfolio cards tailored for desktop, tablet, and mobile viewports.",
      "Highlighted direct Request a Quote and Explore Products actions for streamlined B2B inquiries.",
    ],
    features: [
      "Responsive multi-device B2B storefront across desktop, tablet, and mobile for EV charging products and precision machining.",
      "Dedicated Products and Production Capability cards highlighting connectors, portable chargers, cables, adapters, and CNC components.",
      "Integrated search bar, language switcher, and direct Request a Quote / WhatsApp contact entry points.",
      "Clear presentation of Make in India EV manufacturing standards including IEC 62196, ISO 9001, IP55/IP67, and BIS compliance.",
    ],
    solution:
      "Delivered a clean, fast-scanning B2B website balancing bold typographic hierarchy with structured product discovery and instant quote actions.",
    result:
      "Live production website at tamirabot.com showcasing Tamirabot's EV charging portfolio and precision machining capabilities to global B2B customers.",
    status: "Live · B2B Web Experience",
  },
];
