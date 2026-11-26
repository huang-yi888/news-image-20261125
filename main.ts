// Entry for news-image-20261125: "WORLD NEWS — 25 November 2026".
// A one-image front page summing up the day's world news. This program
// writes the image the repository holds to the grader's output folder.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const imagePath = join(dirname(fileURLToPath(import.meta.url)), "entry.png");
const bytes = readFileSync(imagePath);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
