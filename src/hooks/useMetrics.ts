import { useDataStore } from "@/store/dataStore";
import { isOverDue } from "@/utils/tasks";
import { useMemo } from "react";

export function useMetrics() {
  const tasks = useDataStore((s) => s.tasks);
  const projects = useDataStore((s) => s.projects);

  return useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.status === "done").length;
    const inProgress = tasks.filter((t) => t.status === "in-progress").length;

    const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);
    const completedPct = pct(done);
    const inProgressPct = pct(inProgress);

    return {
      total,
      completed: done,
      active: total - done,
      overDue: tasks.filter((t) => isOverDue(t)).length,
      projects: projects.length,
      overview: {
        completed: completedPct,
        inProgress: inProgressPct,
        notStarted: total ? Math.max(0, 100 - completedPct - inProgressPct) : 0,
      },
    };
  }, [tasks, projects]);
}
