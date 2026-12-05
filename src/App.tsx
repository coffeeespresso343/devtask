import { useState } from "react";
import Header from "./components/Header";
import TaskList from "./components/TaskList";
import { initialTasks } from "./data/initialTasks";
import type { Task, TaskStatus } from "./types/task.types";

function App() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

  const handleAddTask = () => console.log("Add Task Clicked");

  const handleDeleteTask = (id: string): void => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };
  const handleCompleteTask = (id: string): void => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: "completed" } : task,
      ),
    );
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  return (
    <main className="min-h-screen bg-[#09090b] px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <Header
          totalTasks={tasks.length}
          completedTasks={completedTasks}
          onAddTask={handleAddTask}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {statuses.map((status) => (
            <TaskList
              key={status}
              tasks={tasks}
              status={status}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default App;
