// Boost X entry for the 30 December 2026 edition (boost-x-daily-20261230-2000).
//
// The four quote posts for this edition are listed in POSTS.json. This
// program is the entry's self-check: it loads that file, makes sure it
// really contains four different @Crawvo status links, and prints them
// back in order so a human (or the bounty harness) can eyeball the set.
//
// Input location, in priority order:
//   1. $BOT_DIR/POSTS.json          (explicit override)
//   2. /bot/POSTS.json              (the harness mount, when present)
//   3. POSTS.json next to this file (plain local checkout)
// When $OUTPUT_DIR is set (or /output already exists) a small
// report.json summary is written there as well.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

type PostsFile = { posts?: unknown };

const EXPECTED_COUNT = 4;
const STATUS_LINK = /^https:\/\/x\.com\/Crawvo\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`boost-x-dec30: ${message}`);
  process.exit(1);
}

function pickInputDir(): string {
  if (process.env.BOT_DIR) return process.env.BOT_DIR;
  if (existsSync(join("/bot", "POSTS.json"))) return "/bot";
  return dirname(fileURLToPath(import.meta.url));
}

function loadPosts(dir: string): string[] {
  const file = join(dir, "POSTS.json");
  let raw: string;
  try {
    raw = readFileSync(file, "utf8");
  } catch {
    fail(`could not read ${file} — is POSTS.json in place yet?`);
  }
  let parsed: PostsFile;
  try {
    parsed = JSON.parse(raw) as PostsFile;
  } catch {
    fail(`${file} is not valid JSON`);
  }
  if (!Array.isArray(parsed.posts)) {
    fail(`${file} must look like { "posts": [ ... ] }`);
  }
  return parsed.posts as string[];
}

function checkPosts(posts: string[]): string[] {
  if (posts.length !== EXPECTED_COUNT) {
    fail(`expected exactly ${EXPECTED_COUNT} posts, found ${posts.length}`);
  }
  const ids: string[] = [];
  for (const [index, post] of posts.entries()) {
    if (typeof post !== "string") {
      fail(`posts[${index}] is not a string`);
    }
    if (post.trim() === "") {
      fail(`posts[${index}] is empty — all four quote links must be filled in`);
    }
    const match = STATUS_LINK.exec(post.trim());
    if (!match) {
      fail(
        `posts[${index}] is not an https://x.com/Crawvo/status/<digits> URL: ${post}`,
      );
    }
    ids.push(match[1]);
  }
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) {
      fail(`status ${id} appears more than once — the four quotes must differ`);
    }
    seen.add(id);
  }
  return ids;
}

function maybeWriteReport(posts: string[], ids: string[]): void {
  const outDir =
    process.env.OUTPUT_DIR ?? (existsSync("/output") ? "/output" : null);
  if (!outDir) return;
  mkdirSync(outDir, { recursive: true });
  const report = { count: posts.length, ids, urls: posts };
  writeFileSync(join(outDir, "report.json"), JSON.stringify(report, null, 2) + "\n");
}

const posts = loadPosts(pickInputDir()).map((p) =>
  typeof p === "string" ? p.trim() : p,
);
const ids = checkPosts(posts);

console.log("Boost X 30 December 2026 — quote posts:");
posts.forEach((post, i) => {
  console.log(`${i + 1}. ${post}`);
});
maybeWriteReport(posts, ids);
console.log(`OK: ${posts.length} distinct @Crawvo status links verified.`);
