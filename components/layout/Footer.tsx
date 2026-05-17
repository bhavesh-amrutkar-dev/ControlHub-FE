export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-4 text-sm text-slate-500">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ControlHub. Built for modern data teams.</p>
        <p className="text-slate-400">Clean admin UI for secure operations.</p>
      </div>
    </footer>
  );
}