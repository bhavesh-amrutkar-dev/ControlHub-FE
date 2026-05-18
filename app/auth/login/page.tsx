// app/(auth)/login/page.tsx

import LoginForm from "./components/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <div className="mb-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
          Authentication
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          Welcome back
        </h1>

        <p className="mt-3 text-base text-slate-500">
          Sign in to continue to your dashboard.
        </p>
      </div>

      <LoginForm />
    </div>
  );
}