import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mon the goldfish watched me. Tue I fed him. Wed he watched the door. Thu a bigger bowl. Fri he took my chair. Sat he read my mail. Sun his note: restart required.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length > 199) throw new Error("entry line exceeds 199 characters");
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
