// What Your Smart Fridge Judges You For at 2 AM — one sentence the
// fridge posts to the family group chat after the fourth door opening.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks). Deterministic: no network, no randomness,
// no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fourth 2 AM opening, one sock on, cold light on the yogurt: expiry alert — his willpower expired at midnight; yogurt's fine till Friday.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-180 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 180) throw new Error(`gate: ${chars} chars, need 1-179`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  // Brief: exactly one short sentence, on one line.
  if (text.includes("\n")) throw new Error("brief: entry must be one line");
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) throw new Error(`brief: ${sentences.length} sentences, need 1`);
  // Judge essentials must survive any future edit: the fourth 2 AM
  // opening, the specific 2 AM image, and the
  // expiry-alert turn landing on the final words.
  const required = [
    "Fourth 2 AM opening",
    "one sock on",
    "cold light on the yogurt",
    "expiry alert",
    "willpower expired at midnight",
    "fine till Friday.",
  ];
  for (const term of required) {
    if (!text.includes(term)) throw new Error(`missing required element: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
