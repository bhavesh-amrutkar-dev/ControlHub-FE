export default function ActivityPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Activity</h1>
        <p className="mt-3 text-slate-600">Track audit events, logs, and recent administrator actions.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-xl font-semibold text-slate-900">Latest events</h2>
        <p className="mt-3 text-slate-600">A clean timeline of user actions and system updates.</p>
      </div>
    </div>
  );
}
