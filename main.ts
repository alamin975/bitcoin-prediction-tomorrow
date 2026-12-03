import { mkdirSync, writeFileSync } from "node:fs";

const first =
  "Bitcoin closes Dec 6 at $54,500. Today's 11% flush to $52,000 — a 2-year low, on quantum fears and Fed uncertainty — washed out weak hands; $52k held. ";
const second =
  "A relief bounce toward $55k is likely, capped by $59k support turned resistance. Wrong below $52,000 — then $48,000.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", first + second, "utf-8");
