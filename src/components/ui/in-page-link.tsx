"use client";
import NextLink from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import styles from "./ui.module.css";
/** Keep the router history tree in sync while restoring native fragment focus. */
export function InPageLink({
  className,
  href,
  ...props
}: Omit<ComponentProps<typeof NextLink>, "href" | "onNavigate"> & {
  href: `#${string}`;
}) {
  return (
    <NextLink
      {...props}
      href={href}
      className={cn(styles.link, className)}
      onNavigate={() => {
        document
          .getElementById(decodeURIComponent(href.slice(1)))
          ?.focus({ preventScroll: true });
      }}
    />
  );
}
