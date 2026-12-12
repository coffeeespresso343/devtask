import { cn } from "@/lib/cn";
import type { Priority, ProjectStatus, TaskStatus } from "@/types";
import { Circle, CircleCheckBig, Loader, type LucideIcon } from "lucide-react";

const PriorityTone: Record<Priority, string> = {
  high: "bg-danger/15 text-danger",
  medium: "bg-warning/15 text-warning",
  low: "bg-success/15 text-success",
};

const ProjectStatusTone: Record<ProjectStatus, string> = {
  active: "bg-success/15 text-success",
  "on-hold": "bg-warning/15 text-warning",
  completed: "bg-info/15 text-info",
};

export const PriorityBadge = ({
  priority,
  className,
}: {
  priority: Priority;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        PriorityTone[priority],
        className,
      )}
    >
      {priority}
    </span>
  );
};

export const ProjectStatusBadge = ({ status }: { status: ProjectStatus }) => {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
        ProjectStatusTone[status],
      )}
    >
      {status?.replace("-", " ")}
    </span>
  );
};

interface StatusConfig {
  icon: LucideIcon;
  color: string;
}

const statMap: Record<TaskStatus, StatusConfig> = {
  todo: {
    icon: Circle,
    color: "text-primary",
  },
  "in-progress": {
    icon: Loader,
    color: "text-secondary",
  },
  done: {
    icon: CircleCheckBig,
    color: "text-success",
  },
};

type Size = "sm" | "md";
export const TaskStatusBadge = ({
  status,
  label,
  className,
  size = "md",
}: {
  status: TaskStatus;
  label?: string;
  className?: string;
  size?: Size;
}) => {
  const config = statMap[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "flex items-center gap-1 font-bold",
        config.color,
        className,
        size === "md" ? "text-sm" : "text-xs",
      )}
    >
      <Icon size={size === "md" ? 16 : 14} strokeWidth={2.5} />
      <span>{label}</span>
    </span>
  );
};
