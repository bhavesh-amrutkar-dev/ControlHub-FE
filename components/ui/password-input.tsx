// components/ui/password-input.tsx

"use client";

import { InputHTMLAttributes, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import Label from "./label.";


interface PasswordInputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
}

export default function PasswordInput({
  label,
  required = false,
  className = "",
  ...props
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      {label && (
        <Label required={required}>
          {label}
        </Label>
      )}

      <div className="relative">
        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

        <input
          {...props}
          type={showPassword ? "text" : "password"}
          className={`
            h-14
            w-full
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
            pl-12
            pr-12
            text-sm
            text-slate-900
            placeholder:text-slate-400
            placeholder:font-normal
            outline-none
            transition-all
            focus:border-blue-500
            focus:bg-white
            focus:ring-4
            focus:ring-blue-100
            ${className}
          `}
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="
            absolute
            right-4
            top-1/2
            -translate-y-1/2
            text-slate-400
            transition
            hover:text-slate-700
          "
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}