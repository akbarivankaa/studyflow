
export type TaskPriority = 'Rendah' | 'Sedang' | 'Tinggi';

export interface ParsedTask {
  title: string;
  course: string;
  deadline: string;
  priority: TaskPriority;
}
