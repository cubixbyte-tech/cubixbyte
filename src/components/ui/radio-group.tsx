"use client";
import type { ComponentProps } from "react";
import { RadioGroup as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export const RadioGroup = Primitive.Root;
export function RadioGroupItem({
  className,
  children,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      {...props}
      className={cn(
        !props.asChild && styles.check,
        !props.asChild && styles.radio,
        className,
      )}
    >
      {children ?? <Primitive.Indicator className={styles.radioIndicator} />}
    </Primitive.Item>
  );
}
