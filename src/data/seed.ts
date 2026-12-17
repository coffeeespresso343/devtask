import { useDataStore } from "@/store/dataStore";
import type { Priority, Task, TaskStatus, User } from "@/types";

export const users: User[] = [
  { id: "u1", name: "Linn Khant", role: "Developer", avatarColor: "#8B5CF6" },
  { id: "u2", name: "Aye Aye", role: "Designer", avatarColor: "#3B82F6" },
  { id: "u3", name: "Linn Mratt", role: "Developer", avatarColor: "#10B981" },
  {
    id: "u4",
    name: "John Doe",
    role: "System Designer",
    avatarColor: "#3B82F6",
  },
  {
    id: "u5",
    name: "Alice",
    role: "System Designer",
    avatarColor: "#EC4899",
  },
];

export const getUser = (id: string): User | undefined =>
  useDataStore.getState().users.find((u) => u.id === id);

// export const seedProjects: Project[] = [
//   {
//     id: "p1",
//     name: "Urban Mart",
//     description: "E-Commerce Web App - built with React, TypeScript & Supabase",
//     status: "active",
//     memberIds: ["u1", "u2", "u3"],
//     dueDate: "2026-12-20",
//   },
//   {
//     id: "p2",
//     name: "Mobile App",
//     description: "Cross-platform companion app.",
//     status: "active",
//     memberIds: ["u1", "u3"],
//     dueDate: "2026-12-20",
//   },
//   {
//     id: "p3",
//     name: "API Gateway",
//     description: "Rate limiting and auth gateway.",
//     status: "on-hold",
//     memberIds: ["u3"],
//   },
//   {
//     id: "p4",
//     name: "Design System",
//     description: "Share component library.",
//     status: "active",
//     memberIds: ["u2", "u1"],
//     dueDate: "2027-02-01",
//   },
//   {
//     id: "p5",
//     name: "Docs Site",
//     description: "Public documentation",
//     status: "completed",
//     memberIds: ["u1"],
//   },
// ];

const t = (
  id: string,
  title: string,
  status: TaskStatus,
  priority: Priority,
  category: string,
  assigneeIds: string[],
  dueDate?: string,
): Task => ({
  id,
  projectId: "p1",
  title,
  description: "",
  status,
  priority,
  category,
  assigneeIds,
  dueDate,
  attachments: [],
  comments: [],
  createdAt: "2026-12-01T09:00:00Z",
});

export const seedTasks: Task[] = [
  t(
    "t1",
    "Add dark mode toggle",
    "todo",
    "medium",
    "Frontend",
    ["u1", "u2", "u3"],
    "2026-12-12",
  ),
  t("t2", "Write SEO metadata", "todo", "low", "Content", ["u2"]),
  t("t3", "Add analytics tracking", "todo", "low", "Frontend", ["u1"]),
  t("t4", "Fix mobile menu", "todo", "high", "Bug", ["u1"]),
  {
    ...t(
      "t5",
      "Implement API endpoints",
      "in-progress",
      "high",
      "Backend",
      ["u1", "u2"],
      "2026-12-14",
    ),
    description:
      "Implement the following endpoints:\n- /api/auth (login, register)\n- /api/projects (CRUD)\n- /api/tasks (CRUD)",
    estimateHours: 12,
  },
  t(
    "t6",
    "Design dashboard UI",
    "done",
    "medium",
    "Design",
    ["u1", "u3"],

    "2026-12-11",
  ),
  t("t7", "Optimize images", "in-progress", "low", "Performance", ["u1"]),
  t("t8", "Project setup", "done", "medium", "DevOps", ["u1"]),
  t("t9", "Database schema", "done", "high", "Backend", ["u3"]),
  t("t10", "Authentication", "done", "high", "Backend", ["u1"]),
];
