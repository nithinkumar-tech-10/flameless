import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ORIG_DIR = path.join("public", "images", "original");
const OPT_DIR = path.join("public", "images", "optimized");
const CUTOUT_DIR = path.join("public", "images", "cutouts");

fs.mkdirSync(OPT_DIR, { recursive: true });
fs.mkdirSync(CUTOUT_DIR, { recursive: true });

const IMAGES = [
  { id: "11", file: "11.jpg" },
  { id: "12", file: "12.jpg" },
  { id: "13", file: "13.png" },
  { id: "14", file: "14.png" },
  { id: "15", file: "15.png" },
  { id: "16", file: "16.png" },
  { id: "17", file: "17.png" },
];

const WIDTHS = [1920, 960];

async function processOptimized() {
  const manifest = {};

  for (const img of IMAGES) {
    const srcPath = path.join(ORIG_DIR, img.file);
    const meta = await sharp(srcPath).metadata();
    const origW = meta.width || 1200;
    const origH = meta.height || 800;

    // Tiny blur placeholder (20px wide)
    const blurBuf = await sharp(srcPath)
      .resize(20)
      .webp({ quality: 40 })
      .toBuffer();
    const blurDataURL = `data:image/webp;base64,${blurBuf.toString("base64")}`;

    for (const targetW of WIDTHS) {
      const w = Math.min(targetW, origW);
      const base = path.join(OPT_DIR, `${img.id}-${targetW}`);
      await sharp(srcPath)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(`${base}.webp`);

      await sharp(srcPath)
        .resize({ width: w, withoutEnlargement: true })
        .avif({ quality: 65 })
        .toFile(`${base}.avif`);
    }

    manifest[img.id] = {
      width: origW,
      height: origH,
      webp1920: `/images/optimized/${img.id}-1920.webp`,
      webp960: `/images/optimized/${img.id}-960.webp`,
      avif1920: `/images/optimized/${img.id}-1920.avif`,
      avif960: `/images/optimized/${img.id}-960.avif`,
      blurDataURL,
    };
  }

  return manifest;
}

/**
 * Flood-fill white background removal from the 4 edges of each cropped cell of 13.png
 * so interior whites (chef hat fabric, feta cubes) stay 100% opaque while outer white is removed cleanly.
 */
async function extractCutoutsFromSheet() {
  const sheetPath = path.join(ORIG_DIR, "13.png");
  const meta = await sharp(sheetPath).metadata();
  const W = meta.width;
  const H = meta.height;

  // 3 cols x 2 rows grid regions tailored to 13.png (1536x1024)
  const cells = [
    { name: "hat", left: 0, top: 0, width: Math.floor(W * 0.34), height: Math.floor(H * 0.51) },
    { name: "salad", left: Math.floor(W * 0.34), top: 0, width: Math.floor(W * 0.36), height: Math.floor(H * 0.54) },
    { name: "trophy", left: Math.floor(W * 0.70), top: 0, width: W - Math.floor(W * 0.70), height: Math.floor(H * 0.58) },
    { name: "veggies", left: 0, top: Math.floor(H * 0.49), width: Math.floor(W * 0.44), height: H - Math.floor(H * 0.49) },
    { name: "spoons", left: Math.floor(W * 0.44), top: Math.floor(H * 0.54), width: Math.floor(W * 0.25), height: H - Math.floor(H * 0.54) },
    { name: "spices", left: Math.floor(W * 0.68), top: Math.floor(H * 0.58), width: W - Math.floor(W * 0.68), height: H - Math.floor(H * 0.58) },
  ];

  const cutoutMeta = {};

  for (const cell of cells) {
    const { data, info } = await sharp(sheetPath)
      .extract({
        left: cell.left,
        top: cell.top,
        width: cell.width,
        height: cell.height,
      })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const cw = info.width;
    const ch = info.height;
    const visited = new Uint8Array(cw * ch);
    const queue = new Int32Array(cw * ch);
    let head = 0;
    let tail = 0;

    const isNearWhite = (idx) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      return minC > 224 && maxC - minC < 26;
    };

    const pushIfWhite = (x, y) => {
      if (x < 0 || x >= cw || y < 0 || y >= ch) return;
      const idx = y * cw + x;
      if (visited[idx]) return;
      if (isNearWhite(idx)) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < cw; x++) {
      pushIfWhite(x, 0);
      pushIfWhite(x, ch - 1);
    }
    for (let y = 0; y < ch; y++) {
      pushIfWhite(0, y);
      pushIfWhite(cw - 1, y);
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % cw;
      const y = (idx - x) / cw;
      data[idx * 4 + 3] = 0;

      pushIfWhite(x + 1, y);
      pushIfWhite(x - 1, y);
      pushIfWhite(x, y + 1);
      pushIfWhite(x, y - 1);
    }

    // Soft 1px edge feathering for pixels adjacent to transparent background
    for (let y = 1; y < ch - 1; y++) {
      for (let x = 1; x < cw - 1; x++) {
        const idx = y * cw + x;
        if (visited[idx]) continue;
        const p = idx * 4;
        const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
        if (lum > 200) {
          let bgNeighbors = 0;
          if (visited[idx - 1]) bgNeighbors++;
          if (visited[idx + 1]) bgNeighbors++;
          if (visited[idx - cw]) bgNeighbors++;
          if (visited[idx + cw]) bgNeighbors++;
          if (bgNeighbors > 0) {
            data[p + 3] = Math.max(40, Math.round(255 * (1 - bgNeighbors * 0.18)));
          }
        }
      }
    }

    const outPath = path.join(CUTOUT_DIR, `${cell.name}.png`);
    const trimmed = await sharp(data, {
      raw: { width: cw, height: ch, channels: 4 },
    })
      .trim()
      .png({ compressionLevel: 9 })
      .toBuffer({ resolveWithObject: true });

    await fs.promises.writeFile(outPath, trimmed.data);

    const blurBuf = await sharp(trimmed.data)
      .resize(20)
      .png()
      .toBuffer();

    cutoutMeta[cell.name] = {
      src: `/images/cutouts/${cell.name}.png`,
      width: trimmed.info.width,
      height: trimmed.info.height,
      blurDataURL: `data:image/png;base64,${blurBuf.toString("base64")}`,
    };
  }

  return cutoutMeta;
}

async function main() {
  const images = await processOptimized();
  const cutouts = await extractCutoutsFromSheet();

  const tsContent = `// Auto-generated by scripts/process-images.mjs
export const EVENT_IMAGES = ${JSON.stringify(images, null, 2)} as const;

export const EVENT_CUTOUTS = ${JSON.stringify(cutouts, null, 2)} as const;
`;

  fs.mkdirSync("data", { recursive: true });
  fs.writeFileSync(path.join("data", "images.ts"), tsContent, "utf8");
  console.log("Image optimization & cutouts complete:", Object.keys(cutouts));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
