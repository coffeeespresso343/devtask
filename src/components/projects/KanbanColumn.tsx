import { cn } from "@/lib/cn";
import type { Task, TaskStatus } from "@/types";
import { useDroppable } from "@dnd-kit/core";
import { ListX, Plus } from "lucide-react";
import { DraggableTaskCard } from "./TaskCard";
import { TaskStatusBadge } from "../ui/Badge";
import EmptyState from "../ui/EmptyState";
import { Button } from "../ui/Button";

interface Props {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  onAdd: (status: TaskStatus) => void;
  onOpen: (id: string) => void;
}

const KanbanColumn = ({ id, title, tasks, onAdd, onOpen }: Props) => {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <section
      ref={setNodeRef}
      className={cn(
        "min-w-[78%] snap-start rounded-card border border-line bg-card p-3 sm:min-w-0 sm:flex-1",
        isOver && "border-primary/60 bg-primary/5",
      )}
    >
      <header className="flex border-b border-line mb-3 items-center justify-between px-1 pb-2">
        <div className="flex items-center gap-2">
          <TaskStatusBadge status={id} label={title} />
          <span className="rounded-full bg-elevated px-2 py-0.5 text-xs text-muted">
            {tasks.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onAdd(id)}
          className="rounded-lg p-2.5 lg:p-1.5 text-muted bg-elevated/70 hover:bg-elevated hover:text-fg"
        >
          <Plus size={16} />
        </button>
      </header>

      <div className="flex min-h-24 flex-col gap-3">
        {tasks.length === 0 && (
          <EmptyState
            icon={ListX}
            title="No tasks here"
            message="Drop one or add a task."
            action={
              <Button
                onClick={() => onAdd(id)}
                variant="ghost"
                className="border border-line"
              >
                <Plus size={14} strokeWidth={2.5} />
                Add task
              </Button>
            }
          />
        )}

        {tasks.map((t) => (
          <DraggableTaskCard key={t.id} task={t} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
};

export default KanbanColumn;
