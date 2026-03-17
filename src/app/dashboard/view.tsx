import { getMetricsOverview, getMetricSeries, getRecentActivity } from "@/lib/metrics";
import { MetricsCards } from "@/components/MetricsCards";
import { MetricsCharts } from "@/components/MetricsCharts";
import { ActivityTable } from "@/components/ActivityTable";

export async function DashboardContent() {
  const [overview, series, activity] = await Promise.all([
    getMetricsOverview(),
    getMetricSeries(),
    getRecentActivity()
  ]);

  return (
    <div className="space-y-6">
      <MetricsCards overview={overview} />
      <MetricsCharts series={series} />
      <ActivityTable activity={activity} />
    </div>
  );
}

