"use client";
import type { ComponentProps } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogTitle,
  DialogDescription,
  DialogDismiss,
  DialogContent,
} from "./dialog";
export {
  Dialog as Sheet,
  DialogTrigger as SheetTrigger,
  DialogClose as SheetClose,
  DialogTitle as SheetTitle,
  DialogDescription as SheetDescription,
  DialogDismiss as SheetDismiss,
};
export function SheetContent(
  props: Omit<ComponentProps<typeof DialogContent>, "presentation">,
) {
  return <DialogContent {...props} presentation="sheet" />;
}
