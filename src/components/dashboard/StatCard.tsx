import type { Stat } from "@/data/dashboard";
import { memo } from "react";
import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import {
  AlertTriangle,
  CheckCircle2,
  FolderKanban,
  ListTodo,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { useCountUp } from "@/hooks/useCountUp";

const icons: Record<string, LucideIcon> = {
  completed: CheckCircle2,
  active: ListTodo,
  overdue: AlertTriangle,
  projects: FolderKanban,
};

const color = {
  primary: "#8B5CF6",
  info: "#3B82F6",
  warning: "#F59E0B",
  success: "#10B981",
};

const StatCard = memo(function StatCard({ stat }: { stat: Stat }) {
  const Icon = icons[stat.id] ?? CheckCircle2;
  const hex = color[stat.tone];
  const sign = stat.change > 0 ? "+" : "";
  const countValue = useCountUp(stat.value, { duration: 1500 });
  const countChange = useCountUp(stat.change, { duration: 1500 });

  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="rounded-card border border-line bg-card p-4 lg:p-6"
    >
      <div className="flex items-center gap-3">
        <span
          className="rounded-xl p-2"
          style={{ background: `${hex}26`, color: hex }}
        >
          <Icon size={18} />
        </span>
        <h3 className="text-xs font-medium text-muted lg:text-sm">
          {stat.title}
        </h3>
      </div>

      <div className="mt-3 flex items-end justify-between">
        <div>
          <p className="text-3xl font-extrabold tabular-nums">{countValue}</p>
          <p
            className={cn(
              "text-xs font-semibold",
              stat.change < 0
                ? "text-danger"
                : stat.change > 0
                  ? "text-success"
                  : "text-muted",
            )}
          >
            {sign}
            {countChange}%
          </p>
        </div>
        <div className="h-12 w-24">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={stat.trend.map((v, i) => ({ i, v }))}>
              <Area
                type="monotone"
                dataKey="v"
                fill={hex}
                stroke={hex}
                fillOpacity={0.15}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.article>
  );
});

export default StatCard;
