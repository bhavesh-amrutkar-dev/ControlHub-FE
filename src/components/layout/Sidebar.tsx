"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Database,
  Users,
  ActivitySquare,
  Settings,
} from "lucide-react";
import { useSidebar } from "@/src/hooks/userSidebar";

const iconMap = {
  LayoutDashboard,
  Database,
  Users,
  ActivitySquare,
  Settings,
};

export default function Sidebar() {
  const pathname = usePathname();

  const { items, loading } =
    useSidebar();

  if (loading) {
    return (
      <aside className="hidden xl:block w-72 shrink-0 border-r border-slate-200 bg-slate-950 text-slate-100">
        <div className="p-6">Loading menu...</div>
      </aside>
    );
  }

  return (
    <aside className="hidden xl:flex w-72 shrink-0 flex-col border-r border-slate-200 bg-slate-950 text-slate-100">
      <div className="flex h-20 items-center border-b border-white/10 px-6 text-white">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-white/10 text-xl font-semibold">
          C
        </div>
        <div className="ml-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-400">ControlHub</p>
          <p className="text-lg font-semibold text-white">Admin panel</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        {items.map((item) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];

          const isActive =
            pathname === item.path;

          return (
            <Link
              key={item.id}
              href={item.path}
              className={`flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-slate-900 text-white shadow-lg"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {Icon && (
                <Icon className="h-5 w-5" />
              )}

              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-4 m-4 shadow-sm">
        <div className="flex items-center gap-3 text-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800 text-slate-100">
            <span className="text-base">★</span>
          </div>
          <div>
            <p className="font-semibold text-white">Premium analytics</p>
            <p className="text-xs text-slate-400">Upgrade later to unlock advanced reports.</p>
          </div>
        </div>
      </div>
    </aside>
  );
}