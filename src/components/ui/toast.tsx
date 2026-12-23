"use client";
import type { ComponentProps, ReactNode } from "react";
import { Toast as Primitive } from "radix-ui";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useSectionTheme } from "./theme-scope";
import { Button } from "./button";
import { Icon } from "./icon";
import styles from "./ui.module.css";
export function ToastProvider({ children }: { children: ReactNode }) {
  return (
    <Primitive.Provider swipeDirection="right">
      {children}
      <Primitive.Viewport className={styles.toastViewport} />
    </Primitive.Provider>
  );
}
export function Toast({
  title,
  description,
  className,
  ...props
}: ComponentProps<typeof Primitive.Root> & {
  title: string;
  description: string;
}) {
  const theme = useSectionTheme();
  return (
    <Primitive.Root
      {...props}
      data-theme={theme}
      className={cn(styles.toast, className)}
    >
      <Primitive.Title>{title}</Primitive.Title>
      <Primitive.Description>{description}</Primitive.Description>
      <Primitive.Close asChild>
        <Button variant="ghost" size="icon" aria-label="Dismiss notification">
          <Icon icon={X} />
        </Button>
      </Primitive.Close>
    </Primitive.Root>
  );
}
