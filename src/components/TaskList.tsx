import { CheckCircle, Edit2, Loader } from "lucide-react";
import type { Task, TaskStatus } from "../types/task.types";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  status: TaskStatus;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
}

const TaskList = ({ tasks, status, onDelete, onComplete }: TaskListProps) => {
  const filteredTasks = tasks.filter((task) => task.status === status);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-semibold capitalize text-white">
            {status.replace("-", " ")}
          </h2>
          {status === "completed" ? (
            <CheckCircle size={17} className="text-green-400" />
          ) : status === "in-progress" ? (
            <Loader size={17} className="text-yellow-400" />
          ) : (
            <Edit2 size={17} className="text-purple-400" />
          )}
        </div>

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
            />
          ))
        ) : (
          <p className="rounded-xl bg-white/5 border border-dashed border-white/10 p-6 text-center text-sm text-gray-500">
            No tasks yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default TaskList;
