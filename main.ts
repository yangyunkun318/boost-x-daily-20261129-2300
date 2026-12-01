// Boost X entry for make.fun (Node 22, standard library only).
//
// The posts are the entry: 4 quote posts on X from @GMOVE1681, each quoting a
// different one of make.fun's newest posts and carrying make.fun / @makefunai
// and the play code in its own words. This program just hands in their
// addresses: it copies POSTS.json from the repository root to
// /output/POSTS.json and exits 0. The house reads POSTS.json from the
// repository and scores the posts from X; nothing this program writes is
// scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const src = join(botDir, 'POSTS.json');
const dst = join(outDir, 'POSTS.json');

mkdirSync(outDir, { recursive: true });
let data: Buffer;
try {
  data = readFileSync(src);
} catch (err) {
  console.error(`POSTS.json could not be read from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
// Refuse a malformed list instead of handing it in: the house rejects any
// entry whose POSTS.json does not name 1-4 real post addresses.
let parsed: unknown;
try {
  parsed = JSON.parse(data.toString('utf8'));
} catch {
  console.error('POSTS.json is not valid JSON');
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4
  || posts.some((p) => typeof p !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/\S+\/status\/\d+$/.test(p))) {
  console.error('POSTS.json must list 1-4 post addresses like https://x.com/<handle>/status/<id>');
  process.exit(1);
}
try {
  writeFileSync(dst, data);
} catch (err) {
  console.error(`POSTS.json could not be handed in to ${outDir}: ${(err as Error).message}`);
  process.exit(1);
}
