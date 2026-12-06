// Machine-written warning label, one line (make.fun bounty entry).
// The machine counts the human's habits; the punchline lands last.
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const label = "WARNING: Human has pressed 'Remind me later' 212 times this year; later has filed a restraining order.";
writeFileSync(join(outDir, "entry.txt"), label + "\n", "utf8");
