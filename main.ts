import { mkdirSync, writeFileSync } from "node:fs";

const line = "An AI coding agent is a junior developer who never sleeps and confidently invents APIs that do not exist.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
