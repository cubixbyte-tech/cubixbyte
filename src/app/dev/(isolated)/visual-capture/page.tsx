import { notFound } from "next/navigation";
import { VisualCapture } from "@/features/motion-preview/VisualCapture";
import { clampProgress } from "@/components/motion/math";
export default async function CapturePage({
  searchParams,
}: {
  searchParams: Promise<{ progress?: string }>;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { progress = "0.6" } = await searchParams;
  return <VisualCapture progress={clampProgress(Number(progress))} />;
}
