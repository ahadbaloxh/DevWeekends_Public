export type Priority = 'high' | 'medium' | 'low';

export interface Note {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  createdAt: string;
  updatedAt: string;
}
