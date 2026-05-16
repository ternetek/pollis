#!/usr/bin/env node
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_DIR = path.join(ROOT, "public", "images", "menu", "products");
const OUT_DIR = path.join(SRC_DIR, "web");

const MAX_WIDTH = 1200;
const WEBP_QUALITY = 82;
const JPG_QUALITY = 84;

function slugify(name) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function listSourceImages() {
  const entries = await fs.readdir(SRC_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => /\.(jpe?g|png)$/i.test(name));
}

async function processImage(filename) {
  const src = path.join(SRC_DIR, filename);
  const slug = slugify(filename);
  const webpOut = path.join(OUT_DIR, `${slug}.webp`);
  const jpgOut = path.join(OUT_DIR, `${slug}.jpg`);

  const pipeline = sharp(src).rotate().resize({
    width: MAX_WIDTH,
    withoutEnlargement: true,
    fit: "inside",
  });

  await pipeline
    .clone()
    .webp({ quality: WEBP_QUALITY, effort: 5 })
    .toFile(webpOut);

  await pipeline
    .clone()
    .jpeg({ quality: JPG_QUALITY, mozjpeg: true })
    .toFile(jpgOut);

  const [{ size: srcSize }, { size: webpSize }, { size: jpgSize }] =
    await Promise.all([fs.stat(src), fs.stat(webpOut), fs.stat(jpgOut)]);

  return {
    filename,
    slug,
    srcKb: Math.round(srcSize / 1024),
    webpKb: Math.round(webpSize / 1024),
    jpgKb: Math.round(jpgSize / 1024),
  };
}

async function main() {
  await ensureDir(OUT_DIR);
  const files = await listSourceImages();
  if (files.length === 0) {
    console.log(`No images found in ${SRC_DIR}`);
    return;
  }

  console.log(`Optimizing ${files.length} images -> ${OUT_DIR}`);
  const results = [];
  for (const file of files) {
    try {
      const result = await processImage(file);
      results.push(result);
      console.log(
        `  ${result.filename}  ${result.srcKb}kb -> webp ${result.webpKb}kb / jpg ${result.jpgKb}kb  (${result.slug})`
      );
    } catch (err) {
      console.error(`  ${file} -> failed:`, err.message);
    }
  }

  const totalSrc = results.reduce((sum, r) => sum + r.srcKb, 0);
  const totalWebp = results.reduce((sum, r) => sum + r.webpKb, 0);
  console.log(
    `\nDone. Total source: ${totalSrc}kb  webp: ${totalWebp}kb  (saved ~${Math.round((1 - totalWebp / totalSrc) * 100)}%)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
