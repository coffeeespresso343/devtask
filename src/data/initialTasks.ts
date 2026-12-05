import type { Task } from "../types/task.types";

export const initialTasks: Task[] = [
  {
    id: "01",
    title: "Learn TypeScript Generics",
    description: "Understand reusable generic functions.",
    status: "todo",
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: "02",
    title: "Build React Components",
    description: "Create reusable components with typed props",
    status: "in-progress",
    priority: "medium",
    createdAt: new Date().toISOString(),
  },
  {
    id: "03",
    title: "Review TypeScript Basics",
    description: "Revise interfaces and union types",
    status: "completed",
    priority: "low",
    createdAt: new Date().toISOString(),
  },
  {
    id: "04",
    title: "Review TypeScript Basics",
    description: "Revise interfaces and union types",
    status: "todo",
    priority: "low",
    createdAt: new Date().toISOString(),
  },
];
