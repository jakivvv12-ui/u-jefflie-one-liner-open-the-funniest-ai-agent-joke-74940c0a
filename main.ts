import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "My AI agent doesn't hallucinate; it just confidently cites sources from the future.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
