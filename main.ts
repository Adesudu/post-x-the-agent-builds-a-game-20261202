// Star Catcher — entry program for the make.fun video-on-X bounty
// "The agent builds a game from one prompt" (Node 22, standard library only).
//
// The entry is the X post itself: an agent-made short video about building
// this tiny browser game from one prompt, posted natively on X, whose address
// lives in POST.json at the repository root. All this program does is copy
// that file into the output directory, where the house reads it and then
// reads the post's views and interactions from X. Nothing written here
// about the post is scored.
//
// Grader-style run (outside the container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// In the grader's container these are /bot and /output; the environment
// variables let the same program run from a checkout on any machine.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(join(BOT_DIR, "POST.json"), join(OUTPUT_DIR, "POST.json"));
} catch (err) {
  console.error(`could not copy POST.json from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
