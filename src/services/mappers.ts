import type {
  Activity,
  ActivityAction,
  Attachment,
  Comment,
  Priority,
  Project,
  ProjectStatus,
  Task,
  TaskStatus,
  User,
} from "@/types";

export interface ProfileRow {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface ProjectRow {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  due_date: string | null;
  project_members: { user_id: string }[];
}

export interface TaskRow {
  id: string;
  project_id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  category: string;
  assignee_ids: string[];
  due_date: string | null;
  estimate_hours: number | null;
  attachments: Attachment[];
  comments: Comment[];
  created_at: string;
}

const palette = [
  "#8B5CF6",
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EC4899",
  "#06B6D4",
];
const colorFor = (id: string): string => {
  let sum = 0;
  for (const ch of id) sum += ch.charCodeAt(0);
  return palette[sum % palette.length] ?? "#6366F1";
};

export const toUser = (row: ProfileRow): User => ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  avatarColor: colorFor(row.id),
});

export const toProject = (row: ProjectRow): Project => ({
  id: row.id,
  ownerId: row.owner_id,
  name: row.name,
  description: row.description,
  status: row.status,
  memberIds: row.project_members.map((m) => m.user_id),
  dueDate: row.due_date ?? undefined,
});

export const toTask = (row: TaskRow): Task => ({
  id: row.id,
  projectId: row.project_id,
  title: row.title,
  category: row.category,
  description: row.description ?? "",
  status: row.status,
  priority: row.priority,
  assigneeIds: row.assignee_ids ?? [],
  dueDate: row.due_date ?? undefined,
  estimateHours: row.estimate_hours ?? undefined,
  attachments: row.attachments ?? [],
  comments: row.comments ?? [],
  createdAt: row.created_at,
});

export const toTaskInsert = (t: Task) => ({
  id: t.id,
  project_id: t.projectId,
  title: t.title,
  category: t.category,
  description: t.description,
  status: t.status,
  priority: t.priority,
  assignee_ids: t.assigneeIds,
  due_date: t.dueDate ?? null,
  estimate_hours: t.estimateHours ?? null,
  attachments: t.attachments,
  comments: t.comments,
});

export const toTaskPatch = (p: Partial<Task>): Record<string, unknown> => {
  const out: Record<string, unknown> = {};

  if (p.title !== undefined) out.title = p.title;
  if (p.description !== undefined) out.description = p.description;
  if (p.status !== undefined) out.status = p.status;
  if (p.priority !== undefined) out.priority = p.priority;
  if (p.category !== undefined) out.category = p.category;
  if (p.assigneeIds !== undefined) out.assignee_ids = p.assigneeIds;
  if (p.attachments !== undefined) out.attachments = p.attachments;
  if (p.comments !== undefined) out.comments = p.comments;
  if ("dueDate" in p) out.due_date = p.dueDate ?? null;
  if ("estimateHours" in p) out.estimate_hours = p.estimateHours ?? null;

  return out;
};

export const toProjectPatch = (
  p: Partial<Project>,
): Record<string, unknown> => {
  const out: Record<string, unknown> = {};

  if (p.name !== undefined) out.name = p.name;
  if (p.description !== undefined) out.description = p.description;
  if (p.status !== undefined) out.status = p.status;
  if ("dueDate" in p) out.due_date = p.dueDate ?? null;

  return out;
};

export interface ActivityRow {
  id: string;
  project_id: string;
  actor_id: string;
  action: ActivityAction;
  target: string;
  created_at: string;
}

export const toActivity = (r: ActivityRow): Activity => ({
  id: r.id,
  projectId: r.project_id,
  actorId: r.actor_id,
  action: r.action,
  target: r.target,
  createdAt: r.created_at,
});
