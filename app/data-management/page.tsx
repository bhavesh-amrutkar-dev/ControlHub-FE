export default function DataManagementPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Data Management</h1>
        <p className="mt-3 text-slate-600">Monitor datasets, sync jobs, and storage health from one place.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">Dataset overview</h2>
          <p className="mt-3 text-slate-600">Quickly access the most relevant sources and sync status.</p>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-xl font-semibold text-slate-900">Recent syncs</h2>
          <p className="mt-3 text-slate-600">See when data connections last refreshed.</p>
        </div>
      </div>
    </div>
  );
}
