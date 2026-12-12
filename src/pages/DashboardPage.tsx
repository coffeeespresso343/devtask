import ProjectOverview from "@/components/dashboard/ProjectOverview";
import RecentActivity from "@/components/dashboard/RecentActivity";
import StatCard from "@/components/dashboard/StatCard";
import UpcomingDeadlines from "@/components/dashboard/UpcomingDeadlines";
import WelcomeBanner from "@/components/dashboard/WelcomeBanner";
import { stats } from "@/data/dashboard";
import { useMetrics } from "@/hooks/useMetrics";

const DashboardPage = () => {
  const metrics = useMetrics();
  const live: Record<string, number> = {
    completed: metrics.completed,
    active: metrics.active,
    overdue: metrics.overDue,
    projects: metrics.projects,
  };

  return (
    <div className="space-y-6">
      <WelcomeBanner />
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((s) => (
          <StatCard key={s.id} stat={{ ...s, value: live[s.id] ?? s.value }} />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <ProjectOverview live={metrics.overview} />
        <RecentActivity />
        <UpcomingDeadlines />
      </section>
    </div>
  );
};

export default DashboardPage;
