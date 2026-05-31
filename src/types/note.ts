export type Priority = 'high' | 'medium' | 'low';

export interface Note {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
