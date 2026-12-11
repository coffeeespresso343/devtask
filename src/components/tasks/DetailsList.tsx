import type { Priority, Task, TaskStatus } from "@/types";
import Select from "../ui/Select";
import { PRIORITY_OPTIONS, TASK_STATUS_OPTIONS } from "@/lib/constants";
import { PriorityBadge, TaskStatusBadge } from "../ui/Badge";
import Card from "../ui/Card";
import { Calendar, Clock, Tag } from "lucide-react";
import { useDataStore } from "@/store/dataStore";
import { useToastStore } from "@/store/toastStore";

const DetailsList = ({ task }: { task: Task }) => {
  const { updateTask } = useDataStore();
  const showToast = useToastStore((s) => s.showToast);

  return (
    <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
      <Card className="px-4">
        <dt className="mb-2 flex items-center justify-between gap-2 text-xs text-muted">
          <span>Status</span>
          <TaskStatusBadge status={task.status} size="sm" />
        </dt>
        <dd>
          <Select
            value={task.status}
            onChange={(e) => {
              updateTask(task.id, { status: e.target.value as TaskStatus });
              showToast("Task status updated");
            }}
            options={TASK_STATUS_OPTIONS}
          />
        </dd>
      </Card>

      <Card className="px-4">
        <dt className="mb-2 flex items-center justify-between text-xs text-muted">
          <span>Priority</span>
          <PriorityBadge priority={task.priority} />
        </dt>
        <dd>
          <Select
            value={task.priority}
            onChange={(e) => {
              updateTask(task.id, { priority: e.target.value as Priority });
              showToast("Task priority updated");
            }}
            options={PRIORITY_OPTIONS}
          />
        </dd>
      </Card>

      <Card className="p-4">
        <dt className="mb-1 flex items-center justify-between text-xs text-muted">
          <span>Category</span>
          <Tag size={12} />
        </dt>
        <dd className="font-semibold">{task.category}</dd>
      </Card>

      <Card className="px-4">
        <dt className="mb-1 flex items-center justify-between text-xs text-muted">
          <span>Due date</span>
          <Calendar size={12} />
        </dt>
        <dd className="font-semibold">{task.dueDate ?? "-"}</dd>
      </Card>

      <Card className="px-4">
        <dt className="mb-1 flex items-center justify-between text-xs text-muted">
          <span>Estimated time</span>
          <Clock size={12} />
        </dt>
        <dd className="font-semibold">
          {task.estimateHours !== undefined
            ? `${task.estimateHours > 1 ? `${task.estimateHours} hrs` : "hr"}`
            : "-"}
        </dd>
      </Card>
    </dl>
  );
};

export default DetailsList;
