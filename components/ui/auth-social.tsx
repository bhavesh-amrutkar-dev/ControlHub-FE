// components/ui/auth-social-button.tsx

import { ButtonHTMLAttributes, ReactNode } from "react";

interface AuthSocialButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  children: ReactNode;
}

export default function AuthSocialButton({
  icon,
  children,
  className = "",
  ...props
}: AuthSocialButtonProps) {
  return (
    <button
      {...props}
      className={`
        flex
        h-14
        w-full
        items-center
        justify-center
        gap-3
        rounded-2xl
        border
        border-slate-200
        bg-white
        px-4
        text-sm
        font-medium
        text-slate-700
        transition-all
        duration-200
        hover:bg-slate-50
        hover:border-slate-300
        active:scale-[0.99]
        ${className}
      `}
    >
      {icon}

      <span>{children}</span>
    </button>
  );
}