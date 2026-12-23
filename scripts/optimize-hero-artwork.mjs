import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
const source = "assets/originals/signature-hero.png",
  out = "public/images/hero";
await mkdir(out, { recursive: true });
async function variants(widths, crop) {
  const list = [];
  for (const width of widths) {
    let image = sharp(source);
    if (crop) image = image.extract(crop);
    const filename = `signature-hero-${crop ? "mobile-" : ""}${width}.webp`;
    const info = await image
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84, effort: 6 })
      .toFile(`${out}/${filename}`);
    list.push({
      src: `/images/hero/${filename}`,
      width: info.width,
      height: info.height,
      bytes: info.size,
    });
  }
  return list;
}
const manifest = {
  source,
  width: 1672,
  height: 941,
  variants: await variants([768, 1280, 1672]),
  mobile: {
    width: 1050,
    height: 941,
    crop: { left: 480, top: 0, width: 1050, height: 941 },
    variants: await variants([480, 768, 1050], {
      left: 480,
      top: 0,
      width: 1050,
      height: 941,
    }),
  },
};
await writeFile(
  out + "/manifest.json",
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(manifest);
