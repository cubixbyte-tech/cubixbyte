"use client";
import type { ComponentProps } from "react";
import { Accordion as Primitive } from "radix-ui";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import styles from "./ui.module.css";
export const Accordion = Primitive.Root;
export function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      {...props}
      className={cn(styles.accordionItem, className)}
    />
  );
}
export function AccordionTrigger({
  children,
  className,
  ...props
}: ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Header>
      <Primitive.Trigger
        {...props}
        className={cn(styles.disclosure, className)}
      >
        {children}
        <Icon icon={ChevronDown} size="sm" />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}
export function AccordionContent({
  className,
  ...props
}: ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Content
      {...props}
      className={cn(styles.accordionContent, className)}
    />
  );
}
