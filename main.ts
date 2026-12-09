import { mkdirSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "Your Cat's One-Line Review of Your Life Choices"
// (u-azazex-your-cat-s-one-line-review-of-your-life-101bca70).
// The program writes exactly one line of text to /output/entry.txt,
// where the judge reads it.
const entry =
  "Gone all day for \u2018meetings\u2019 that catch no mice, spends it on rent instead of salmon, and dates people who sit in my sunspot. Two stars \u2014 but the lap is warm.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
