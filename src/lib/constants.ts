import type { Priority, ProjectStatus, TaskStatus } from "@/types";

export const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const TASK_STATUS_OPTIONS: { value: TaskStatus; label: string }[] = [
  { value: "todo", label: "To Do" },
  { value: "in-progress", label: "In Progress" },
  { value: "done", label: "Done" },
];
export type TaskStatusFilter = TaskStatus | "all";

export const FILTERED_TASK_STATUS_OPTIONS: {
  value: TaskStatusFilter;
  label: string;
}[] = [{ value: "all", label: "Alll Statuses" }, ...TASK_STATUS_OPTIONS];

export const PRIORITY_OPTIONS: { value: Priority; label: string }[] = [
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

export const PROJECT_STATUS_OPTIONS: { value: ProjectStatus; label: string }[] =
  [
    { value: "active", label: "Active" },
    { value: "on-hold", label: "On Hold" },
    { value: "completed", label: "Completed" },
  ];

export type ProjectStatusFilter = ProjectStatus | "all";

export const FILTERED_PROJECT_STATUS_OPTIONS: {
  value: ProjectStatusFilter;
  label: string;
}[] = [{ value: "all", label: "All Statuses" }, ...PROJECT_STATUS_OPTIONS];

export const statusLabel: Record<TaskStatus, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Completed",
};
