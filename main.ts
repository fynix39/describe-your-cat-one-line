// Describe Your Cat in One Line — make.fun entry.
// Writes one specific cat line to /output/entry.txt. Node 22, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Miso, a one-eared tabby, rejects the bed I bought for the laundry basket and knocks only my blue mug off the counter.";

// Gate guard: one line, 1–200 characters, not only whitespace.
if (line.includes("\n") || line.trim().length === 0 || [...line].length > 200) {
  throw new Error("entry line is outside the competition gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
