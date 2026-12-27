// Balanced brackets checker.
//
// Reads the text file(s) in the input directory and, for every line,
// decides whether the brackets on that line are balanced. Only the six
// characters ( ) [ ] { } count; everything else on the line is ignored.
// A line passes when each opener is closed later on the same line and
// the closers arrive in the reverse order of the openers, so "([{}])"
// passes while "([)]" and ")(" do not. An empty line passes.
//
// One lowercase verdict ("true" or "false") is written per input line,
// in input order, to a file in the output directory whose name is the
// input name with ".in" replaced by ".out".

import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENERS: Record<string, string> = {
  "(": ")",
  "[": "]",
  "{": "}",
};

const CLOSERS = new Set([")", "]", "}"]);

// Iterative scan with an explicit stack of the closers we are waiting
// for, so arbitrarily deep nesting cannot overflow the call stack.
// The stack holds expected closers: when a closer shows up it must be
// exactly the one on top, otherwise the line is unbalanced.
function isBalanced(line: string): boolean {
  const waiting: string[] = [];
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const expectedCloser = OPENERS[ch];
    if (expectedCloser !== undefined) {
      waiting.push(expectedCloser);
    } else if (CLOSERS.has(ch)) {
      if (waiting.pop() !== ch) {
        return false;
      }
    }
    // Any other character (letters, spaces, punctuation, a stray
    // carriage return from CRLF line endings, ...) is ignored.
  }
  return waiting.length === 0;
}

// Split file contents into lines. An empty file has no lines at all,
// a trailing newline ends the last line instead of starting a new
// one, and a final line without a newline still counts. Blank lines
// in between are kept, since each one earns its own verdict.
function splitLines(text: string): string[] {
  if (text.length === 0) {
    return [];
  }
  const lines = text.split("\n");
  if (text.endsWith("\n")) {
    lines.pop();
  }
  return lines;
}

function outputName(inputName: string): string {
  if (inputName.endsWith(".in")) {
    return inputName.slice(0, -".in".length) + ".out";
  }
  return inputName + ".out";
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  mkdirSync(outputDir, { recursive: true });

  const names = readdirSync(inputDir)
    .filter((name) => statSync(join(inputDir, name)).isFile())
    .sort();

  for (const name of names) {
    const text = readFileSync(join(inputDir, name), "utf8");
    const verdicts = splitLines(text).map((line) =>
      isBalanced(line) ? "true" : "false",
    );
    const body = verdicts.length === 0 ? "" : verdicts.join("\n") + "\n";
    writeFileSync(join(outputDir, outputName(name)), body, "utf8");
  }
}

main();
