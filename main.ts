// Friday 5 PM Hotfix: the sharpest one-line commit message — Make.fun bounty entry.
// A program that writes exactly one git commit subject line for a Friday
// 5 PM production hotfix to /output/entry.txt. The line names what broke
// and that it is fixed, in as few hard words as possible, with the wit
// drawn from the hour itself: the deploy went out at 5 PM on a Friday,
// and the weekend is about to notice.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Hotfix: roll back the 5 PM deploy that broke prod before the weekend";

// The gate requires 1–100 characters of UTF-8 text, not only whitespace.
const MAX_ENTRY_CHARS = 100;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
