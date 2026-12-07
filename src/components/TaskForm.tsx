import { X } from "lucide-react";
import type { CreateTaskInput, TaskPriority } from "../types/task.types";
import { useState } from "react";

interface TaskFormProps {
  onSubmit: (data: CreateTaskInput) => void;
  onClose: () => void;
}

const TaskForm = ({ onSubmit, onClose }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [priority, setPriority] = useState<TaskPriority>("medium");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      status: "todo",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-white/10 bg-[#18181b] p-6"
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Create New Task</h2>

          <button onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="title" className="block text-sm text-gray-300">
              Task Title
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Learn TypeScript"
              className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="desc" className="block text-sm text-gray-300">
              Description
            </label>
            <textarea
              name="desc"
              id="desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Describe your task..."
              className="w-full rounded-lg resize-none border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none focus:border-violet-500"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="priority" className="block text-sm text-gray-300">
              Priority
            </label>

            <select
              name="priority"
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              className="w-full rounded-lg border border-white/10 bg-[#09090b] px-4 py-3 text-white outline-none focus:border-violet-500"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-white/10 py-3 text-sm text-gray-300 hover:bg-white/10"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 rounded-lg bg-violet-600 text-sm py-3 font-semibold text-white hover:bg-violet-500"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
