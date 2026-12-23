"use client";
import type { ComponentProps } from "react";
import { Select as Primitive } from "radix-ui";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import { useSectionTheme } from "./theme-scope";
import styles from "./ui.module.css";
export const Select = Primitive.Root;
export const SelectValue = Primitive.Value;
export function SelectTrigger({
  children,
  className,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      {...props}
      className={cn(styles.field, styles.selectTrigger, className)}
    >
      {children}
      <Primitive.Icon>
        <Icon icon={ChevronDown} size="sm" />
      </Primitive.Icon>
    </Primitive.Trigger>
  );
}
export function SelectContent({
  children,
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  const theme = useSectionTheme();
  return (
    <Primitive.Portal>
      <Primitive.Content
        {...props}
        position="popper"
        data-theme={theme}
        className={cn(styles.popup, styles.selectContent, className)}
      >
        <Primitive.ScrollUpButton aria-label="Scroll options up">
          ↑
        </Primitive.ScrollUpButton>
        <Primitive.Viewport>{children}</Primitive.Viewport>
        <Primitive.ScrollDownButton aria-label="Scroll options down">
          ↓
        </Primitive.ScrollDownButton>
      </Primitive.Content>
    </Primitive.Portal>
  );
}
export function SelectItem({
  children,
  className,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item {...props} className={cn(styles.selectItem, className)}>
      <Primitive.ItemText>{children}</Primitive.ItemText>
      <Primitive.ItemIndicator>
        <Icon icon={Check} size="sm" />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  );
}
