import type { Priority } from "@/types";

export interface Stat {
  id: string;
  title: string;
  value: number;
  change: number;
  tone: "primary" | "info" | "warning" | "success";
  trend: number[];
}

export const stats: Stat[] = [
  {
    id: "completed",
    title: "Completed Tasks",
    value: 20,
    change: 12,
    tone: "primary",
    trend: [4, 6, 5, 9, 8, 12, 14],
  },
  {
    id: "active",
    title: "Active Tasks",
    value: 12,
    change: 5,
    tone: "info",
    trend: [8, 7, 9, 10, 9, 11, 12],
  },
  {
    id: "overdue",
    title: "Overdue Tasks",
    value: 3,
    change: -1,
    tone: "warning",
    trend: [5, 4, 4, 3, 4, 3, 3],
  },
  {
    id: "projects",
    title: "Projects",
    value: 5,
    change: 0,
    tone: "success",
    trend: [4, 4, 5, 5, 5, 5, 5],
  },
];

export interface OverviewMonth {
  completed: number;
  inProgress: number;
  notStarted: number;
}

export type OverviewRange = "This month" | "Last month" | "Last 3 months";

export const overviewByMonth: Record<OverviewRange, OverviewMonth> = {
  "This month": { completed: 78, inProgress: 15, notStarted: 7 },
  "Last month": { completed: 64, inProgress: 22, notStarted: 14 },
  "Last 3 months": { completed: 71, inProgress: 18, notStarted: 11 },
};

export type ActivityAction = "completed" | "updated" | "commented";
export interface Activity {
  id: string;
  user: string;
  color: string;

  action: ActivityAction;
  target: string;
  time: string;
}

export const activities: Activity[] = [
  {
    id: "a1",
    user: "Linn",
    color: "#8B5CF6",
    action: "completed",
    target: "Project setup",
    time: "2 hours ago",
  },
  {
    id: "a2",
    user: "Aye Aye",
    color: "#3B82F6",
    action: "updated",
    target: "Login page",
    time: "4 hours ago",
  },
  {
    id: "a3",
    user: "Linn Mratt",
    color: "#10B981",
    action: "commented",
    target: "API integration",
    time: "Yesterday",
  },
];

export interface Deadline {
  id: string;
  title: string;
  when: string;
  priority: Priority;
}
export const deadlines: Deadline[] = [
  {
    id: "d1",
    title: "Payment integration",
    when: "Today 5:00 PM",
    priority: "high",
  },
  {
    id: "d2",
    title: "UI polish",
    when: "Tomorrow, 10:00 AM",
    priority: "medium",
  },
  {
    id: "d3",
    title: "Database schema",
    when: "Dec 7",
    priority: "low",
  },
];
