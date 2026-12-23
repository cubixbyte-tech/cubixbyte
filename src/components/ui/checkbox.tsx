"use client";
import type { ComponentProps } from "react";
import { Checkbox as Primitive } from "radix-ui";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import styles from "./ui.module.css";
export function Checkbox({
  className,
  checked,
  ...props
}: ComponentProps<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      {...props}
      checked={checked}
      className={cn(styles.check, className)}
    >
      <Primitive.Indicator>
        <Icon icon={Check} className={styles.checkedIcon} size="sm" />
        <Icon icon={Minus} size="sm" className={styles.mixedIcon} />
      </Primitive.Indicator>
    </Primitive.Root>
  );
}
