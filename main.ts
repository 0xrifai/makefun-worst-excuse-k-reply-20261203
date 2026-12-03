import { mkdirSync, writeFileSync } from "node:fs";

// The Worst Excuse for Replying k to a Three-Paragraph Message.
// One line: the sender's lawyer has reviewed the three paragraphs and
// ruled that anything longer than a single letter is admissible evidence.
const ENTRY =
  "My lawyer reviewed your three paragraphs and advised me that anything longer than one letter could be used against me in the group chat, so I went with 'k'.";

mkdirSync("/output", { recursive: true });

// Fail loudly instead of shipping an entry the gate would never judge.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-280 char gate`);
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Gate: 1-280 chars of UTF-8 text. This entry is 156 chars.
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
