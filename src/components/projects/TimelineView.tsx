import type { Task } from "@/types";
import { PriorityBadge, TaskStatusBadge } from "../ui/Badge";
import EmptyState from "../ui/EmptyState";
import { CalendarX } from "lucide-react";
import DueDate from "../ui/DueDate";

interface Props {
  tasks: Task[];
  onOpen: (taskId: string) => void;
}
const TimelineView = ({ tasks, onOpen }: Props) => {
  const dated = tasks
    .filter((t) => t.dueDate)
    .sort((a, b) => (a.dueDate ?? "").localeCompare(b.dueDate ?? ""));

  const undated = tasks.filter((t) => !t.dueDate);

  const row = (t: Task, label: string) => (
    <li key={t.id} className="relative">
      <span className="absolute -left-7.25 top-4 bg-primary size-3 rounded-full ring-4 ring-primary/15" />
      <button
        onClick={() => onOpen(t.id)}
        className="flex w-full items-center gap-3 text-left rounded-xl p-3 bg-card border border-line cursor-pointer transition-all duration-200 hover:border-primary/40 hover:-translate-y-0.5"
      >
        {t.dueDate ? (
          <DueDate date={label} showHint showIcon="noMobile" />
        ) : (
          <span className="shrink-0 text-xs font-semibold text-muted">
            {label}
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-sm font-semibold">
          {t.title}
        </span>

        <TaskStatusBadge
          size="sm"
          status={t.status}
          ghost
          className="sm:hidden"
        />
        <span className="hidden sm:inline">
          <TaskStatusBadge status={t.status} label size="xs" />
        </span>

        <PriorityBadge priority={t.priority} />
      </button>
    </li>
  );

  if (tasks.length === 0)
    return (
      <EmptyState
        icon={CalendarX}
        title="No tasks to show"
        message="Your added task will be drop here."
      />
    );

  return (
    <ol className="ml-4 space-y-3 border-l border-line pl-6">
      {dated.map((t) => row(t, t.dueDate ? t.dueDate : ""))}
      {undated.map((t) => row(t, "No date"))}
    </ol>
  );
};

export default TimelineView;
