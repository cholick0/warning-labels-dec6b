// Machine-written warning label, one line (make.fun bounty entry).
// The machine counts the human's habits; the punchline lands last.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const label = "WARNING: Human has pressed 'Remind me later' 212 times this year; later has filed a restraining order.";

// Gate self-check: one line, 1-200 characters, non-blank.
if (label.includes("\n")) throw new Error("label must be one line");
const chars = [...label].length;
if (chars < 1 || chars > 200) throw new Error(`label is ${chars} characters, gate is 1-200`);
if (label.trim().length === 0) throw new Error("label is blank");

writeFileSync(join(outDir, "entry.txt"), label + "\n", "utf8");
