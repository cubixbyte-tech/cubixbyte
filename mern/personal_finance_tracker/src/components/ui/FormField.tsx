import React from "react";
import { cn } from "@/lib/utils";

export interface FormFieldProps {
  label?: string;
  required?: boolean;
  error?: string;
  helperText?: string;
  hasValue?: boolean;
  rounded?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  variant?: "default" | "borderless";
  className?: string;
  contentClassName?: string;
  labelBg?: string;
  children: React.ReactNode;
}

const roundedClasses = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
  full: "rounded-full",
};

const variantClasses = {
  default: "border border-slate-300",
  borderless: "border-0",
};

export const FormField = React.forwardRef<HTMLDivElement, FormFieldProps>(
  (
    {
      label,
      required,
      error,
      helperText,
      hasValue,
      rounded = "md",
      variant = "default",
      className,
      contentClassName,
      labelBg = "bg-transparent",
      children,
    },
    ref,
  ) => {
    const hasError = Boolean(error);

    return (
      <div className={cn("w-full", className)} ref={ref}>
        {label && (
          <label
            className={cn(
              "pointer-events-none absolute z-10 px-2 font-[Manrope] font-semibold transition-all duration-300 left-2",
              hasValue
                ? "-top-1.5 -translate-y-1/2 text-[11px]"
                : "top-1/2 -translate-y-1/2 text-[13px]",
              hasError
                ? "text-rose-500"
                : "text-slate-500",
              labelBg,
            )}
          >
            {label}
            {required && <span className="ml-1 text-rose-500">*</span>}
          </label>
        )}

        <div
          className={cn(
            "relative",
            roundedClasses[rounded],
            variantClasses[variant],
            hasError ? "border-rose-400" : "",
            contentClassName,
          )}
        >
          {children}
        </div>

        {(error || helperText) && (
          <p
            className={cn(
              "mt-3 px-1 text-[11px] leading-none",
              hasError ? "text-rose-500" : "text-slate-400",
            )}
          >
            {error ?? helperText}
          </p>
        )}
      </div>
    );
  },
);

FormField.displayName = "FormField";
