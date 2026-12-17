import type { Priority, Task, TaskStatus } from "@/types";
import Select from "../ui/Select";
import { PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from "@/lib/constants";
import { PriorityBadge, TaskStatusBadge } from "../ui/Badge";
import Card from "../ui/Card";
import {
  Calendar,
  Calendar1,
  CircleDot,
  Clock,
  Flag,
  Tag,
  type LucideIcon,
} from "lucide-react";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";
import { formatDate, formateEstimate } from "@/utils/date";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import DueDate from "../ui/DueDate";

interface FieldProps {
  icon: LucideIcon;
  label: string;
  className?: string;
  badge?: ReactNode;
  children: ReactNode;
}

const Field = ({
  icon: Icon,
  label,
  className,
  badge,
  children,
}: FieldProps) => (
  <Card className={cn("px-4 py-3", className)}>
    <dt className="mb-2 flex min-h-6 items-center justify-between gap-2 text-xs text-muted">
      <span className="flex items-center gap-1.5">
        <Icon size={12} />
        {label}
      </span>
      {badge}
    </dt>
    <dd>{children}</dd>
  </Card>
);

const DetailsList = ({ task }: { task: Task }) => {
  const { updateTask } = useDataStore();
  const showToast = useToastStore((s) => s.showToast);

  return (
    <div>
      <dl className="grid grid-cols-2 md:grid-cols-1 gap-4 text-sm">
        <Field
          icon={CircleDot}
          label="Status"
          badge={<TaskStatusBadge status={task.status} size="sm" ghost />}
        >
          <Select
            value={task.status}
            onChange={(e) => {
              updateTask(task.id, { status: e.target.value as TaskStatus });
              showToast("Task status updated");
            }}
            options={TASK_STATUS_OPTIONS}
          />
        </Field>

        <Field
          icon={Flag}
          label="Priority"
          badge={<PriorityBadge priority={task.priority} />}
        >
          <Select
            value={task.priority}
            onChange={(e) => {
              updateTask(task.id, { priority: e.target.value as Priority });
              showToast("Task priority updated");
            }}
            options={PRIORITY_OPTIONS}
          />
        </Field>

        <Field icon={Tag} label="Category">
          <span>{task.category || "-"}</span>
        </Field>

        <Field icon={Calendar1} label="Created at">
          <span className="font-semibold">{formatDate(task.createdAt)}</span>
        </Field>

        <Field icon={Calendar} label="Due date">
          {task.dueDate ? (
            <DueDate date={task.dueDate} showHint normalFont={true} />
          ) : (
            <span className="font-semibold">-</span>
          )}
        </Field>

        <Field icon={Clock} label="Estimate time" className="@xs:col-span-2">
          <span className="font-semibold">
            {formateEstimate(task.estimateHours)}
          </span>
        </Field>
      </dl>
    </div>
  );
};

export default DetailsList;
