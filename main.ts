// Saturday 5 December 2026 front page: hands the drawn page to the grader.
// Try it here: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import * as fs from "node:fs";
import * as path from "node:path";

const frontPage = fs.readFileSync(new URL("entry.png", import.meta.url));
const target = path.join(
  process.env.MAKEFUN_OUTPUT_DIR || "/output",
  "entry.png",
);
fs.writeFileSync(target, frontPage);

// Sanity notes for a local run: the gate wants a PNG no larger than 1 MiB
// and no wider or taller than 1024 pixels. They go to stderr only.
const problems: string[] = [];
const magic = "89504e470d0a1a0a";
if (frontPage.subarray(0, 8).toString("hex") !== magic) {
  problems.push("the page is not a PNG file");
} else {
  const w = frontPage.readUInt32BE(16);
  const h = frontPage.readUInt32BE(20);
  if (w > 1024 || h > 1024) problems.push(`the page is ${w} by ${h} pixels`);
}
if (frontPage.length > 1024 * 1024) {
  problems.push(`the page weighs ${frontPage.length} bytes`);
}
for (const p of problems) console.error(`main.ts: ${p}`);
