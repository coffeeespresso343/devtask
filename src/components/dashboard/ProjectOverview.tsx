import { useState } from "react";
import Card from "../ui/Card";
import { overviewByMonth, type OverviewRange } from "@/data/dashboard";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

const ProjectOverview = ({
  live,
}: {
  live?: {
    completed: number;
    inProgress: number;
    notStarted: number;
  };
}) => {
  const [range, setRange] = useState<OverviewRange>("This month");
  const base = overviewByMonth[range] ?? {
    completed: 0,
    inProgress: 0,
    notStarted: 0,
  };
  const d = range === "This month" && live ? live : base;

  const rows = [
    { label: "Completed", value: d.completed, color: "#8B5CF6" },
    { label: "In Progress", value: d.inProgress, color: "#38B2F6" },
    { label: "Not Started", value: d.notStarted, color: "#475569" },
  ];

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-bold">Project Overview</h2>
        <select
          name="range"
          value={range}
          onChange={(e) => setRange(e.target.value as OverviewRange)}
          className="rounded-lg border border-line bg-elevated px-2 py-1 text-xs"
        >
          {Object.keys(overviewByMonth).map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </div>

      <div className="relative mx-auto h-44 w-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={rows}
              dataKey="value"
              innerRadius={58}
              outerRadius={78}
              stroke="none"
              paddingAngle={2}
            >
              {rows.map((r) => (
                <Cell key={r.label} fill={r.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold">{d.completed}%</span>
          <span className="text-xs text-muted">Overall Progress</span>
        </div>
      </div>

      <ul className="mt-4 space-y-2 text-sm">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-muted">
              <span
                className="size-2.5 rounded-full"
                style={{ background: r.color }}
              />
              {r.label}
            </span>
            <span className="font-semibold">{r.value}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default ProjectOverview;
