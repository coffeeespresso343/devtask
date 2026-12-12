import { useDataStore } from "@/store/dataStore";
import { useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import ChartCard from "./ChartCard";
import { tooltip } from "@/lib/styles";
import { PRIORITY_OPTIONS } from "@/lib/constants";

const priorityColor = { high: "#EF4444", medium: "#F59E0B", low: "#10B981" };

const PriorityDonut = () => {
  const { tasks } = useDataStore();

  const byPriority = useMemo(
    () =>
      PRIORITY_OPTIONS.map((p) => ({
        name: p.label,
        value: tasks.filter((t) => t.priority === p.value).length,
        fill: priorityColor[p.value],
      })),
    [tasks],
  );
  return (
    <ChartCard header="priority">
      <ResponsiveContainer width="100%" height="100%" className={"relative"}>
        <PieChart data={byPriority}>
          <Pie
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={85}
            stroke="none"
            paddingAngle={3}
          >
            {byPriority.map((p) => (
              <Cell key={p.name} fill={p.fill} />
            ))}
          </Pie>
          <Tooltip {...tooltip} />
        </PieChart>
        <ul className="absolute bottom-0 right-0 flex gap-2">
          {PRIORITY_OPTIONS.map((p) => (
            <li key={p.value} className="flex items-center gap-1">
              <span
                className="size-2 rounded-full"
                style={{ background: `${priorityColor[p.value]}` }}
              />
              <span className="text-muted text-xs">{p.label}</span>
            </li>
          ))}
        </ul>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default PriorityDonut;
