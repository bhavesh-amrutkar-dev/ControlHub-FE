import {
  Activity,
  BarChart3,
  Database,
  ShieldCheck,
  Users,
} from "lucide-react";

const overviewCards = [
  {
    title: "Active datasets",
    value: "128",
    icon: Database,
    detail: "Live sources connected",
  },
  {
    title: "Team members",
    value: "42",
    icon: Users,
    detail: "Active users this month",
  },
  {
    title: "Secure requests",
    value: "4.9k",
    icon: ShieldCheck,
    detail: "Protected API calls",
  },
  {
    title: "Reports generated",
    value: "316",
    icon: BarChart3,
    detail: "Updated in real time",
  },
];

const recentActivity = [
  {
    title: "Dataset sync completed",
    description: "Customer orders dataset was refreshed successfully.",
    time: "2 hours ago",
  },
  {
    title: "New user added",
    description: "A sales manager account was created.",
    time: "5 hours ago",
  },
  {
    title: "Permission updated",
    description: "Admin rights were granted for analytics reports.",
    time: "Yesterday",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Welcome back</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">Control your data estate with confidence.</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">Build secure workflows, access reports, and manage users from a polished admin source of truth.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:w-[380px]">
            <div className="rounded-3xl border border-slate-200 bg-slate-950 p-4 text-white shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Live status</p>
              <p className="mt-4 text-3xl font-semibold">Secure</p>
              <p className="mt-2 text-sm text-slate-300">All critical services are operating normally.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-950 p-4 text-white shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Sync cadence</p>
              <p className="mt-4 text-3xl font-semibold">Every 15 mins</p>
              <p className="mt-2 text-sm text-slate-300">Datasets update automatically.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewCards.map((card) => {
          const Icon = card.icon;

          return (
            <div key={card.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">{card.title}</p>
              <p className="mt-4 text-3xl font-semibold text-slate-900">{card.value}</p>
              <p className="mt-3 text-sm text-slate-500">{card.detail}</p>
            </div>
          );
        })}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Recent activity</p>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">What happened last</h2>
            </div>
            <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600">Live</span>
          </div>

          <div className="mt-6 space-y-4">
            {recentActivity.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                  </div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Quick actions</p>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">Accelerate setup</h2>
            </div>
            <Activity className="h-6 w-6 text-slate-500" />
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Review access controls</p>
              <p className="mt-1 text-sm text-slate-600">Check permissions for your team and secure sensitive dashboards.</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="font-semibold text-slate-900">Configure data sources</p>
              <p className="mt-1 text-sm text-slate-600">Connect your first systems and validate the data sync schedule.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
