import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I moved your buttons, buried your settings, and added an AI sidebar nobody asked for. Restart now so I can call that progress.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length > 199) throw new Error("entry line exceeds 199 characters");
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
