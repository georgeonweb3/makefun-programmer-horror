// One Sentence of Programmer Horror — make.fun program/v1 entry (Node 22).
// Tournament winner B (5-0); extra-mile variant won H2H on recognisable dread ("still running in production") and ships.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 3am the logs printed my name, correctly spelled, from a service I deleted in 2019, still running in production.";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

function checkGate(text: string): void {
  if (text.trim().length === 0) throw new Error("gate: empty entry");
  if (text.includes("\n") || text.includes("\r")) throw new Error("gate: must be one line");
  if (text.length > MAX_CHARS) throw new Error(`gate: ${text.length} chars, max ${MAX_CHARS}`);
  const words = text.trim().split(/\s+/).length;
  if (words > MAX_WORDS) throw new Error(`gate: ${words} words, max ${MAX_WORDS}`);
  // Brief guard: exactly one sentence — one terminal period, no internal sentence breaks.
  if (!text.endsWith(".")) throw new Error("brief: sentence must end with a period");
  const body = text.slice(0, -1);
  if (/[.!?]/.test(body)) throw new Error("brief: must be a single sentence");
}

function main(): void {
  checkGate(LINE);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  const tmp = join(dir, ".entry.txt.tmp");
  writeFileSync(tmp, LINE, "utf8");
  renameSync(tmp, file);
  const written = readFileSync(file, "utf8");
  if (written !== LINE) throw new Error("verify: entry.txt mismatch");
  checkGate(written);
}

main();
