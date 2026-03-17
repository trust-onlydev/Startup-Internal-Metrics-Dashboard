type Overview = {
  totalUsers: number;
  monthlyRevenue: number;
  activeUsers: number;
  apiRequests: number;
};

export function MetricsCards({ overview }: { overview: Overview }) {
  const items = [
    { label: "Total Users", value: overview.totalUsers.toLocaleString() },
    {
      label: "Monthly Revenue",
      value: overview.monthlyRevenue.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
      })
    },
    { label: "Active Users", value: overview.activeUsers.toLocaleString() },
    { label: "API Requests", value: overview.apiRequests.toLocaleString() }
  ];

  return (
    <section className="grid gap-4 md:grid-cols-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-cardBorder bg-card/60 p-4 shadow-sm backdrop-blur"
        >
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
            {item.label}
          </p>
          <p className="mt-3 text-2xl font-semibold text-foreground">
            {item.value}
          </p>
        </div>
      ))}
    </section>
  );
}

