import type { Task } from "@/types";
import { isBefore, parseISO, startOfDay } from "date-fns";

export const isOverDue = (task: Task, now: Date = new Date()): boolean =>
  task.status !== "done" &&
  !!task.dueDate &&
  isBefore(parseISO(task.dueDate), startOfDay(now));
