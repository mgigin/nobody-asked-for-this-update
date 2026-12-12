import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You survived the seating chart, your uncle's speech, the DJ playing your ex's song, and a best man asleep in the cake. Restart required; the photographer wants you back at the altar.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length > 199) throw new Error("entry line exceeds 199 characters");
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
