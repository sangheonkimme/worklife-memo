export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface Memo {
  id: string;
  title: string;
  content: string;
  tags: string[];
  checklist: ChecklistItem[];
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
}
