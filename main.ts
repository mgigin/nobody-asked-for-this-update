import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You answered 46 of 47 questions, uploaded your passport twice, and found the Wi-Fi password behind the router. Restart required; page one wants your name.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length > 199) throw new Error("entry line exceeds 199 characters");
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
