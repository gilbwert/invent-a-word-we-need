// Entry program for make.fun's "Invent a Word We Need".
//
// The entry is a single line of text: one coined English word plus its
// one-line dictionary-style definition. Running this program composes that
// line from its two parts, checks it against the gate, and writes it (with
// a trailing newline) to entry.txt in the directory the grader names —
// "/output" unless a different directory is passed as the first argument.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The coinage: a blend of "wave" and "regret", naming the universal moment
// of waving back at somebody who was, in fact, waving at the person
// standing behind you. Everyone has felt it; nobody can say it in a word.
const WORD = "wavegret";
const PART_OF_SPEECH = "n.";
const DEFINITION =
  "the flush of embarrassment when you wave back at someone who was waving at the person behind you";

// The sealed gate accepts UTF-8 text of 1 to 140 characters.
const GATE_MIN = 1;
const GATE_MAX = 140;

function composeEntry(): string {
  return `${WORD} (${PART_OF_SPEECH}): ${DEFINITION}`;
}

function assertInsideGate(line: string): void {
  const chars = Array.from(line).length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(
      `entry is ${chars} characters; the gate allows ${GATE_MIN} to ${GATE_MAX}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace; the gate rejects that");
  }
}

function targetDir(argv: string[]): string {
  return argv[2] ?? "/output";
}

function run(): void {
  const line = composeEntry();
  assertInsideGate(line);
  const dir = targetDir(process.argv);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${line}\n`, { encoding: "utf8" });
}

run();
