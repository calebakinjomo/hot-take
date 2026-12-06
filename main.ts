import { mkdirSync, writeFileSync } from "node:fs";

const line = "An AI coding agent is a junior developer who never sleeps and confidently invents APIs that do not exist.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (line.length < 1 || line.length > 199 || line.trim() === "" || /[\r\n]/.test(line)) {
  throw new Error(`Entry gate failed: line must be a single non-blank line of 1–199 chars (got ${line.length} chars)`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
