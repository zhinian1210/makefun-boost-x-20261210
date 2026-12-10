// Boost X daily entry bot.
//
// This program does exactly one small job: it takes the POSTS.json
// file that already lives in the repository root and places a
// byte-for-byte copy of it into the output folder, where the
// submission bundle is assembled from.
//
// Nothing else happens here. There are no network requests, no
// secrets are read, git history is never consulted, and no file
// outside the repository is touched. Running the program twice in
// a row produces the same output bytes both times.

import { copyFileSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";

// The repository root. Override with MAKEFUN_BOT_DIR when the bot
// is launched from somewhere else; otherwise the current directory
// is treated as the repository root.
const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();

// Where the copied file goes. MAKEFUN_OUTPUT_DIR overrides it;
// the fallback is a folder called "out" next to the working dir.
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");

const sourceFile = join(botDir, "POSTS.json");
const targetFile = join(outputDir, "POSTS.json");

// Make sure the destination folder exists first, then copy the
// file over exactly as it is. copyFileSync preserves the bytes,
// so repeating the run can never change the result.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceFile, targetFile);

console.log(`Copied ${sourceFile} -> ${targetFile}`);
