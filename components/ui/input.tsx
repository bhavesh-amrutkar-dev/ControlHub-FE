// components/ui/input.tsx

import { InputHTMLAttributes, ReactNode } from "react";
import Label from "./label.";


interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  icon?: ReactNode;
}

export default function Input({
  label,
  required = false,
  icon,
  className = "",
  ...props
}: InputProps) {
  return (
    <div>
      {label && (
        <Label required={required}>
          {label}
        </Label>
      )}

      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </div>
        )}

       <input
  {...props}
  className={`
    h-14
    w-full
    rounded-2xl
    border
    border-slate-200
    bg-slate-50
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
    ${icon ? "pl-12 pr-4" : "px-4"}
    ${className}
  `}
/>
      </div>
    </div>
  );
}