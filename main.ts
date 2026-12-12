import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I moved your buttons, buried your settings, and added an AI sidebar nobody asked for. Restart now so I can call that progress.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
