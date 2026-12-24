import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { workScreenshots } from "@/config/work-screenshots";
/** Owner restricted these screenshots to local development pending public clearance. */
export async function serveWorkScreenshot(
  params: Promise<{ assetId: string; width: string }>,
) {
  const unavailable = () =>
    new Response(null, {
      status: 404,
      headers: { "Cache-Control": "private, no-store" },
    });
  if (process.env.NODE_ENV !== "development") return unavailable();
  const { assetId, width } = await params;
  const item = Object.entries(workScreenshots).find(([id]) => id === assetId);
  if (!item) return unavailable();
  const variant = item[1].variants.find(
    (candidate) => String(candidate.width) === width,
  );
  if (!variant) return unavailable();
  try {
    const bytes = await readFile(
      join(
        process.cwd(),
        "assets/private-work/optimized",
        `${item[0]}-${variant.width}.webp`,
      ),
    );
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT")
      return unavailable();
    throw error;
  }
}
