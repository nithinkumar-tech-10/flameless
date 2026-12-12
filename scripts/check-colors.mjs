import fs from "node:fs";
import path from "node:path";

const SCAN_DIRS = ["app", "components", "sections", "lib", "data"];
const IGNORE_FILES = new Set([
  path.normalize("app/globals.css"),
  path.normalize("app/opengraph-image.tsx"),
]);

const PATTERNS = [
  { name: "raw hex", regex: /#[0-9a-fA-F]{3,8}\b/g },
  { name: "rgb()/rgba()", regex: /\brgba?\s*\(/g },
  { name: "hsl()/hsla()", regex: /\bhsla?\s*\(/g },
  {
    name: "default Tailwind color class",
    regex:
      /\b(?:bg|text|border|ring|from|via|to|fill|stroke|shadow|decoration|divide|outline|accent)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)(?:-\d+)?(?:\/\d+)?\b/g,
  },
];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else if (/\.(ts|tsx|js|jsx|css)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

let violations = 0;

for (const dir of SCAN_DIRS) {
  for (const file of walk(dir)) {
    const norm = path.normalize(file);
    if (IGNORE_FILES.has(norm)) continue;
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((line, idx) => {
      for (const pat of PATTERNS) {
        const matches = line.match(pat.regex);
        if (matches) {
          violations += matches.length;
          console.error(
            `[check:colors] ${norm}:${idx + 1} (${pat.name}): ${matches.join(", ")}`
          );
        }
      }
    });
  }
}

if (violations > 0) {
  console.error(`\nFound ${violations} off-palette color violation(s).`);
  process.exit(1);
}

console.log("check:colors passed — 0 off-palette colors found.");
