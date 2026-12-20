// SPDX-License-Identifier: MIT
// Alarm-clock review entry: writes the one line in entry.txt to
// /output/entry.txt, exactly as the judge reads it (one line, 1-140 chars).
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });

const line = readFileSync(join(botDir, "entry.txt"), "utf8").trim();
const clean = !/[\r\t]/.test(line) && !line.includes("  ");
if (line.length === 0 || line.length > 140 || line.includes("\n") || !clean) {
  throw new Error(`entry must be one line of 1-140 characters, got ${line.length} chars`);
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`entry.txt: ${line.length} characters -> ${join(outDir, "entry.txt")}`);
