"use client";
import type { ComponentProps } from "react";
import { Dialog as Primitive } from "radix-ui";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Icon } from "./icon";
import { useSectionTheme } from "./theme-scope";
import styles from "./ui.module.css";
export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;
export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof Primitive.Title>) {
  return (
    <Primitive.Title {...props} className={cn(styles.dialogTitle, className)} />
  );
}
export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof Primitive.Description>) {
  return (
    <Primitive.Description
      {...props}
      className={cn(styles.description, className)}
    />
  );
}
export function DialogContent({
  children,
  className,
  presentation = "dialog",
  ...props
}: ComponentProps<typeof Primitive.Content> & {
  presentation?: "dialog" | "sheet";
}) {
  const theme = useSectionTheme();
  return (
    <Primitive.Portal>
      <Primitive.Overlay data-theme={theme} className={styles.overlay} />
      <Primitive.Content
        {...props}
        data-theme={theme}
        className={cn(
          styles.dialog,
          presentation === "sheet" && styles.sheet,
          className,
        )}
      >
        {children}
      </Primitive.Content>
    </Primitive.Portal>
  );
}
export function DialogDismiss({ label = "Close dialog" }: { label?: string }) {
  return (
    <Primitive.Close asChild>
      <Button variant="ghost" size="icon" aria-label={label}>
        <Icon icon={X} />
      </Button>
    </Primitive.Close>
  );
}
