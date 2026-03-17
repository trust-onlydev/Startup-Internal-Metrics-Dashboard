type ActivityItem = {
  id: string;
  user: string;
  action: string;
  createdAt: string;
};

export function ActivityTable({ activity }: { activity: ActivityItem[] }) {
  return (
    <section className="rounded-xl border border-cardBorder bg-card/60 p-4 shadow-sm backdrop-blur">
      <h3 className="mb-3 text-sm font-medium text-foreground">
        Recent activity
      </h3>
      <div className="overflow-hidden rounded-lg border border-cardBorder/70">
        <table className="min-w-full divide-y divide-cardBorder bg-slate-950/60 text-sm">
          <thead className="bg-slate-900/60">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                User
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                Action
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
                Date
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cardBorder/70">
            {activity.map((item) => (
              <tr key={item.id} className="hover:bg-slate-900/70">
                <td className="px-4 py-2 align-top text-sm text-foreground">
                  {item.user}
                </td>
                <td className="px-4 py-2 align-top text-sm text-gray-300">
                  {item.action}
                </td>
                <td className="px-4 py-2 align-top text-xs text-gray-400">
                  {item.createdAt}
                </td>
              </tr>
            ))}
            {activity.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="px-4 py-6 text-center text-sm text-gray-500"
                >
                  No recent activity yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

