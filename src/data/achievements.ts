export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  category: "Certification";
  description: string;
  badge?: string;
}

export const achievementsData: AchievementItem[] = [
  {
    id: "nptel-python",
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL",
    category: "Certification",
    description: "October 2025",
    badge: "October 2025",
  },
];
