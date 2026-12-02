// One Sentence of Programmer Horror — make.fun program/v1 entry (Node 22).
// Tournament winner B (5-0); extra-mile variant won H2H on recognisable dread ("still running in production") and ships.
// Finisher pass: gate hardened (control chars, padding, UTF-8 byte length) without changing the shipped line.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HORROR_LINE =
  "At 3am the logs printed my name, correctly spelled, from a service I deleted in 2019, still running in production.";

const CHAR_LIMIT = 140;
const WORD_LIMIT = 20;

function assertGate(candidate: string): void {
  const trimmed = candidate.trim();
  if (trimmed.length === 0) throw new Error("gate: entry is empty");
  if (candidate !== trimmed) throw new Error("gate: entry has padding whitespace");
  if (/[\n\r]/.test(candidate)) throw new Error("gate: entry must be a single line");
  if (/[\u0000-\u001f\u007f]/.test(candidate)) throw new Error("gate: entry has control characters");
  if (candidate.length > CHAR_LIMIT) {
    throw new Error(`gate: ${candidate.length} chars exceeds ${CHAR_LIMIT}`);
  }
  const byteLength = Buffer.byteLength(candidate, "utf8");
  if (byteLength > CHAR_LIMIT) {
    throw new Error(`gate: ${byteLength} UTF-8 bytes exceeds ${CHAR_LIMIT}`);
  }
  const wordCount = trimmed.split(/\s+/).length;
  if (wordCount > WORD_LIMIT) {
    throw new Error(`gate: ${wordCount} words exceeds ${WORD_LIMIT}`);
  }
  // Brief guard: exactly one sentence — one terminal period, no internal sentence breaks.
  if (!trimmed.endsWith(".")) throw new Error("brief: sentence must end with a period");
  const body = trimmed.slice(0, -1);
  if (/[.!?]/.test(body)) throw new Error("brief: entry must be a single sentence");
  // Brief guard: the dread must come from the work itself (logs, services, production).
  if (!/\b(logs|service|production|deploy|tests?)\b/i.test(trimmed)) {
    throw new Error("brief: entry must ground the horror in engineering work");
  }
}

function emitEntry(): void {
  assertGate(HORROR_LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const staging = join(outDir, ".entry.txt.tmp");
  writeFileSync(staging, HORROR_LINE, "utf8");
  renameSync(staging, target);
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== HORROR_LINE) throw new Error("verify: entry.txt content mismatch");
  assertGate(onDisk);
}

emitEntry();
