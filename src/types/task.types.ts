export type TaskStatus = "todo" | "in-progress" | "completed";

export type TaskPriority = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  createdAt: string;
}

export type CreateTaskInput = Omit<Task, "id" | "createdAt">;

export type UpdateTaskInput = Partial<
  Pick<Task, "title" | "description" | "priority" | "status">
>;
