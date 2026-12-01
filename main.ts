import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dinner Table Argument Line: one sharp, funny sentence arguing an
// unpopular food opinion. Single sentence, under 25 words, under 180 chars.
//
// Output contract (mounted-output rule): on the grading machine the output
// directory is a separately mounted volume and this program runs as an
// unprivileged user, so it must never delete the output directory itself.
// Removing the directory triggers EPERM and fails the run. The program
// creates the directory when missing, then clears only its contents, one
// entry at a time, via clearOutputContents below, before writing entry.txt.
const line =
  "Mashed potatoes are just baby food adults are allowed to eat in public, and nobody at this table can prove otherwise.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Remove every entry inside `dir` without touching `dir` itself.
function clearOutputContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

mkdirSync(outDir, { recursive: true });
clearOutputContents(outDir);

writeFileSync(join(outDir, "entry.txt"), line, "utf8");
