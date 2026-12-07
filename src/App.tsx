import { useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/initialTasks";
import type {
  CreateTaskInput,
  Task,
  TaskStatus,
  UpdateTaskInput,
} from "./types/task.types";
import TaskForm from "./components/TaskForm";
import { updateProperty } from "./utils/updateProperty";
import EditTaskModal from "./components/EditTaskModal";

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

  const handleAddTask = (data: CreateTaskInput): void => {
    const newTask: Task = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
  };

  const handleDeleteTask = (id: string): void => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleCompleteTask = (id: string): void => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? updateProperty(task, "status", "completed") : task,
      ),
    );
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  const handleUpdateTask = (id: string, data: UpdateTaskInput): void => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...data } : task)),
    );
  };

  return (
    <>
      <main className="min-h-screen bg-[#09090b] px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <Header
            totalTasks={tasks.length}
            completedTasks={completedTasks}
            onAddTask={() => setIsFormOpen(true)}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {statuses.map((status) => (
              <TaskList
                key={status}
                tasks={tasks}
                status={status}
                onDelete={handleDeleteTask}
                onComplete={handleCompleteTask}
                onAddTask={() => setIsFormOpen(true)}
                onEdit={setSelectedTask}
              />
            ))}
          </div>
        </div>
      </main>

      {isFormOpen && (
        <TaskForm
          onSubmit={handleAddTask}
          onClose={() => setIsFormOpen(false)}
        />
      )}

      {selectedTask && (
        <EditTaskModal
          task={selectedTask}
          onSave={handleUpdateTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </>
  );
}

export default App;
