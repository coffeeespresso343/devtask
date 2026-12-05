import { CheckCircle2, Plus } from "lucide-react";

interface HeaderProps {
  totalTasks: number;
  completedTasks: number;
  onAddTask: () => void;
}

const Header = ({ totalTasks, completedTasks, onAddTask }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between border-b border-white/10 pb-6">
      <div>
        <h1 className="text-3xl font-bold text-white">DevTask</h1>

        <p className="mt-1 text-sm text-gray-400">
          Manage your daily development tasks.
        </p>
      </div>

      <div className="flex items-center gap-5">
        <div className="text-right">
          <p className="text-sm text-gray-400">Completed</p>
          <p className="flex items-center justify-end gap-2 font-semibold text-green-400">
            <CheckCircle2 size={16} />
            {completedTasks}/{totalTasks}
          </p>
        </div>

        <button
          onClick={onAddTask}
          className="flex  items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium bg-violet-600 hover:bg-violet-400 active:scale-95 transition-all"
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>
    </header>
  );
};

export default Header;
