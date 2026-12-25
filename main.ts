// Boost-X Daily 20261224 entrypoint.
// Reads POSTS.json beside this file and copies it, validated, into the
// grader output directory. The four quote URLs are the whole entry proof.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  throw new Error("POSTS.json must contain exactly 4 post URLs");
}
for (const post of data.posts) {
  if (typeof post !== "string" || !post.startsWith("https://x.com/")) {
    throw new Error(`invalid post URL: ${String(post)}`);
  }
}
if (new Set(data.posts).size !== 4) {
  throw new Error("post URLs must be distinct");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts: data.posts }, null, 2) + "\n");
console.log(`Boost-X24: wrote ${data.posts.length} quote URLs to ${join(outDir, "POSTS.json")}`);
