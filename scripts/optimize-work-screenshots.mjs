import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
const ids = [
  "unblok-issues",
  "unblok-roadmap",
  "safawells-search",
  "safawells-destinations",
  "seyloq-conversation",
];
await mkdir("assets/private-work/optimized", { recursive: true });
const assets = {};
for (const id of ids) {
  const path = `assets/private-work/originals/${id}.png`,
    source = await readFile(path),
    meta = await sharp(source).metadata(),
    variants = [];
  for (const width of [480, 768, 1280].filter((w) => w <= meta.width)) {
    const info = await sharp(source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 86, effort: 6 })
      .toFile(`assets/private-work/optimized/${id}-${width}.webp`);
    variants.push({ width: info.width, height: info.height, bytes: info.size });
  }
  assets[id] = {
    width: meta.width,
    height: meta.height,
    originalSha256: createHash("sha256").update(source).digest("hex"),
    variants,
  };
}
await writeFile(
  "src/config/work-screenshots.generated.json",
  JSON.stringify({ assets }, null, 2) + "\n",
);
console.log(
  JSON.stringify(
    Object.entries(assets).map(([id, a]) => ({
      id,
      width: a.width,
      height: a.height,
      variants: a.variants,
    })),
    null,
    2,
  ),
);
