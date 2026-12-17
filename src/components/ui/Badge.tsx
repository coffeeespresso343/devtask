import { cn } from "@/lib/cn";
import { statusLabel } from "@/lib/constants";
import type { Priority, ProjectStatus, TaskStatus } from "@/types";
import { CheckCheck, Circle, Loader, Tag, type LucideIcon } from "lucide-react";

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
    icon: CheckCheck,
    color: "text-success",
  },
};

type Size = "xs" | "sm" | "md";
export const TaskStatusBadge = ({
  status,
  label,
  ghost,
  className,
  size = "md",
}: {
  status: TaskStatus;
  label?: boolean;
  ghost?: boolean;
  className?: string;
  size?: Size;
}) => {
  const config = statMap[status];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-bold",
        ghost && "bg-transparent",
        !ghost &&
          "items-center border rounded-full font-semibold px-2.5 py-0.5",
        !ghost && status === "done"
          ? "bg-success/15 border-success/25"
          : status === "in-progress"
            ? "bg-secondary/15 border-secondary/25"
            : "bg-primary/15 border-primary/25",
        config.color,
        className,
        size === "md" ? "text-sm" : "text-xs",
      )}
    >
      <Icon
        size={size === "md" ? 16 : size === "sm" ? 14 : 12}
        strokeWidth={2.5}
      />
      {label && (
        <span className="text-xs font-semibold">{statusLabel[status]}</span>
      )}
    </span>
  );
};

interface CategoryProps {
  category: string;
  size?: Size;
  className?: string;
}
export const CategoryBadge = ({
  category,
  size = "sm",
  className,
}: CategoryProps) => {
  return (
    <span
      className={cn(
        "inline-flex gap-1 items-center rounded-md border border-line bg-info/10 px-3 py-1 text-info font-medium",
        size === "md" ? "text-sm" : "text-xs",
        className,
      )}
    >
      <Tag
        size={size === "md" ? 14 : size === "sm" ? 12 : 10}
        strokeWidth={2.5}
      />
      {category}
    </span>
  );
};
