import { supabase } from "./supabase";

type Overview = {
  totalUsers: number;
  monthlyRevenue: number;
  activeUsers: number;
  apiRequests: number;
};

type SeriesPoint = {
  date: string;
  users: number;
  revenue: number;
};

type ActivityItem = {
  id: string;
  user: string;
  action: string;
  createdAt: string;
};

function generateMockOverview(): Overview {
  return {
    totalUsers: 18342,
    monthlyRevenue: 48200,
    activeUsers: 9260,
    apiRequests: 127_450_000
  };
}

function generateMockSeries(): SeriesPoint[] {
  const days = 60;
  const today = new Date();
  const points: SeriesPoint[] = [];
  let users = 4800;
  let revenue = 22000;

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);

    const growthFactor = 1 + 0.002 + Math.random() * 0.01;
    users = Math.round(users * growthFactor);

    const revPerUser = 2.4 + Math.random() * 0.4;
    revenue = Math.round((users * revPerUser) / 100) * 100;

    points.push({
      date: d.toLocaleDateString(),
      users,
      revenue
    });
  }

  return points;
}

function generateMockActivity(): ActivityItem[] {
  const names = [
    "John",
    "Lisa",
    "Priya",
    "Alex",
    "Maria",
    "Sam",
    "Chen",
    "Sofia",
    "Diego",
    "Leah"
  ];
  const actions = [
    "Signed up",
    "Upgraded to Pro",
    "Upgraded to Team",
    "Downgraded to Free",
    "Invited a teammate",
    "Connected Stripe",
    "Exported monthly report",
    "Created API key",
    "Enabled SSO",
    "Viewed usage dashboard"
  ];

  const items: ActivityItem[] = [];
  const now = new Date();

  for (let i = 0; i < 20; i++) {
    const minutesAgo = (i + 1) * (10 + Math.round(Math.random() * 20));
    const d = new Date(now.getTime() - minutesAgo * 60 * 1000);

    items.push({
      id: `mock-${i}`,
      user: names[Math.floor(Math.random() * names.length)],
      action: actions[Math.floor(Math.random() * actions.length)],
      createdAt: d.toLocaleString()
    });
  }

  return items;
}

export async function getMetricsOverview(): Promise<Overview> {
  const { data, error } = await supabase
    .from("metrics")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1);

  if (error || !data || data.length === 0) {
    if (error) {
      console.error("Error loading metrics overview", error);
    }
    return generateMockOverview();
  }

  const latest = data[0] as {
    users?: number;
    revenue?: number;
    active_users?: number;
    api_requests?: number;
  };

  return {
    totalUsers: latest.users ?? generateMockOverview().totalUsers,
    monthlyRevenue: latest.revenue ?? generateMockOverview().monthlyRevenue,
    activeUsers:
      latest.active_users ??
      latest.users ??
      generateMockOverview().activeUsers,
    apiRequests: latest.api_requests ?? generateMockOverview().apiRequests
  };
}

export async function getMetricSeries(): Promise<SeriesPoint[]> {
  const { data, error } = await supabase
    .from("metrics")
    .select("created_at, users, revenue")
    .order("created_at", { ascending: true })
    .limit(90);

  if (error || !data || data.length === 0) {
    if (error) {
      console.error("Error loading metric series", error);
    }
    return generateMockSeries();
  }

  return data.map((row) => ({
    date: new Date(row.created_at as string).toLocaleDateString(),
    users: (row as { users?: number }).users ?? 0,
    revenue: (row as { revenue?: number }).revenue ?? 0
  }));
}

export async function getRecentActivity(): Promise<ActivityItem[]> {
  const { data, error } = await supabase
    .from("activities")
    .select("id, user, action, created_at")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error || !data || data.length === 0) {
    if (error) {
      console.error("Error loading activity", error);
    }
    return generateMockActivity();
  }

  return data.map((row) => ({
    id: String((row as { id: string | number }).id),
    user: (row as { user: string }).user,
    action: (row as { action: string }).action,
    createdAt: new Date(
      (row as { created_at: string }).created_at
    ).toLocaleString()
  }));
}

