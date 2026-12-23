import { notFound } from "next/navigation";
import { DesignSystemPreview } from "@/features/design-system-preview/DesignSystemPreview";

export default function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <DesignSystemPreview />;
}
