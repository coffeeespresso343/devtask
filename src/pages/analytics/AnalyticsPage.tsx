import KpiStatCard, { type KPI } from "@/components/analytics/KpiStatCard";
import PriorityDonut from "@/components/analytics/PriorityDonut";
import ProjectChart from "@/components/analytics/ProjectChart";
import StatusChart from "@/components/analytics/StatusChart";
import UserChart from "@/components/analytics/UserChart";
import PageTitle from "@/components/page/PageTitle";
import { useMetrics } from "@/hooks/useMetrics";
import { useDataStore } from "@/store/dataStore";
import { BarChart3 } from "lucide-react";

const AnalyticsPage = () => {
  const { tasks } = useDataStore();
  const metric = useMetrics();

  const hoursLeft = tasks
    .filter((t) => t.status !== "done")
    .reduce((sum, t) => sum + (t.estimateHours ?? 0), 0);

  const kpis: KPI[] = [
    { id: "totalTasks", label: "Total tasks", value: metric.total },
    {
      id: "completionRate",
      label: "Completion Rate",
      suffix: "%",
      value: metric.overview.completed,
    },
    { id: "overDue", label: "Over Due", value: metric.overDue },
    {
      id: "hoursRemaining",
      label: "Hours Remaining",
      suffix: "hrs",
      value: hoursLeft,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <PageTitle label="Analytics" icon={BarChart3} />
      </div>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <KpiStatCard key={k.id} kpi={k} />
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <StatusChart />
        <PriorityDonut />
        <ProjectChart />
        <UserChart />
      </div>
    </div>
  );
};

export default AnalyticsPage;
