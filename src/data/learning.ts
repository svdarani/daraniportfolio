export interface LearningItem {
  id: string;
  topic: string;
  focusArea: string;
  category: "Languages" | "AI & ML" | "Frontend" | "Design";
  status: "In Progress" | "Deepening" | "Exploring";
  description: string;
}

export const currentlyLearningData: LearningItem[] = [];
