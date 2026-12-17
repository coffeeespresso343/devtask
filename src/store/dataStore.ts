import * as api from "@/services/api";
import type {
  Activity,
  ActivityAction,
  Project,
  Task,
  TaskStatus,
  User,
} from "@/types";

import { create } from "zustand";
import { useAuthStore } from "./authStore";
import { useToastStore } from "./toastStore";
type NewTask = Partial<Omit<Task, "id" | "createdAt">> &
  Pick<Task, "projectId" | "title">;
type NewProject = Pick<Project, "name" | "description" | "dueDate">;

interface DataState {
  status: "idle" | "loading" | "ready" | "error";
  error?: string;
  users: User[];
  getUser: (id: string) => User | undefined;
  projects: Project[];
  tasks: Task[];
  activity: Activity[];
  load: () => Promise<void>;
  reset: () => void;
  addProject: (input: NewProject) => string;
  updateProject: (id: string, patch: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addTask: (input: NewTask) => string;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: TaskStatus) => void;
  addMember: (projectId: string, email: string) => Promise<void>;
}

const me = (): string => useAuthStore.getState().user?.id ?? "";
const fail = (e: unknown): void =>
  useToastStore
    .getState()
    .showToast(
      e instanceof Error ? e.message : "Something went wrong",
      "error",
    );

const log = (
  projectId: string,
  action: ActivityAction,
  target: string,
): void => {
  const entry: Activity = {
    id: crypto.randomUUID(),
    projectId,
    actorId: me(),
    action,
    target,
    createdAt: new Date().toISOString(),
  };

  useDataStore.setState((s) => ({
    activity: [entry, ...s.activity].slice(0, 20),
  }));

  api.insertActivity(entry).catch(() => undefined);
};

const filePaths = (tasks: Task[]): string[] =>
  tasks.flatMap((t) => t.attachments.flatMap((a) => (a.path ? [a.path] : [])));

export const useDataStore = create<DataState>()((set, get) => ({
  status: "loading",
  users: [],
  getUser: (id) => get().users.find((u) => u.id === id),
  projects: [],
  tasks: [],
  activity: [],

  load: async () => {
    set({ status: "loading", error: undefined });

    try {
      const data = await api.fetchAll();
      const self = useAuthStore.getState().user;
      const users =
        self && !data.users.some((u) => u.id === self.id)
          ? [...data.users, self]
          : data.users;
      set({ ...data, users, status: "ready" });
    } catch (e) {
      set({
        status: "error",
        error: e instanceof Error ? e.message : "Failed to load data",
      });
    }
  },

  reset: () => {
    set({
      status: "idle",
      error: undefined,
      users: [],
      projects: [],
      tasks: [],
      activity: [],
    });
  },

  addProject: (input) => {
    const id = crypto.randomUUID();
    const newProject: Project = {
      ...input,
      id,
      ownerId: me(),
      status: "active",
      memberIds: [me()],
    };

    const prevProjects = get().projects;
    set({ projects: [...prevProjects, newProject] });
    api.insertProject(newProject, me()).catch((e) => {
      set({ projects: prevProjects });
      fail(e);
    });
    return id;
  },

  updateProject: (id, patch) => {
    const prevProjects = get().projects;
    set({
      projects: prevProjects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    });
    api.patchProject(id, patch).catch((e) => {
      set({ projects: prevProjects });
      fail(e);
    });
  },

  deleteProject: (id) => {
    const { projects, tasks } = get();
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    if (project.ownerId !== me()) {
      fail(new Error("Only the project owner can delete a project."));
      return;
    }
    set({
      projects: projects.filter((p) => p.id !== id),
      tasks: tasks.filter((t) => t.projectId !== id),
    });

    api
      .removeFiles(filePaths(tasks.filter((t) => t.projectId === id)))
      .catch(() => undefined)
      .then(() => api.removeProject(id))
      .catch((e) => {
        set({ projects, tasks });
        fail(e);
      });
  },

  addTask: (input) => {
    const id = crypto.randomUUID();
    const newTask: Task = {
      description: "",
      status: "todo",
      priority: "medium",
      category: "General",
      assigneeIds: [me()],
      attachments: [],
      comments: [],
      ...input,
      id,
      createdAt: new Date().toISOString(),
    };

    const prevTasks = get().tasks;
    set({ tasks: [...prevTasks, newTask] });
    api
      .insertTask(newTask)
      .then(() => log(newTask.projectId, "created", newTask.title))
      .catch((e) => {
        set({ tasks: prevTasks });
        fail(e);
      });
    return id;
  },

  updateTask: (id, patch) => {
    const prevTasks = get().tasks;
    const before = prevTasks.find((t) => t.id === id);

    set({
      tasks: prevTasks.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    });

    let action: ActivityAction | null = null;
    if (before && patch.status && patch.status !== before.status) {
      action = patch.status === "done" ? "completed" : "updated";
    } else if (
      before &&
      patch.comments &&
      patch.comments.length > before.comments.length
    ) {
      action = "commented";
    }

    api
      .patchTask(id, patch)
      .then(() => {
        if (before && action) log(before.projectId, action, before.title);
      })
      .catch((e) => {
        set({ tasks: prevTasks });
        fail(e);
      });
  },

  deleteTask: (id) => {
    const prev = get().tasks;
    const gone = prev.find((t) => t.id === id);

    set({ tasks: prev.filter((t) => t.id !== id) });

    api
      .removeTask(id)
      .then(() =>
        gone
          ? api.removeFiles(filePaths([gone])).catch(() => undefined)
          : undefined,
      )
      .catch((e) => {
        set({ tasks: prev });
        fail(e);
      });
  },

  moveTask: (id, status) => {
    get().updateTask(id, { status });
  },

  addMember: async (projectId, email) => {
    const profile = await api.addMember(projectId, email);
    set((s) => ({
      users: s.users.some((u) => u.id === profile.id)
        ? s.users
        : [...s.users, profile],
      projects: s.projects.map((p) =>
        p.id === projectId
          ? { ...p, memberIds: [...p.memberIds, profile.id] }
          : p,
      ),
    }));
  },
}));
