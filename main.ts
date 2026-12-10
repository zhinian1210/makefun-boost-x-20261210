// Boost X entry program (Node 22, standard library only).
// Competition: boost-x-daily-20261209-2000.
//
// The entry itself is the four quote posts on X: each one quotes a
// different post of @makefunai, carries make.fun (or @makefunai) and the
// play code makefun-buffalo-muffin-aquarium in its own words, and the same
// account liked each make.fun post it answers. This program only hands
// POSTS.json to the grader: it reads the list from the repository root,
// checks it is a well-formed list of post addresses, and writes it
// unchanged to the output directory. Nothing this program writes is
// scored; the house reads POSTS.json from the repository and the posts
// themselves from X.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

function readPosts(): string {
  let raw: string;
  try {
    raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  } catch (err) {
    fail(`could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    fail(`is not valid JSON: ${(err as Error).message}`);
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length === 0) {
    fail('must hold a non-empty "posts" array');
  }
  if (posts.length > 4) {
    fail(`holds ${posts.length} posts; the competition takes at most 4`);
  }
  const address = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
  for (const post of posts) {
    if (typeof post !== 'string' || !address.test(post)) {
      fail(`bad post address: ${String(post)}`);
    }
  }
  return raw;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const text = readPosts();
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), text);
console.log(`Wrote POSTS.json to ${join(OUTPUT_DIR, 'POSTS.json')}`);
