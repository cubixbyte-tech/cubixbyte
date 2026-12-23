import type { ComponentProps } from "react";
import NextLink from "next/link";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";
import styles from "./ui.module.css";
export function TextLink({
  className,
  variant = "inline",
  ...props
}: ComponentProps<typeof NextLink> & { variant?: "inline" | "action" }) {
  return (
    <NextLink
      {...props}
      className={cn(
        variant === "action"
          ? buttonVariants({ variant: "primary" })
          : styles.link,
        className,
      )}
    />
  );
}
