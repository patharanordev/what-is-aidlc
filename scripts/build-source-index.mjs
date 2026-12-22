// Writes docs/source-index.md: every source file with the first line of its leading doc comment.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";

const ROOT = "src";
const OUT = "docs/source-index.md";

function* walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (/\.(ts|tsx)$/.test(name)) yield path;
  }
}

/** First sentence of the first /** … *\/ or // comment, or the first export name. */
function summarize(source) {
  const block = source.match(/\/\*\*\s*\n?\s*\*?\s*([^\n*]+)/);
  if (block) return block[1].trim();
  const line = source.match(/^\/\/\s*(.+)$/m);
  if (line) return line[1].trim();
  const exported = source.match(/export\s+(?:\*|\{[^}]*\}|(?:const|function|class)\s+\w+)/);
  return exported ? `\`${exported[0].replace(/\s+/g, " ")}\`` : "";
}

const rows = [...walk(ROOT)].map((path) => {
  const rel = relative(".", path).split(sep).join("/");
  return `| [\`${rel}\`](../${rel}) | ${summarize(readFileSync(path, "utf8")).replace(/\|/g, "\\|")} |`;
});

writeFileSync(
  OUT,
  `# Source index\n\nสร้างอัตโนมัติด้วย \`npm run index\` · อย่าแก้ไฟล์นี้ด้วยมือ\n\n| File | Purpose |\n| --- | --- |\n${rows.join("\n")}\n`,
);
console.log(`wrote ${OUT} (${rows.length} files)`);
