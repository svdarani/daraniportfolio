export interface CaseStudy {
  id: number;
  url: string;
  title: string;
  tags: string[];
  category: "Case Study";
  image: string;
  slideImages?: string[];
}

export const caseStudies: CaseStudy[] = [];
