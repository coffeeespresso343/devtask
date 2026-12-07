import { CheckCircle, Edit2, Loader, Plus } from "lucide-react";
import type { Task, TaskStatus } from "../types/task.types";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  status: TaskStatus;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
  onAddTask: () => void;

  onEdit: (task: Task) => void;
}

const statusColors: Record<TaskStatus, string> = {
  todo: "text-gray-400",
  "in-progress": "text-yellow-400",
  completed: "text-green-400",
};

const TaskList = ({
  tasks,
  status,
  onDelete,
  onComplete,
  onAddTask,
  onEdit,
}: TaskListProps) => {
  const filteredTasks = tasks.filter((task) => task.status === status);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2
          className={`flex items-center gap-2 font-semibold capitalize ${statusColors[status]}`}
        >
          {status.replace("-", " ")}
          {status === "completed" ? (
            <CheckCircle size={17} />
          ) : status === "in-progress" ? (
            <Loader size={17} />
          ) : (
            <Edit2 size={17} />
          )}
        </h2>

        <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-gray-400">
          {filteredTasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onComplete={onComplete}
              onEdit={onEdit}
            />
          ))
        ) : (
          <div className="flex flex-col items-center gap-4 rounded-xl bg-white/5 border border-dashed border-white/10 p-6 text-center">
            <h2 className="text-center text-sm font-semibold text-gray-500">
              No tasks yet.
            </h2>
            <button
              onClick={onAddTask}
              className="flex items-center gap-1 rounded-lg px-4 py-2.5 text-sm font-medium bg-gray-500 hover:bg-gray-400 active:scale-95 transition-all"
            >
              <Plus size={18} />
              Add Task
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default TaskList;
