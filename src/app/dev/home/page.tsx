import { notFound } from "next/navigation";
import { HomePreview } from "@/features/home-preview/HomePreview";
export default function HomePreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <HomePreview />;
}
