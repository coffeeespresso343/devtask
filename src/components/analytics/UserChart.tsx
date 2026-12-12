import { users } from "@/data/seed";
import { useDataStore } from "@/store/dataStore";
import { useMemo } from "react";
import ChartCard from "./ChartCard";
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
import { tick, tooltip } from "@/lib/styles";

const UserChart = () => {
  const tasks = useDataStore((s) => s.tasks);
  const byUser = useMemo(
    () =>
      users.map((u) => ({
        name: u.name.split(" ")[0] ?? u.name,
        tasks: tasks.filter(
          (t) => t.assigneeIds.includes(u.id) && t.status !== "done",
        ).length,
        fill: u.avatarColor ?? "#F59E0B",
      })),
    [tasks],
  );
  return (
    <ChartCard header="person">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={byUser}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
          <XAxis dataKey="name" tick={tick} axisLine={false} tickLine={false} />
          <YAxis
            allowDecimals={false}
            tick={tick}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip {...tooltip} />
          <Bar dataKey="tasks" barSize={40} radius={[8, 8, 0, 0]}>
            {byUser.map((u, i) => (
              <Cell key={`index-${i}`} fill={u.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};

export default UserChart;
