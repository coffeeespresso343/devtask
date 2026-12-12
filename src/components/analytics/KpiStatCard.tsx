import { motion } from "framer-motion";
import {
  AlertTriangle,
  ChartNoAxesColumn,
  Hourglass,
  ListCheck,
} from "lucide-react";
import { useCountUp } from "@/hooks/useCountUp";

export type KPIType =
  | "totalTasks"
  | "completionRate"
  | "overDue"
  | "hoursRemaining";

export interface KPI {
  id: KPIType;
  label: string;
  suffix?: string;
  value: number;
}

const statConfig = {
  totalTasks: {
    icon: ListCheck,
    color: "#0284C7",
  },
  completionRate: {
    icon: ChartNoAxesColumn,
    color: "#16A34A",
  },
  overDue: {
    icon: AlertTriangle,
    color: "#DC2626",
  },
  hoursRemaining: {
    icon: Hourglass,
    color: "#9333EA",
  },
};

const KpiStatCard = ({ kpi }: { kpi: KPI }) => {
  const Icon = statConfig[kpi.id].icon ?? ListCheck;
  const hex = statConfig[kpi.id].color;
  const valueCount = useCountUp(kpi.value, { duration: 1500 });

  return (
    <motion.article
      whileHover={{ y: -3 }}
      className="rounded-card border border-line bg-card p-4 lg:p-6"
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className="rounded-xl p-2"
          style={{ background: `${hex}26`, color: hex }}
        >
          <Icon size={16} />
        </span>
        <p className="text-xs font-semibold text-muted">{kpi.label}</p>
      </div>
      <p className="mt-1 text-2xl font-extrabold">
        {valueCount} {kpi.suffix ?? null}
      </p>
    </motion.article>
  );
};

export default KpiStatCard;
