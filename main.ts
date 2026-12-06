// Writes the Saturday 5 December 2026 world-news front page (entry.png) to /output/entry.png.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const picture = new URL("./entry.png", import.meta.url);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
copyFileSync(picture, join(outputDir, "entry.png"));

// The gate takes a whole PNG of at most 1 MiB and 1024 x 1024 pixels.
// Say on stderr when the picture is past a limit (it is copied either way).
const bytes = readFileSync(picture);
const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const isPng = bytes.subarray(0, 8).equals(signature);
const width = isPng ? bytes.readUInt32BE(16) : 0;
const height = isPng ? bytes.readUInt32BE(20) : 0;
if (!isPng) console.error("main.ts: entry.png is not a PNG");
if (bytes.length > 1048576) console.error("main.ts: entry.png is over 1 MiB");
if (width > 1024 || height > 1024) {
  console.error(`main.ts: entry.png is ${width}x${height}, over 1024x1024`);
}
