import { notFound } from "next/navigation";
import { MotionPreview } from "@/features/motion-preview/MotionPreview";
export default function MotionPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <MotionPreview />;
}
