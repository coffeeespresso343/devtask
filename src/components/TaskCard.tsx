import { CalendarDays, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import type { Task } from "../types/task.types";

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
  onEdit: (task: Task) => void;
}

const TaskCard = ({ task, onDelete, onComplete, onEdit }: TaskCardProps) => {
  const priorityStyles = {
    low: "bg-green-500/10 text-green-400",
    medium: "bg-yellow-500/10 text-yellow-400",
    high: "bg-red-500/10 text-red-400",
  };

  return (
    <article className="rounded-xl border border-white/10 bg-[#18181b] shadow-xs shadow-violet-400 p-4 transition hover:-translate-y-0.5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-white">{task.title}</h3>
        <span
          className={`rounded-md capitalize px-2 py-1 text-xs ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <p className="mt-3 text-sm text-gray-400">{task.description}</p>

      <div className="mt-5 flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs text-gray-500">
          <CalendarDays size={14} />
          {new Date(task.createdAt).toLocaleDateString()}
        </span>

        <div className="flex gap-2">
          {task.status !== "completed" && (
            <button
              onClick={() => onComplete(task.id)}
              className="rounded-md p-2 text-green-400 hover:bg-green-500/10 active:scale-95 transition"
              title="Complete Task"
            >
              <CheckCircle2 size={17} />
            </button>
          )}

          <button
            onClick={() => onEdit(task)}
            className="rounded-md p-2 text-violet-400 hover:bg-violet-500/10 active:scale-95 transition"
            title="Edit Task"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(task.id)}
            className="rounded-md p-2 text-red-400 hover:bg-red-500/10 active:scale-95 transition"
            title="Delete Task"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;
