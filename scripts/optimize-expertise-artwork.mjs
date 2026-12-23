import sharp from "sharp";
import { mkdir, writeFile, stat } from "node:fs/promises";
const source = "assets/originals/signature-jade.png";
await mkdir("public/images/expertise", { recursive: true });
const variants = [];
for (const width of [480, 768, 1024, 1312]) {
  const path = `public/images/expertise/signature-jade-${width}.webp`;
  const info = await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 100, effort: 6 })
    .toFile(path);
  variants.push({
    src: path.replace("public", ""),
    width: info.width,
    height: info.height,
    bytes: (await stat(path)).size,
  });
}
await writeFile(
  "public/images/expertise/manifest.json",
  JSON.stringify({ source, width: 1312, height: 1199, variants }, null, 2) +
    "\n",
);
console.log(variants);
