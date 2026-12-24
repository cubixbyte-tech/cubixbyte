import { serveWorkScreenshot } from "@/lib/server/work-screenshot";
export const runtime = "nodejs";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ assetId: string; width: string }> },
) {
  return serveWorkScreenshot(params);
}
