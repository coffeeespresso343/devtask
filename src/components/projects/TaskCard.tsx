import { cn } from "@/lib/cn";
import type { Task } from "@/types";
import { useDraggable } from "@dnd-kit/core";
import { memo } from "react";
import { PriorityBadge } from "../ui/Badge";
import { Calendar, MoreHorizontal } from "lucide-react";
import { formatDate } from "@/utils/date";
import { getUser } from "@/data/seed";
import Avatar from "../ui/Avatar";

interface Props {
  task: Task;
  dragging?: boolean;
}
export const TaskCard = memo(function TaskCard({ task, dragging }: Props) {
  return (
    <div
      className={cn(
        "rounded-xl border border-line  p-3 transition bg-card hover:border-primary/50 hover:shadow-lg",
        dragging && "rotate-2 border-primary shadow-glow",
        "group hover:-translate-y-0.5",
      )}
    >
      <div className="flex items-start justify-between">
        <p className="text-sm font-semibold">{task.title}</p>

        <MoreHorizontal size={16} className="text-muted group-hover:text-fg" />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
          {task.category}
        </span>
        <PriorityBadge priority={task.priority} />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assigneeIds.map((id) => {
            const user = getUser(id);
            return user ? (
              <Avatar
                key={user.id}
                name={user.name}
                color={user.avatarColor}
                size="sm"
                className="ring-2 ring-elevated"
              />
            ) : null;
          })}

          {task.assigneeIds.length > 3 && (
            <span className="flex size-6 items-center justify-center rounded-full bg-elevated text-[10px] font-bold ring-2 ring-elevated">
              +{task.assigneeIds.length - 3}
            </span>
          )}
        </div>
        {task.dueDate && (
          <span className="flex items-center gap-1 text-xs text-muted">
            <Calendar size={12} /> {formatDate(task.dueDate)}
          </span>
        )}
      </div>
    </div>
  );
});

export const DraggableTaskCard = ({
  task,
  onOpen,
}: {
  task: Task;
  onOpen: (id: string) => void;
}) => {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: task.id,
  });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={() => onOpen(task.id)}
      className={cn(
        "cursor-grab select-none [-webkit-touch-callout:none] touch-manipulation active:cursor-grabbing",
        isDragging && "opacity-30 rotate-2",
      )}
    >
      <TaskCard task={task} />
    </div>
  );
};
