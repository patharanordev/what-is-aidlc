// Fails when a source file exceeds the line budget (see CONTRIBUTING.md).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_LINES = 500;
const ROOTS = ["src", "tests"];
const EXTENSIONS = /\.(ts|tsx|css)$/;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (EXTENSIONS.test(name)) yield path;
  }
}

const rows = [...ROOTS.flatMap((root) => [...walk(root)])]
  .map((path) => ({ path, lines: readFileSync(path, "utf8").split("\n").length }))
  .sort((a, b) => b.lines - a.lines);

const over = rows.filter((r) => r.lines > MAX_LINES);
console.log(`files: ${rows.length}, largest: ${rows[0]?.path} (${rows[0]?.lines} lines), budget: ${MAX_LINES}`);
for (const r of over) console.error(`over budget: ${r.path} (${r.lines})`);
process.exit(over.length > 0 ? 1 : 0);
