// Resize and recompress photos so uploads from the Keystatic admin
// (phone/camera originals, often 2–5 MB) never ship at full size.
//
// Usage: node scripts/optimize-images.mjs [directory]
// Default directory: public/images
//
// Rules:
//   - JPEG/PNG/WebP wider or taller than MAX_DIM are resized to fit within it.
//   - JPEGs larger than MAX_BYTES are recompressed (mozjpeg, quality 80).
//   - EXIF orientation is baked in; metadata is stripped.
//   - A file is only overwritten when the result is smaller or was resized.

import { promises as fs } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const MAX_DIM = 1600;
const MAX_BYTES = 600 * 1024;
const JPEG_QUALITY = 80;

const root = path.resolve(process.argv[2] ?? "public/images");

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

function kb(n) {
  return `${Math.round(n / 1024)} KB`;
}

let totalBefore = 0;
let totalAfter = 0;
let changed = 0;
let skipped = 0;

for await (const file of walk(root)) {
  const ext = path.extname(file).toLowerCase();
  if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue;

  const { size: before } = await fs.stat(file);
  const meta = await sharp(file).metadata();

  // EXIF orientation 5-8 means the image is stored rotated 90°.
  const sideways = (meta.orientation ?? 1) >= 5;
  const width = sideways ? meta.height : meta.width;
  const height = sideways ? meta.width : meta.height;

  const tooBig = Math.max(width, height) > MAX_DIM;
  const tooHeavy = before > MAX_BYTES;
  if (!tooBig && !tooHeavy) {
    skipped++;
    continue;
  }

  let pipeline = sharp(file).rotate(); // bake in EXIF orientation
  if (tooBig) {
    pipeline = pipeline.resize({
      width: MAX_DIM,
      height: MAX_DIM,
      fit: "inside",
      withoutEnlargement: true,
    });
  }
  if (ext === ".png") pipeline = pipeline.png({ compressionLevel: 9 });
  else if (ext === ".webp") pipeline = pipeline.webp({ quality: JPEG_QUALITY });
  else pipeline = pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });

  const buffer = await pipeline.toBuffer();

  // Never replace a file with a bigger one. Photographic PNGs often re-encode
  // larger even at smaller dimensions — those need a manual convert to JPEG.
  if (buffer.length >= before) {
    if (tooBig) {
      console.warn(
        `WARNING: ${path.relative(process.cwd(), file)} is ${width}x${height} (${kb(before)}) ` +
          `but re-encoding doesn't shrink it. If it's a photo saved as PNG, convert it to JPEG.`
      );
    }
    skipped++;
    continue;
  }

  await fs.writeFile(file, buffer);
  changed++;
  totalBefore += before;
  totalAfter += buffer.length;
  console.log(
    `resized ${path.relative(process.cwd(), file)}: ${kb(before)} -> ${kb(buffer.length)}`
  );
}

if (changed === 0) {
  console.log(`All images already optimized (${skipped} checked).`);
} else {
  console.log(
    `\n${changed} file(s) optimized: ${kb(totalBefore)} -> ${kb(totalAfter)} (${skipped} already fine).`
  );
}
