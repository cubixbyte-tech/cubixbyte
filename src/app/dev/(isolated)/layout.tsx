import type { ReactNode } from "react";
import { MainContent } from "@/components/shell/MainContent";
export default function PreviewLayout({ children }: { children: ReactNode }) {
  return <MainContent>{children}</MainContent>;
}
