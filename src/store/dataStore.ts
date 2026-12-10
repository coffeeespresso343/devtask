import { seedProjects, seedTasks } from "@/data/seed";
import type { Project, Task, TaskStatus } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type NewTask = Partial<Omit<Task, "id" | "createdAt">> &
  Pick<Task, "projectId" | "title">;
type NewProject = Pick<Project, "name" | "description" | "dueDate">;

interface DataState {
  projects: Project[];
  tasks: Task[];
  addProject: (input: NewProject) => string;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addTask: (input: NewTask) => string;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: TaskStatus) => void;
}
export const useDataStore = create<DataState>()(
  persist(
    (set) => ({
      projects: seedProjects,
      tasks: seedTasks,

      addProject: (input) => {
        const id = crypto.randomUUID();
        set((s) => ({
          projects: [
            ...s.projects,
            { ...input, id, status: "active", memberIds: ["u1"] },
          ],
        }));

        return id;
      },

      updateProject: (id, patch) => {
        set((s) => ({
          projects: s.projects.map((p) =>
            p.id === id ? { ...p, ...patch } : p,
          ),
        }));
      },

      deleteProject: (id) => {
        set((s) => ({
          projects: s.projects.filter((p) => p.id !== id),
          tasks: s.tasks.filter((t) => t.projectId !== id),
        }));
      },

      addTask: (input) => {
        const id = crypto.randomUUID();
        const task: Task = {
          description: "",
          status: "todo",
          priority: "medium",
          category: "General",
          assigneeIds: ["u1"],
          attachments: [],
          comments: [],
          ...input,
          id,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ tasks: [...s.tasks, task] }));
        return id;
      },

      updateTask: (id, patch) => {
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
        }));
      },

      deleteTask: (id) => {
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
      },

      moveTask: (id, status) => {
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, status } : t)),
        }));
      },
    }),
    { name: "devtask-data" },
  ),
);
