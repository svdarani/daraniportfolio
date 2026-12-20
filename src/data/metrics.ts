export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
}

export const metricsData: MetricItem[] = [
  {
    id: "experience-months",
    value: 20,
    suffix: "+",
    label: "Months Experience",
    description: "Hands-on experience across graphic design, UI/UX design, web development, and branding.",
  },
  {
    id: "ui-screens",
    value: 20,
    suffix: "+",
    label: "UI Screens & Assets",
    description: "Website layouts, landing pages, registration forms, and dashboard interfaces at Aakam Shine Incubation Centre.",
  },
  {
    id: "aakam-shine-designs",
    value: 100,
    suffix: "+",
    label: "Aakam Shine Designs",
    description: "Promotional designs and branding materials for startup events, incubation programs, and digital campaigns.",
  },
  {
    id: "aakam360-creatives",
    value: 30,
    suffix: "+",
    label: "Aakam360 Creatives",
    description: "Branding and marketing creatives for startup initiatives, venture programs, and promotional campaigns.",
  },
  {
    id: "startnet-assets",
    value: 50,
    suffix: "+",
    label: "StartNet Ventures Assets",
    description: "Promotional posters, social media graphics, and marketing materials for digital campaigns.",
  },
  {
    id: "artza-designs",
    value: 100,
    suffix: "+",
    label: "Artza Designs Deliverables",
    description: "Promotional designs delivered for client projects and digital campaigns.",
  },
];
