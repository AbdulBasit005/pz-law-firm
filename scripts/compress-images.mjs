import sharp from "sharp";
import {
  mkdir,
  copyFile,
  access,
  writeFile,
  rename,
  unlink,
} from "node:fs/promises";
import { statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const imagesDir = path.join(root, "public", "images");
const backupDir = path.join(root, "scripts", "image-originals");

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function backupOnce(file) {
  await mkdir(backupDir, { recursive: true });
  const dest = path.join(backupDir, path.basename(file));
  if (!(await exists(dest))) {
    await copyFile(file, dest);
  }
}

function kb(file) {
  return (statSync(file).size / 1024).toFixed(1);
}

const jobs = [
  {
    in: "lady-justice.png",
    webp: "lady-justice.webp",
    width: 900,
    options: { quality: 70, effort: 6 },
  },
  {
    in: "bakhtawar-zafar.png",
    webp: "bakhtawar-zafar.webp",
    width: 720,
    options: { quality: 72, effort: 6 },
  },
  {
    in: "ali-mustajab.jpg",
    webp: "ali-mustajab.webp",
    width: 720,
    options: { quality: 72, effort: 6 },
  },
  {
    in: "pz-logo.png",
    webp: "pz-logo.webp",
    width: 560,
    options: { quality: 82, alphaQuality: 92, effort: 6 },
  },
  {
    in: "pz-crest.png",
    webp: "pz-crest.webp",
    width: 256,
    options: { quality: 80, alphaQuality: 90, effort: 6 },
  },
];

const report = [];

for (const job of jobs) {
  const input = path.join(imagesDir, job.in);
  if (!(await exists(input))) {
    console.warn("skip missing", job.in);
    continue;
  }

  await backupOnce(input);
  const before = kb(input);
  const output = path.join(imagesDir, job.webp);

  let pipeline = sharp(input).rotate();
  const meta = await pipeline.metadata();
  if (job.width && meta.width && meta.width > job.width) {
    pipeline = pipeline.resize({
      width: job.width,
      withoutEnlargement: true,
    });
  }

  const info = await pipeline.webp(job.options).toFile(output);
  console.log(
    `${job.in} (${before} KB) -> ${job.webp}: ${(info.size / 1024).toFixed(1)} KB (${info.width}x${info.height})`
  );
  report.push({
    from: job.in,
    to: job.webp,
    beforeKb: Number(before),
    afterKb: Number((info.size / 1024).toFixed(1)),
  });

  // Replace raster originals via temp file (Windows can't overwrite in-place reliably)
  const tmp = `${input}.tmp`;
  if (job.in.endsWith(".png")) {
    await sharp(output)
      .png({ compressionLevel: 9, palette: true, quality: 75 })
      .toFile(tmp);
  } else if (job.in.endsWith(".jpg") || job.in.endsWith(".jpeg")) {
    await sharp(output).jpeg({ quality: 72, mozjpeg: true }).toFile(tmp);
  } else {
    continue;
  }
  try {
    await unlink(input);
  } catch {
    /* ignore */
  }
  await rename(tmp, input);
  console.log(`  fallback ${job.in}: ${kb(input)} KB`);
}

await writeFile(
  path.join(backupDir, "compress-report.json"),
  JSON.stringify(report, null, 2)
);
console.log("done");
