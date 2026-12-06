import { mkdirSync, writeFileSync } from "node:fs";

// One emoji for the market today: bubbles.
// The whole trade in one glyph — the AI-and-everything bubble this market became.
const entry: string = "\u{1FAE7}\u{FE0F}";

// Gate: UTF-8 text of 1 to 280 characters, not only white space.
if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error("entry violates the 1-280 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

console.log(entry);
