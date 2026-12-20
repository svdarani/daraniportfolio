export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  category: "UI/UX Design" | "Branding" | "Startups" | "Graphic Design" | "AI & Technology" | "Web Development";
  tags: string[];
  content?: string[];
}

export const blogPostsData: BlogPost[] = [];
