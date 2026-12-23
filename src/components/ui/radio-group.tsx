"use client";
import type { ComponentProps } from "react";
import { RadioGroup as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export const RadioGroup = Primitive.Root;
export function RadioGroupItem({
  className,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      {...props}
      className={cn(styles.check, styles.radio, className)}
    >
      <Primitive.Indicator className={styles.radioIndicator} />
    </Primitive.Item>
  );
}
