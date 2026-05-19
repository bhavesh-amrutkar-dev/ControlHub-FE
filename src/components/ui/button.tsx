// components/ui/button.tsx

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary";
}

export default function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}: ButtonProps) {
    const styles = {
        primary:
            "bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200",

        secondary:
            "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    };

    return (
        <button
            {...props}
            className={`flex h-14 w-full items-center justify-center gap-3 rounded-2xl text-sm font-semibold transition-all hover:cursor-pointer ${styles[variant]} ${className}`}
        >
            {children}
        </button>
    );
}