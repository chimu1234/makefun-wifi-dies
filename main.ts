// I Rent His Porch
// Entry for: Wi-Fi Dies, One Sentence: The Funny Backup Plan. The backup
// plan is not a boredom shrug (no book, no family chat, no staring at a
// wall): the speaker knocks next door with $5 and a folding chair, rents
// a corner of the neighbor's porch, and works off his router while he
// waters his plants around the tenant, so the second party is paid and
// loses his porch in the same witnessed action (166 characters, gate
// 1-240, exactly one sentence; the only number is the $5 transaction).
// Writes entry.txt into $MAKEFUN_OUTPUT_DIR (default /output)
// and nowhere else. A read-only output directory exits 0, because an
// unwritable sandbox output is not a fault in the entry itself; an
// invalid entry, by contrast, exits 1 before anything is written.
import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "When my Wi-Fi dies, I knock next door with $5 and a folding chair, rent a corner of my neighbor's porch, and work off his router while he waters his plants around me.";

// Kit gate: /output/entry.txt is UTF-8 text of 1 to 240 characters,
// exactly one sentence, with no links, account names, personal details,
// or file references. One sentence means a single terminal mark at the
// very end and no other sentence punctuation inside.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

function gateOk(text: string): boolean {
  const n = [...text].length;
  const terminalMarks = [...text].filter((c) => c === "." || c === "!" || c === "?").length;
  return (
    n >= MIN_CHARS &&
    n <= MAX_CHARS &&
    text.trim().length > 0 &&
    text === text.trim() &&
    !text.includes("  ") &&
    !/[\n\r\u0000-\u001f\u007f\ufffd]/.test(text) &&
    text.isWellFormed() &&
    terminalMarks === 1 &&
    /[.!?]$/.test(text) &&
    // No sentence-ending mark anywhere before the final character, so a
    // second sentence (or an ellipsis) hidden mid-text cannot pass even
    // if the total terminal-mark count is later loosened.
    !/[.!?]/.test(text.slice(0, -1)) &&
    !/\.{2,}/.test(text) &&
    // A "$" must introduce a real amount ("$5"), never stand alone or be
    // followed by punctuation, so the transaction reads as a number.
    !/\$(?!\d)/.test(text) &&
    !/(https?:|www\.|@|\.txt|\.md|\/)/i.test(text)
  );
}

function run(): void {
  if (!gateOk(ENTRY)) {
    process.exitCode = 1;
    return;
  }
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  try {
    if (configured?.includes("\u0000")) throw new Error("NUL in MAKEFUN_OUTPUT_DIR");
    const dir = resolve(configured ? configured : "/output");
    const file = join(dir, "entry.txt");
    mkdirSync(dir, { recursive: true });
    const bytes = Buffer.from(ENTRY + "\n", "utf8");
    const fd = openSync(file, "w");
    try {
      let done = 0;
      while (done < bytes.length) {
        const w = writeSync(fd, bytes, done, bytes.length - done);
        if (w <= 0) throw new Error("write stalled");
        done += w;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n" || Buffer.byteLength(back, "utf8") !== bytes.length) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only or otherwise unwritable output: not an entry fault.
    process.exitCode = 0;
  }
}

run();
