// One-Star Reviews of Planet Earth — entry program.
// Reads entry.txt (the one-line 1-star review) and writes it to /output/entry.txt,
// then verifies the round-trip byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf8");

// Local mirror of the sealed gate: 1 to 159 characters, not only whitespace.
const chars = [...text];
if (chars.length < 1 || chars.length > 159 || text.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${chars.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== text) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from entry.txt");
}
console.log(`wrote ${[...text].length} characters to /output/entry.txt`);
