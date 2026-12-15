import PageTitle from "@/components/page/PageTitle";
import ListView from "@/components/projects/ListView";
import TaskDetailsHost from "@/components/tasks/TaskDetailsHost";
import SearchInput from "@/components/ui/Search";
import Select from "@/components/ui/Select";
import {
  FILTERED_TASK_STATUS_OPTIONS,
  type TaskStatusFilter,
} from "@/lib/constants";
import { navItems } from "@/lib/nav";
import { useAuthStore } from "@/store/authStore";
import { useDataStore } from "@/store/dataStore";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

const MyTaskPage = () => {
  const { tasks } = useDataStore();
  const [, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<TaskStatusFilter>("all");
  const me = useAuthStore((s) => s.user?.id ?? "");

  const mine = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (t.assigneeIds ?? []).includes(me) &&
          (status === "all" || status === t.status) &&
          t.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [tasks, query, status, me],
  );

  const handleOpen = (taskId: string) => {
    setParams((p) => {
      p.set("task", taskId);
      return p;
    });
  };

  return (
    <div className="space-y-6">
      <PageTitle label="My Tasks" icon={navItems[2].icon} />

      <div className="flex gap-3">
        <div className="mt-0 max-w-xs">
          <SearchInput
            query={query}
            setQuery={setQuery}
            placeholder="Search tasks..."
          />
        </div>
        <div className="w-40 mt-0">
          <Select
            value={status}
            options={FILTERED_TASK_STATUS_OPTIONS}
            onChange={(e) => {
              setStatus(e.target.value as TaskStatusFilter);
            }}
          />
        </div>
      </div>

      <ListView tasks={mine} onOpen={handleOpen} />

      <TaskDetailsHost />
    </div>
  );
};

export default MyTaskPage;
