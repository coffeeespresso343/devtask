import { useDataStore } from "@/store/dataStore";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartCard from "./ChartCard";
import { tick, tooltip } from "@/lib/styles";

const cols = [
  { value: "done", label: "Done", color: "#10b981" },
  { value: "open", label: "Open", color: "#6366f1" },
];

const ProjectChart = () => {
  const { tasks, projects } = useDataStore();

  const byProject = useMemo(
    () =>
      projects.map((p) => {
        const list = tasks.filter((t) => t.projectId === p.id);
        const done = list.filter((t) => t.status === "done").length;
        return {
          name: p.name,
          done,
          open: list.length - done,
        };
      }),
    [tasks, projects],
  );

  return (
    <ChartCard header="progress">
      <ResponsiveContainer width="100%" height="100%" className={"relative"}>
        <BarChart data={byProject} layout="vertical">
          <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={tick}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={110}
            tick={tick}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip {...tooltip} />
          <Bar
            dataKey="done"
            stackId="a"
            barSize={24}
            fill={cols[0].color}
            name="Done"
          />
          <Bar
            dataKey="open"
            stackId="a"
            fill={cols[1].color}
            name="Open"
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
        <ul className="absolute bottom-0 left-0 flex items-center gap-2">
          {cols.map((c) => (
            <li key={c.value} className="flex items-center gap-1">
              <span
                className="size-2 rounded-full"
                style={{ background: c.color }}
              />
              <span className="capitalize text-muted text-xs">{c.label}</span>
            </li>
          ))}
        </ul>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default ProjectChart;
