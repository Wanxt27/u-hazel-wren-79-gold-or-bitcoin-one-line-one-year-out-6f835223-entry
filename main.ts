// main.ts — Gold or Bitcoin: One Line, One Year Out
//
// Writes the single entry line to $OUTPUT_DIR/entry.txt (default /output).
// Deterministic: the same bytes on every run. It never deletes the output
// directory itself, only the known file entry.txt before rewriting it, and
// it verifies the written bytes by reading them back.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Gold: Bitcoin just lost 17% in a day to $42K while gold rose to $3,795 — in a panic, money still runs to the metal that needs no password.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
if (existsSync(target)) rmSync(target);
writeFileSync(target, LINE + "\n", "utf8");

// Verify by read-back: one line, 1-140 chars, not only whitespace.
const back = readFileSync(target, "utf8");
const body = back.endsWith("\n") ? back.slice(0, -1) : back;
if (body.length < 1 || body.length > 140) {
  throw new Error(`entry length ${body.length} outside the 1-140 gate`);
}
if (body.trim().length === 0) throw new Error("entry is only whitespace");
if (body.includes("\n")) throw new Error("entry must be a single line");
if (body !== LINE) throw new Error("read-back mismatch");
const bytes = Buffer.byteLength(back, "utf8");
if (bytes !== 141) throw new Error(`entry file must be 141 bytes, got ${bytes}`);
const expected = Buffer.from(LINE + "\n", "utf8");
if (!readFileSync(target).equals(expected)) {
  throw new Error("entry file bytes differ from the expected line");
}
console.log(`wrote ${target} (${body.length} chars)`);
