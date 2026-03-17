"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

type SeriesPoint = {
  date: string;
  users: number;
  revenue: number;
};

export function MetricsCharts({ series }: { series: SeriesPoint[] }) {
  const labels = series.map((p) => p.date);

  const userGrowthData = {
    labels,
    datasets: [
      {
        label: "Users",
        data: series.map((p) => p.users),
        borderColor: "#4ade80",
        backgroundColor: "rgba(74, 222, 128, 0.15)",
        tension: 0.35,
        fill: true
      }
    ]
  };

  const revenueData = {
    labels,
    datasets: [
      {
        label: "Revenue (USD)",
        data: series.map((p) => p.revenue),
        backgroundColor: "rgba(59, 130, 246, 0.7)"
      }
    ]
  };

  const commonOptions = {
    plugins: {
      legend: {
        labels: {
          color: "#e5e7eb",
          font: { size: 11 }
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "#9ca3af", maxRotation: 0 },
        grid: { color: "rgba(55,65,81,0.4)" }
      },
      y: {
        ticks: { color: "#9ca3af" },
        grid: { color: "rgba(55,65,81,0.35)" }
      }
    }
  };

  return (
    <section className="grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-cardBorder bg-card/60 p-4 shadow-sm backdrop-blur">
        <h3 className="mb-3 text-sm font-medium text-foreground">
          User growth
        </h3>
        <Line data={userGrowthData} options={commonOptions} />
      </div>
      <div className="rounded-xl border border-cardBorder bg-card/60 p-4 shadow-sm backdrop-blur">
        <h3 className="mb-3 text-sm font-medium text-foreground">
          Revenue trend
        </h3>
        <Bar data={revenueData} options={commonOptions} />
      </div>
    </section>
  );
}

