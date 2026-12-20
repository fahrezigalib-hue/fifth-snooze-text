import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "That's five — I'm not an alarm anymore, I'm your accomplice. Your shower is deodorant now; tell the 9 a.m. meeting the blanket won.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
