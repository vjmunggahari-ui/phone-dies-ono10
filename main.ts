import {
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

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

// Read-back verification: trust the write, then verify the bytes.
// Writing a file is only half the job; a grader will read what
// actually landed, so we re-open the file and hold it up against
// every rule the entry has to satisfy. If anything drifted --
// a stray newline appended by an editor, a truncated write, an
// encoding surprise -- this section fails loudly instead of
// letting a quietly broken entry slip through.
const onDisk = readFileSync("/output/entry.txt", "utf8");

// The file must contain the joke and nothing but the joke.
if (onDisk !== line) {
  throw new Error(
    "read-back mismatch: /output/entry.txt does not match the entry line",
  );
}

// Re-check the length gate against the stored copy, not just
// the in-memory string, so the two can never disagree silently.
if (onDisk.length < 1 || onDisk.length > 140) {
  throw new Error(
    `read-back gate failed: stored entry is ${onDisk.length} characters`,
  );
}

// A single line means exactly that: no line breaks anywhere,
// including a trailing one some tools like to add.
if (onDisk.includes("\n") || onDisk.includes("\r")) {
  throw new Error("read-back failed: stored entry contains a newline");
}

// Guard against an all-whitespace file that would technically
// pass the length check while saying absolutely nothing.
if (onDisk.trim().length === 0) {
  throw new Error("read-back failed: stored entry is whitespace-only");
}

console.log(
  `Verified /output/entry.txt: ${onDisk.length} characters, single line, exact match`,
);
