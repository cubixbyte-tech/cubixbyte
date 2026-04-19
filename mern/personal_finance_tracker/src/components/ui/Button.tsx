import React from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/Spinner";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glass" | "destructive" | "black" | "orange";
  size?: "sm" | "md" | "lg";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      isLoading,
      children,
      ...props
    },
    ref,
  ) => {
    const variants = {
      primary:
        "bg-brand-primary text-white hover:bg-brand-primary/90",
      secondary:
        "bg-white text-brand-text border border-brand-border hover:bg-slate-50",
      glass:
        "bg-brand-secondary text-white hover:bg-white/30 backdrop-blur-sm",
      outline:
        "bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary/10",
      ghost: "bg-transparent text-brand-primary hover:bg-brand-primary/10 focus-visible:ring-offset-0",
      destructive:
        "bg-red-600 text-white hover:bg-red-700",
      black: "bg-[#1C252E] text-white hover:bg-[#1C252E]/90",
      orange: "bg-orange-500 text-white hover:bg-orange-600",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-[14px]",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-1 font-semibold rounded-[8px] transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none appearance-none cursor-pointer font-[Inter] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 focus-visible:ring-offset-2",
          variants[variant],
          sizes[size],
          className,
        )}
        {...props}
      >
        {isLoading && (
          <Spinner className="-ml-1 mr-2 h-4 w-4" />
        )}
        {!isLoading && leftIcon && (
          <span className="flex items-center">{leftIcon}</span>
        )}
        {children}
        {!isLoading && rightIcon && (
          <span className="flex items-center">{rightIcon}</span>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button };
