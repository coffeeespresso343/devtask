import Card from "../ui/Card";
import { Clock, ListX } from "lucide-react";
import { PriorityBadge } from "../ui/Badge";
import { useDataStore } from "@/store/dataStore";
import { useMemo } from "react";
import EmptyState from "../ui/EmptyState";
import { Link } from "react-router-dom";
import { format, isToday, isTomorrow, parseISO } from "date-fns";

const bar = { high: "bg-danger", medium: "bg-warning", low: "bg-success" };

const label = (iso: string): string => {
  const d = parseISO(iso);
  return isToday(d) ? "Today" : isTomorrow(d) ? "Tomorrow" : format(d, "MMM d");
};

const UpcomingDeadlines = () => {
  const tasks = useDataStore((s) => s.tasks);
  const upcoming = useMemo(
    () =>
      tasks
        .filter((t) => t.status !== "done" && t.dueDate)
        .sort((a, b) => (a.dueDate ?? "").localeCompare(b.dueDate ?? ""))
        .slice(0, 3),
    [tasks],
  );

  return (
    <Card>
      <h2 className="mb-4 font-bold">Upcoming Deadlines</h2>

      {upcoming.length === 0 ? (
        <EmptyState icon={ListX} title="No upcoming deadlines." />
      ) : (
        <ul className="space-y-3">
          {upcoming.map((t) => (
            <li key={t.id}>
              <Link
                to={`/projects/${t.projectId}?task=${t.id}`}
                className="flex items-center gap-3 rounded-xl bg-elevated p-3 hover:ring-1 hover:ring-primary/40"
              >
                <span className={`h-10 w-1 rounded-full ${bar[t.priority]}`} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.title}</p>
                  <p className="flex items-center gap-1 text-xs text-muted">
                    <Clock size={12} className="shrink-0" />{" "}
                    {label(t.dueDate ?? "-")}
                  </p>
                </div>
                <PriorityBadge priority={t.priority} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
};

export default UpcomingDeadlines;
