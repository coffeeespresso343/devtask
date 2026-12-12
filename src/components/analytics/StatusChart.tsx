import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartCard from "./ChartCard";
import { useMemo } from "react";
import { TASK_STATUS_OPTIONS } from "@/lib/constants";
import type { TaskStatus } from "@/types";
import { useDataStore } from "@/store/dataStore";
import { tick, tooltip } from "@/lib/styles";

const statusColor: Record<TaskStatus, string> = {
  todo: "#6366F1",
  "in-progress": "#3B82F6",
  done: "#10B981",
};

const StatusChart = () => {
  const tasks = useDataStore((s) => s.tasks);
  const byStatus = useMemo(
    () =>
      TASK_STATUS_OPTIONS.map((s) => ({
        name: s.label,
        value: tasks.filter((t) => t.status === s.value).length,
        fill: statusColor[s.value],
      })),
    [tasks],
  );

  return (
    <ChartCard header="status">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={byStatus}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis dataKey="name" tick={tick} axisLine={false} tickLine={false} />
          <YAxis
            tick={tick}
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip {...tooltip} />
          <Bar dataKey="value" barSize={40} radius={[8, 8, 0, 0]}>
            {byStatus.map((d) => (
              <Cell key={d.name} fill={d.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default StatusChart;
