import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, my phone gave me just enough time to type 'omw' — then died, leaving me legally a Victorian ghost.";

if (line.length < 1 || line.length > 140) {
  throw new Error(
    `gate failed: entry.txt line must be 1-140 characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line with no newline characters");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
