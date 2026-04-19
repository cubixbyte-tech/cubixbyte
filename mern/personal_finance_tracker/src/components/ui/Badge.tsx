import React from "react";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?:
    | "default"
    | "success"
    | "warning"
    | "error"
    | "info"
    | "outline"
    | "emerald"
    | "rose"
    | "amber"
    | "teal"
    | "slate"
    | "sky";
  size?: "xs" | "sm" | "md" | "lg";
}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    const variants = {
      default: "bg-slate-50 text-slate-600 border-slate-200/50",
      success: "bg-emerald-50 text-emerald-600 border-emerald-200/50",
      warning: "bg-amber-50 text-amber-600 border-amber-200/50",
      error: "bg-rose-50 text-rose-600 border-rose-200/50",
      info: "bg-indigo-50 text-indigo-600 border-indigo-200/50",
      outline: "bg-transparent text-slate-600 border-slate-200",
      emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
      rose: "bg-rose-50 text-rose-600 border-rose-100",
      amber: "bg-amber-50 text-amber-600 border-amber-100",
      teal: "bg-teal-50 text-teal-600 border-teal-100",
      slate: "bg-slate-50 text-slate-500 border-slate-100",
      sky: "bg-sky-50 text-sky-600 border-sky-100",
    };

    const sizes = {
      xs: "px-1.5 py-0.5 text-[10px] font-bold min-w-[48px] justify-center",
      sm: "px-2 py-0.5 text-[11px] font-bold min-w-[56px] justify-center",
      md: "px-2.5 py-1 text-[11px] font-bold min-w-[72px] justify-center",
      lg: "px-3 py-1.5 text-xs font-bold min-w-[88px] justify-center",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-lg border transition-all select-none",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      />
    );
  },
);

Badge.displayName = "Badge";

export { Badge };
