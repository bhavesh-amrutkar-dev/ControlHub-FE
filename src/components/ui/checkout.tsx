// components/ui/checkbox.tsx

import { InputHTMLAttributes } from "react";

interface CheckboxProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Checkbox({
  label,
  ...props
}: CheckboxProps) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-600">
      <input
        type="checkbox"
        className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        {...props}
      />

      {label}
    </label>
  );
}