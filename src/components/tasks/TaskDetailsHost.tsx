import TaskDetails from "@/pages/task/TaskDetails";
import { useDataStore } from "@/store/dataStore";
import { useSearchParams } from "react-router-dom";

const TaskDetailsHost = () => {
  const [params, setParams] = useSearchParams();
  const taskId = params.get("task");

  const tasks = useDataStore((s) => s.tasks);

  const task = tasks.find((t) => t.id === taskId);

  const handleClose = () => {
    setParams(
      (p) => {
        p.delete("task");
        return p;
      },
      { replace: true },
    );
  };

  if (!task) return null;

  return <TaskDetails task={task} onClose={handleClose} />;
};

export default TaskDetailsHost;
