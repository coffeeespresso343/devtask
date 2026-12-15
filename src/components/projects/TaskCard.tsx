import { cn } from "@/lib/cn";
import type { Task } from "@/types";
import { useDraggable } from "@dnd-kit/core";
import { memo } from "react";
import { PriorityBadge } from "../ui/Badge";
import { Calendar } from "lucide-react";
import { formatDate } from "@/utils/date";
import { getUser } from "@/data/seed";
import Avatar from "../ui/Avatar";

interface CardProps {
  task: Task;
  dragging?: boolean;
  onOpen?: (id: string) => void;
}
export const TaskCard = memo(function TaskCard({
  task,
  dragging,
  onOpen,
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border border-line  p-3 transition bg-card hover:border-primary/50 hover:shadow-lg",
        dragging && "rotate-2 border-primary shadow-glow",
        "group hover:-translate-y-0.5",
      )}
    >
      {onOpen ? (
        <button
          type="button"
          onClick={() => onOpen(task.id)}
          className="text-left text-sm font-semibold after:absolute after:inset-0 after:content-['']"
        >
          {task.title}
        </button>
      ) : (
        <p className="text-sm font-semibold">{task.title}</p>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
          {task.category}
        </span>
        <PriorityBadge priority={task.priority} />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assigneeIds.slice(0, 3).map((id) => {
            const user = getUser(id);
            return user ? (
              <Avatar
                key={id}
                name={user.name ?? "?"}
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
      role="group"
      className={cn(
        "cursor-grab select-none [-webkit-touch-callout:none] touch-manipulation active:cursor-grabbing",
        isDragging && "opacity-30 rotate-2",
      )}
    >
      <TaskCard task={task} onOpen={onOpen} />
    </div>
  );
};
