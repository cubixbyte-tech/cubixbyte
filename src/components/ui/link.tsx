import type { ComponentProps } from "react";
import NextLink from "next/link";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "./button";
import styles from "./ui.module.css";
export { InPageLink } from "./in-page-link";
export function TextLink({
  className,
  variant = "inline",
  size = "md",
  tone = "primary",
  ...props
}: ComponentProps<typeof NextLink> & {
  variant?: "inline" | "action";
  size?: VariantProps<typeof buttonVariants>["size"];
  tone?: "primary" | "contrast";
}) {
  return (
    <NextLink
      {...props}
      className={cn(
        variant === "action"
          ? buttonVariants({ variant: tone, size })
          : styles.link,
        className,
      )}
    />
  );
}
