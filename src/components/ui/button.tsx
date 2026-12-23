import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export const buttonVariants = cva(styles.control, {
  variants: {
    variant: {
      primary: styles.primary,
      contrast: styles.contrast,
      secondary: styles.secondary,
      outline: styles.outline,
      ghost: styles.ghost,
      danger: styles.danger,
    },
    size: { sm: styles.sm, md: "", lg: styles.lg, icon: styles.iconButton },
  },
  defaultVariants: { variant: "primary", size: "md" },
});
export function Button({
  className,
  variant,
  size,
  loading = false,
  disabled,
  children,
  type = "button",
  ...props
}: ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { loading?: boolean }) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {children}
    </button>
  );
}
