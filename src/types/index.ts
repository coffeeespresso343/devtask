export type Priority = "high" | "medium" | "low";

export type TaskStatus = "todo" | "in-progress" | "done";

export type ProjectStatus = "active" | "on-hold" | "completed";

export interface User {
  id: string;
  name: string;
  email?: string;
  role: string;
  avatarColor: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
  path?: string;
}

export interface Comment {
  id: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  category: string;
  assigneeIds: string[];
  dueDate?: string;
  estimateHours?: number;
  attachments: Attachment[];
  comments: Comment[];
  createdAt: string;
}

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  status: ProjectStatus;
  memberIds: string[];
  dueDate?: string;
}

export type ActivityAction = "created" | "completed" | "updated" | "commented";
export interface Activity {
  id: string;
  projectId: string;
  actorId: string;
  action: ActivityAction;
  target: string;
  createdAt: string;
}
