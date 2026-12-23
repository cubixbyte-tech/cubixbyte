"use client";
import type { ReactNode } from "react";
import { Tooltip as Primitive } from "radix-ui";
import { useSectionTheme } from "./theme-scope";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
export function Tooltip({
  children,
  content,
}: {
  children: ReactNode;
  content: string;
}) {
  const theme = useSectionTheme();
  return (
    <Primitive.Provider delayDuration={0}>
      <Primitive.Root>
        <Primitive.Trigger asChild>{children}</Primitive.Trigger>
        <Primitive.Portal>
          <Primitive.Content
            data-theme={theme}
            className={cn(styles.popup, styles.tooltip)}
          >
            {content}
            <Primitive.Arrow />
          </Primitive.Content>
        </Primitive.Portal>
      </Primitive.Root>
    </Primitive.Provider>
  );
}
