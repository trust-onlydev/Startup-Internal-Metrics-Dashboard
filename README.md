## Startup Internal Metrics Dashboard

Internal dashboard for founders to track users, revenue, activity and API requests.

### Live deployment

- **URL**: https://startup-internal-metrics-dashboard.vercel.app/

### Screenshots

Dashboard (logged in view):

![Startup Internal Metrics Dashboard](./public/dashboard-screenshot.png)

### Tech stack

- **Frontend**: Next.js (App Router, TypeScript, Tailwind CSS)
- **Database**: Supabase (Postgres)
- **Charts**: Chart.js via `react-chartjs-2`

### Pages

- **`/`**: Login (simple password-based, backed by an env var)
- **`/dashboard`**: Protected dashboard with:
  - Metrics cards: Total Users, Monthly Revenue, Active Users, API Requests
  - Charts: User growth (line), Revenue trend (bar)
  - Activity table: User | Action | Date

### API endpoints

- **`POST /api/metrics`**

  Example request:

  ```json
  {
    "users": 120,
    "revenue": 4500,
    "api_requests": 32000
  }
  ```

  Optional field:

  ```json
  {
    "active_users": 90
  }
  ```

- **`POST /api/login`**

  Body: `{ "password": "<your dashboard password>" }`

### Supabase schema

Create the following tables in Supabase (SQL editor):

```sql
create table public.metrics (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  users integer not null,
  revenue numeric not null,
  api_requests integer not null,
  active_users integer
);

create table public.activities (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  "user" text not null,
  action text not null
);
```

### Environment variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SUPABASE_URL="https://YOUR_PROJECT_ID.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
DASHBOARD_PASSWORD="some-strong-password"
```

### Running locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000` in your browser, log in with `DASHBOARD_PASSWORD`, and navigate to `/dashboard`.

