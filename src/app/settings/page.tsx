export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Settings</h1>
        <p className="mt-3 text-slate-600">Configure platform preferences, security, and integrations.</p>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
        <h2 className="text-xl font-semibold text-slate-900">Platform settings</h2>
        <p className="mt-3 text-slate-600">Control defaults for your admin experience.</p>
      </div>
    </div>
  );
}
