export interface Task {
  title: string;
  description?: string;
  id?: string;
  status?: 'open' | 'in-progress' | 'completed' | 'blocked';
  dueDate?: string;
  assigneeEmail?: string;
  projectId?: string;
}
