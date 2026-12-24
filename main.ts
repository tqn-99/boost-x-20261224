import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const parsed = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
if (!Array.isArray(parsed.posts)) throw new Error("POSTS.json: posts must be an array");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POSTS.json"), join(outDir, "POSTS.json"));
console.log("POSTS.json copied to", outDir);
