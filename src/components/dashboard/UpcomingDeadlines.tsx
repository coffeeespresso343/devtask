import { deadlines } from "@/data/dashboard";
import Card from "../ui/Card";
import { Clock } from "lucide-react";
import { PriorityBadge } from "../ui/Badge";

const bar = { high: "bg-danger", medium: "bg-warning", low: "bg-success" };

const UpcomingDeadlines = () => {
  return (
    <Card>
      <h2 className="mb-4 font-bold">Upcoming Deadlines</h2>
      <ul className="space-y-3">
        {deadlines.map((d) => (
          <li
            key={d.id}
            className="flex items-center gap-3 rounded-xl bg-elevated p-3"
          >
            <span className={`h-10 w-1 rounded-full ${bar[d.priority]}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{d.title}</p>
              <p className="flex items-center gap-1 text-xs text-muted">
                <Clock size={12} className="shrink-0" /> {d.when}
              </p>
            </div>
            <PriorityBadge priority={d.priority} />
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default UpcomingDeadlines;
