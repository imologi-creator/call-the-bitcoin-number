// One Bitcoin price call for 00:00 UTC on 8 December 2026, plus one sentence of reasoning.
// Writes the single line to /output/entry.txt (gate: 1–280 characters).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "$45,900 at 00:00 UTC on 8 December 2026 — after the $59,000→$42,000 leveraged-long flush, dip buyers defend the $42,000 low and short covering lifts price back toward the $46,000 breakdown level.";

if (line.length > 280) {
  throw new Error(`entry too long: ${line.length} chars (max 280)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);
