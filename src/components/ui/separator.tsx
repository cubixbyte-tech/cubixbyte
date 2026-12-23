"use client";
import type { ComponentProps } from "react";
import { Separator as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export function Separator({
  className,
  ...props
}: ComponentProps<typeof Primitive.Root>) {
  return (
    <Primitive.Root {...props} className={cn(styles.separator, className)} />
  );
}
