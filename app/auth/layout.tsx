// app/(auth)/layout.tsx

import type { ReactNode } from "react";
import {
  ShieldCheck,
  Activity,
  Users,
  LockKeyhole,
} from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        {/* LEFT PANEL */}
        <div className="relative hidden w-[55%] overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 lg:flex">
          {/* Glow */}
          <div className="absolute -top-32 right-[-100px] h-[320px] w-[320px] rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute bottom-[-120px] left-[-100px] h-[300px] w-[300px] rounded-full bg-cyan-300/10 blur-3xl" />

          {/* Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">
            {/* BRAND */}
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 backdrop-blur-md">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-tight text-white">
                  NexusFlow
                </h2>
                <p className="text-sm text-blue-100/70">
                  Enterprise Platform
                </p>
              </div>
            </div>

            {/* HERO */}
            <div className="max-w-xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 backdrop-blur-md">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-medium tracking-wide text-blue-50">
                  SYSTEM ACTIVE
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-tight tracking-tight text-white xl:text-6xl">
                Secure access for modern teams.
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-8 text-blue-100/70">
                Manage authentication, permissions, sessions, and enterprise
                workflows from one intelligent platform.
              </p>

              {/* STATS */}
              <div className="mt-12 grid grid-cols-3 gap-5">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                  <Users className="mb-3 h-5 w-5 text-blue-200" />
                  <h3 className="text-2xl font-bold text-white">24k+</h3>
                  <p className="mt-1 text-sm text-blue-100/60">
                    Active Users
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                  <Activity className="mb-3 h-5 w-5 text-blue-200" />
                  <h3 className="text-2xl font-bold text-white">99.99%</h3>
                  <p className="mt-1 text-sm text-blue-100/60">Uptime</p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                  <LockKeyhole className="mb-3 h-5 w-5 text-blue-200" />
                  <h3 className="text-2xl font-bold text-white">AES-256</h3>
                  <p className="mt-1 text-sm text-blue-100/60">Encrypted</p>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="flex items-center gap-3 text-sm text-blue-100/50">
              <span>SOC 2 Certified</span>
              <span>•</span>
              <span>GDPR Compliant</span>
              <span>•</span>
              <span>Enterprise Security</span>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex w-full items-center justify-center bg-white px-6 py-10 lg:w-[45%] lg:px-16">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}